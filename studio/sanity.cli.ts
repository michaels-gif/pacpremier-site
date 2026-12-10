import {defineCliConfig} from 'sanity/cli'
import {dataset, projectId} from './project'

export default defineCliConfig({
  api: {projectId, dataset},
  // The Studio's web address: https://pacpremier.sanity.studio
  studioHost: 'pacpremier',
  deployment: {appId: 'hkukgsu67auke4dx15r56asv', autoUpdates: true},
})
