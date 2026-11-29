const themeScript = `(function(){try{document.documentElement.classList.add('js')}catch(e){}try{var k='vf-theme';var q=new URLSearchParams(window.location.search).get('mode');var t=q==='light'||q==='dark'?q:null;if(!t){try{t=window.localStorage.getItem(k)}catch(e){t=null}}if(t!=='light'&&t!=='dark'){t='dark'}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',t==='dark'?'#0a0f0c':'#f1ede1')}}catch(e){document.documentElement.dataset.theme='dark'}})();`;

/**
 * Applies the stored/URL theme before paint. Kept as an inline script because
 * it must run before React hydrates to avoid a theme flash.
 */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}
