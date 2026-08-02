import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Fishers Website',

  projectId: '4ut45eec',
  dataset: 'fishers_menu',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
