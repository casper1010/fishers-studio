import {defineField, defineType} from 'sanity'

export const menuItemShorebar = defineType({
  name: 'menuItemShorebar',
  title: 'Shorebar Menu Item',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Dish Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
    name: 'category',
    title: 'Category',
    type: 'string',
    options: {
        list: [
        {title: 'Starters', value: 'starter'},
        {title: 'Mains', value: 'main'},
        {title: 'Sides', value: 'side'},
        {title: 'Desserts', value: 'dessert'},
        ],
    },
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'available',
      title: 'Currently Available',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})