"""Exercise GitHub Pages output on the runner's local static server."""
import json
from pathlib import Path
from urllib.request import Request, urlopen

def call(path, data=None):
    req = Request('http://127.0.0.1:9515' + path, json.dumps(data).encode() if data is not None else None, {'Content-Type':'application/json'})
    with urlopen(req, timeout=20) as stream:
        return json.load(stream)['value']

caps = {'browserName':'chrome','goog:chromeOptions':{'args':['--headless=new','--disable-dev-shm-usage']}}
session = '/session/' + call('/session', {'capabilities':{'alwaysMatch':caps}})['sessionId']
def run(script):
    return call(session+'/execute/sync', {'script':script, 'args':[]})

errors = []
for width,height in [(375,812),(768,1024),(1440,900)]:
    call(session+'/goog/cdp/execute', {'cmd':'Emulation.setDeviceMetricsOverride','params':{'width':width,'height':height,'deviceScaleFactor':1,'mobile':width<768}})
    for file in sorted(Path('.').rglob('index.html')):
        url = 'http://127.0.0.1:8080/' + str(file)[:-10]
        call(session+'/url', {'url':url})
        result = run("""
          const failures = [];
          const test = (ok, msg) => { if(!ok) failures.push(msg) };
          test(document.querySelectorAll('h1').length === 1, 'h1');
          test(document.documentElement.scrollWidth <= innerWidth + 1, 'overflow');
          test(JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'].length >= 3, 'schema');
          for(const img of document.images) if(img.loading !== 'lazy') test(img.naturalWidth>0, img.src);
          if(innerWidth < 761) {
            const button = document.querySelector('.menu-toggle');
            button.click();
            test(document.querySelector('#site-nav').getBoundingClientRect().height>0 && button.getAttribute('aria-expanded')==='true','menu');
            button.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
            test(button.getAttribute('aria-expanded')==='false','escape');
          }
          for(const d of document.querySelectorAll('details')){
            d.querySelector('summary').click();
            test(d.open && d.querySelector('p').offsetHeight > 0, 'disclosure');
            test(document.documentElement.scrollWidth<=innerWidth+1, 'open overflow');
            d.querySelector('summary').click();
          }
          return [innerWidth,failures];
        """)
        print(width, file, result, flush=True)
        if result != [width, []]:
            errors.append((width,str(file),result))
assert not errors, errors
