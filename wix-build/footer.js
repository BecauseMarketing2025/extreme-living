'use strict';
const fs = require('fs');
const path = require('path');
const M = require('./media.json');
const dir = process.argv[2];
const logo = M['logo-bone.png'];
const links = [['Program', '/program'], ['Homes', '/homes'], ['Realtors', '/realtors'], ['Tenants', '/tenants'], ['Partners', '/partners'], ['Company', '/company'], ['Check eligibility', '/apply']];
const linksHtml = '<p>' + links.map(([l, h]) => `<a href="${h}">${l}</a>`).join('&nbsp;&nbsp;·&nbsp;&nbsp;') + '</p>';
const structure = `import { Footer } from '@wix/origami-system-components/Footer'
import { FooterSection } from '@wix/origami-system-components/FooterSection'
import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'
import { Image } from '@origami-wrappers/wixEditorElements/image'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'

export const Structure = ({ id, className }) => (
    <Footer id={id} className={className}>
        <FooterSection id="comp-kbgakgyt" className="comp-kbgakgyt">
            <InternalContainer
                id="comp-mdr13kdg"
                className="comp-mdr13kdg"
                backgroundLayer={[<Background id="comp-mdr17w8k" className="comp-mdr17w8k" />]}
            >
                <Image id="ftlogo" className="ftlogo" displayMode={"fit"} image={{ name: 'logo-bone.png', uri: ${JSON.stringify(logo.uri)}, width: ${logo.w}, height: ${logo.h}, alt: 'Xtreme Luxury Living', type: 'Builder.Image' }} link={{ target: '_self', href: '/' }} />
                <WRichText className="fttag" richText={{ id: 'dataItem-fttag', html: '<p>Luxury homes, green subsidies and full leasing support in one investment program. Houston, Texas.</p>', type: 'Builder.RichText' }} />
                <WRichText className="ftlinks" richText={{ id: 'dataItem-ftlinks', html: ${JSON.stringify(linksHtml)}, type: 'Builder.RichText' }} />
                <WRichText
                    id="comp-mu1b192l"
                    className="comp-mu1b192l"
                    richText={{
                        id: 'dataItem-mu1b192z',
                        html: '<p>&copy; 2026 Xtreme Living. Information on this site is illustrative and is not an offer to sell securities, investment, tax or legal advice. Figures are examples, not guarantees. Program terms, incentives and eligibility are subject to change and depend on each transaction.</p>',
                    }}
                />
            </InternalContainer>
        </FooterSection>
    </Footer>
)
`;
const item = (cls, row, mb, mmb, w, mw) => `.${cls} {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    width: ${w};
    height: auto;
    min-width: 0px;
    grid-row: ${row} / ${row + 1};
    grid-column: 1 / 2;
    align-self: start;
    justify-self: start;
    margin-top: --spx(0);
    margin-bottom: --spx(${mb});
    margin-left: --spx(0);
    margin-right: --spx(0);
    position: relative
}`;
const mitem = (cls, row, mmb, mw) => `    .${cls} {
        --spx-ref-width: 390;
        --spx-resolver-type: scale;
        width: ${mw};
        height: auto;
        min-width: 0px;
        grid-row: ${row} / ${row + 1};
        grid-column: 1 / 2;
        align-self: start;
        justify-self: start;
        margin-top: 0px;
        margin-bottom: ${mmb}px;
        margin-left: 0px;
        margin-right: 0px;
        position: relative
    }`;
const layout = `.comp-kbgakgyt {
    --spx-ref-width: 1265;
    --spx-resolver-type: scale;
    height: auto;
    min-width: 0px;
    min-height: --spx(0);
    max-width: 99999px;
    max-height: 99999px;
    grid-row: 1 / 2;
    grid-column: 1 / 2;
    align-self: stretch;
    justify-self: stretch
}
.comp-mdr13kdg {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    width: 100%;
    height: 100%;
    min-width: 0px;
    min-height: --spx(0);
    @origami-target internal-container-content-wrapper {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0px, 1fr);
        grid-template-rows: min-content min-content min-content 1fr;
        padding-top: --spx(80);
        padding-bottom: --spx(56);
        padding-left: --spx(96);
        padding-right: --spx(96);
        --content-max-width: var(--contentMaxWidth, 99999999999px)
    }
}
.comp-mdr17w8k {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    width: auto;
    height: auto;
    align-self: stretch;
    justify-self: stretch;
    grid-row: 1 / -1;
    grid-column: 1 / -1;
    position: relative
}
${item('ftlogo', 1, 28, 0, '--spx(150)').replace('height: auto', 'height: --spx(83)')}
${item('fttag', 2, 24, 0, '50%')}
${item('ftlinks', 3, 40, 0, '100%')}
${item('comp-mu1b192l', 4, 0, 0, '70%')}
@media (--variants-mqxfr2bo1) {
    .comp-kbgakgyt {
        --spx-ref-width: 390;
        --spx-resolver-type: scale;
        width: auto;
        height: auto;
        min-width: 0px;
        min-height: --spx(0)
    }
    .comp-mdr13kdg {
        --spx-ref-width: 390;
        --spx-resolver-type: scale;
        width: 100%;
        height: 100%;
        min-width: 0px;
        min-height: --spx(0);
        @origami-target internal-container-content-wrapper {
            position: relative;
            display: grid;
            grid-template-columns: minmax(0px, 1fr);
            grid-template-rows: min-content min-content min-content 1fr;
            padding-top: 56px;
            padding-bottom: 40px;
            padding-left: 20px;
            padding-right: 20px;
            --content-max-width: var(--contentMaxWidth, 99999999999px)
        }
    }
    .comp-mdr17w8k {
        --spx-ref-width: 390;
        --spx-resolver-type: scale;
        width: auto;
        height: auto;
        align-self: stretch;
        justify-self: stretch;
        grid-row: 1 / -1;
        grid-column: 1 / -1;
        position: relative
    }
${mitem('ftlogo', 1, 22, '120px').replace('height: auto', 'height: 66px')}
${mitem('fttag', 2, 18, '100%')}
${mitem('ftlinks', 3, 28, '100%')}
${mitem('comp-mu1b192l', 4, 0, '100%')}
}
`;
const t = (cls, slot, color) => `.${cls} {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    font: var(--wst-${slot}-font);
    color: ${color};
    letter-spacing: var(--wst-${slot}-letter-spacing);
    text-decoration: var(--wst-${slot}-text-decoration);
    text-align: start
}`;
const style = `.comp-mdr17w8k {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    --backgroundColor: var(--wst-accent-2-color);
    --backgroundImage: none;
    --backgroundColorOpacity: 1
}
.ftlogo {
    --spx-ref-width: 1280;
    --spx-resolver-type: scale;
    --opacity: 1
}
${t('fttag', 'paragraph-2', '#C9D3E1')}
${t('ftlinks', 'paragraph-3', 'var(--wst-base-1-color)')}
${t('comp-mu1b192l', 'paragraph-3', '#8C99AD')}
`;
fs.writeFileSync(path.join(dir, 'structure.jsx'), structure);
fs.writeFileSync(path.join(dir, 'layout.css'), layout);
fs.writeFileSync(path.join(dir, 'style.css'), style);
console.log('footer ok');
