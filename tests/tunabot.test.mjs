import {test} from 'node:test';
import assert from 'node:assert/strict';
import {installer,latest,repository} from '../lib/tunabot.ts';
const name="TunaBot-Setup-1.2.3-x64.exe";
const asset={name,browser_download_url:repository+"/releases/download/v1.2.3/"+name};
const release={tag_name:"v1.2.3",draft:false,prerelease:false,assets:[{name:"TunaBot-Update-1.2.3-x64.zip"},asset]};
test("TunaBot selects the installer and excludes the updater",()=>assert.equal(installer(release),asset.browser_download_url));
test("TunaBot supports earlier Windows releases and prefers the renamed installer",()=>{
  const legacy = JSON.parse(JSON.stringify(asset).replaceAll("TunaBot","ReactBot"));
  assert.equal(installer({...release,assets:[legacy]}),legacy.browser_download_url);
  assert.equal(installer({...release,assets:[legacy,asset]}),asset.browser_download_url);
});
test("TunaBot falls back for missing, ambiguous, unofficial and unstable packages",()=>{
 for(const patch of [{draft:true},{prerelease:true},{assets:[]},{assets:[release.assets[0]]},{assets:[asset,asset]},{assets:[{...asset,browser_download_url:"https://example.org/"+name}]}]){
 assert.equal(installer({...release,...patch}),latest);
 }
 assert.equal(installer(null),latest);
});
