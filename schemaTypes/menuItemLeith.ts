import {defineField, defineType} from 'sanity'

export const menuItemLeith = defineType({
  name: 'menuItemLeith',
  title: 'Leith Menu Item',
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
        {title: 'Sides', value: 'side'},
        {title: 'Mains', value: 'main'},
        {title: 'Fishers Favourites', value: 'fishers_favourite'},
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