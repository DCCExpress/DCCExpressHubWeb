import i18next from "i18next";
export function tr(hu:string,en:string){return i18next.language==="en"?en:hu}
export function language(lang:string){
 const next=lang==="en"?"en":"hu";
 i18next.changeLanguage(next);
 document.documentElement.lang=next;
 document.title=tr("Terepasztal","Layout")+" · DCCExpressHub Web";
}
