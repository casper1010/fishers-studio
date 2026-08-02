import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '4ut45eec',
    dataset: 'fishers_menu'
  },
  studioHost: 'fishers-menu',
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
    appId: 'ar3cjo5bajyy3b82ecx4one8',
  },
})
