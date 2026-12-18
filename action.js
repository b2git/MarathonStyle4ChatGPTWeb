'use strict';
chrome.action.onClicked.addListener(tab=>{
  if(tab.id==null)return;
  chrome.tabs.sendMessage(tab.id,{type:'ls-toggle'}).then(()=>{
    chrome.action.setTitle({tabId:tab.id,title:'失落星船 · 主题设置'});
  }).catch(()=>{
    chrome.action.setTitle({tabId:tab.id,title:'请打开或刷新 ChatGPT 网页'});
  });
});
