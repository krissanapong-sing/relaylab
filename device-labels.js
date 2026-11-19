import {dictionaries} from './messages.js';
export const groupNames=dictionaries.th.groups;
export function deviceNames(d,variant=0){
 return ['th','en'].map(lang=>{const names=dictionaries[lang].devices[d.type];return names?.[variant]||names?.[0]||d.englishName||d.name;});
}
