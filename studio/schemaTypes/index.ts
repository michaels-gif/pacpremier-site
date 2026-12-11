import {link} from './shared'
import {page} from './page'
import {sections} from './sections'
import {siteSettings} from './siteSettings'
import {teamMember} from './teamMember'

export const schemaTypes = [siteSettings, page, teamMember, link, ...sections]
