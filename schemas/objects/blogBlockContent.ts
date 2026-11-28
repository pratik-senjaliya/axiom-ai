import { defineType, defineArrayMember } from 'sanity'
import { BlogPortableTextInput } from '../../studio/components/BlogPortableTextInput'

export default defineType({
  name: 'blogBlockContent',
  title: 'Blog Content',
  type: 'array',
  of: [
    defineArrayMember({
      title: 'Block',
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' },
      ],
      lists: [
        { title: 'Bullet', value: 'bullet' },
        { title: 'Numbered', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Underline', value: 'underline' },
          { title: 'Code', value: 'code' },
        ],
        annotations: [
          {
            title: 'Link',
            name: 'link',
            type: 'object',
            fields: [
              {
                title: 'URL',
                name: 'href',
                type: 'url',
                validation: (Rule) =>
                  Rule.uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      name: 'blogImage',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      description:
        'Inline image shown between paragraphs. Recommended width: 1600 px or more. Format: JPG or WebP (PNG for screenshots/diagrams).',
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Describe the image for SEO and accessibility (required).',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'caption',
          type: 'string',
          title: 'Caption',
          description: 'Optional text shown under the image.',
        },
      ],
    }),
    defineArrayMember({ type: 'htmlTable' }),
  ],
  components: {
    input: BlogPortableTextInput as any,
  },
})
