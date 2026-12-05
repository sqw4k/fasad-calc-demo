var EngCalcWidget=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=`2.4`,n=[`BYN`,`RUB`,`USD`,`EUR`,`KZT`],r=[`furniture_facade`,`corrugated_fefco`,`sheet_metal_hvac`],i=[`half_up`,`half_even`,`ceil`,`floor`],a=[`line_item`,`total`],o=[`before_dealer_discount`,`after_dealer_discount`],s=[`pcs`,`m2`,`item`,`pct_material`,`lm_perimeter`,`lm_width`],c=[`wholesale_discount`,`retail_markup`],l=/^#[0-9A-Fa-f]{6}$/,u=/^[0-9a-fA-F]{64}$/,d=[`http://`,`https://`,`//`];function f(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function p(e){return typeof e==`string`&&e.trim().length>0}function m(e){return typeof e==`number`&&Number.isFinite(e)}function h(e){return typeof e==`number`&&Number.isInteger(e)&&e>0}function g(e){return typeof e==`number`&&Number.isInteger(e)&&e>=0}function _(e){return p(e)&&!Number.isNaN(Date.parse(e))}function v(e){let t=e.trim().toLowerCase();return t.startsWith(`data:image/`)?!1:d.some(e=>t.startsWith(e))||t.includes(`://`)}function y(e,t,n,r){let i=new Set(t);for(let t of Object.keys(e))i.has(t)||r.push(`${n}: unexpected key '${t}' (extra fields/formulas are forbidden)`)}function b(e,t){return typeof e==`string`&&t.includes(e)}function x(e,t,n){f(e)?(y(e,[`min`,`max`,`step`],t,n),h(e.min)||n.push(`${t}.min: must be integer > 0`),h(e.max)||n.push(`${t}.max: must be integer > 0`),e.step!==void 0&&!h(e.step)&&n.push(`${t}.step: must be integer >= 1`),h(e.min)&&h(e.max)&&e.max<e.min&&n.push(`${t}: max (${e.max}) must be >= min (${e.min})`)):n.push(`${t}: expected object`)}function S(e){let t=[];if(!f(e))return{ok:!1,errors:[`root: expected JSON object`]};y(e,[`meta`,`rounding`,`rules`,`geometry`,`materials`,`options`,`dealers`],`root`,t);let u=e.meta,d=new Set;if(!f(u))t.push(`meta: expected object`);else{if(y(u,[`schema_version`,`company`,`vertical`,`currency_base`,`exchange_rates`,`rates_source`,`rates_fetched_at`,`updated_at`,`branding`],`meta`,t),u.schema_version!==`2.4`&&t.push(`meta.schema_version: expected '2.4'`),p(u.company)||t.push(`meta.company: required non-empty string`),b(u.vertical,r)||t.push(`meta.vertical: invalid value '${String(u.vertical)}'`),b(u.currency_base,n)||t.push(`meta.currency_base: invalid currency '${String(u.currency_base)}'`),p(u.rates_source)||t.push(`meta.rates_source: required non-empty string`),_(u.rates_fetched_at)||t.push(`meta.rates_fetched_at: must be ISO 8601 datetime`),_(u.updated_at)||t.push(`meta.updated_at: must be ISO 8601 datetime`),!f(u.exchange_rates)||Object.keys(u.exchange_rates).length===0)t.push(`meta.exchange_rates: expected non-empty object`);else{for(let[e,r]of Object.entries(u.exchange_rates))b(e,n)?d.add(e):t.push(`meta.exchange_rates: unsupported currency '${e}'`),(!m(r)||r<=0)&&t.push(`meta.exchange_rates.${e}: must be finite number > 0`);if(b(u.currency_base,n)){let e=u.exchange_rates[u.currency_base];e===void 0?t.push(`meta.exchange_rates: missing currency_base '${u.currency_base}'`):(!m(e)||Math.abs(e-1)>1e-9)&&t.push(`meta.exchange_rates.${u.currency_base}: must equal 1.0`)}}if(u.branding!==void 0){if(!f(u.branding))t.push(`meta.branding: expected object`);else{y(u.branding,[`accent_color`,`accent_text_color`,`surface_color`,`logo_svg_data_uri`,`disclaimer`,`phone`,`website`,`manager_note`],`meta.branding`,t);for(let e of[`accent_color`,`accent_text_color`,`surface_color`]){let n=u.branding[e];n===void 0||typeof n==`string`&&l.test(n.trim())||t.push(`meta.branding.${e}: must be #RRGGBB`)}u.branding.disclaimer!==void 0&&!p(u.branding.disclaimer)&&t.push(`meta.branding.disclaimer: must be non-empty string`),u.branding.logo_svg_data_uri!==void 0&&u.branding.logo_svg_data_uri!==null&&(typeof u.branding.logo_svg_data_uri!=`string`||v(u.branding.logo_svg_data_uri))&&t.push(`meta.branding.logo_svg_data_uri: external URLs are forbidden`)}}}let S=e.rounding;f(S)?(y(S,[`minor_unit_scale`,`mode`,`step_minor_units`,`apply_at`],`rounding`,t),S.minor_unit_scale!==100&&t.push(`rounding.minor_unit_scale: must equal 100`),b(S.mode,i)||t.push(`rounding.mode: invalid '${String(S.mode)}'`),h(S.step_minor_units)||t.push(`rounding.step_minor_units: must be integer >= 1`),b(S.apply_at,a)||t.push(`rounding.apply_at: invalid '${String(S.apply_at)}'`)):t.push(`rounding: expected object`);let C=e.rules;if(!f(C))t.push(`rules: expected object`);else{if(y(C,[`min_area_m2`,`width_mm`,`height_mm`,`oversize_height_mm`,`oversize_surcharge_pct`,`surcharge_order`,`volume_discounts`,`min_order_total`,`small_order_threshold_m2`,`small_order_surcharge`],`rules`,t),(!m(C.min_area_m2)||C.min_area_m2<0)&&t.push(`rules.min_area_m2: must be finite number >= 0`),x(C.width_mm,`rules.width_mm`,t),x(C.height_mm,`rules.height_mm`,t),h(C.oversize_height_mm)||t.push(`rules.oversize_height_mm: must be integer > 0`),(!m(C.oversize_surcharge_pct)||C.oversize_surcharge_pct<0)&&t.push(`rules.oversize_surcharge_pct: must be finite number >= 0`),b(C.surcharge_order,o)||t.push(`rules.surcharge_order: invalid '${String(C.surcharge_order)}'`),C.volume_discounts!==void 0){if(!Array.isArray(C.volume_discounts))t.push(`rules.volume_discounts: expected array`);else{let e=0;C.volume_discounts.forEach((n,r)=>{let i=`rules.volume_discounts[${r}]`;f(n)?(y(n,[`min_area_m2`,`discount_pct`],i,t),!m(n.min_area_m2)||n.min_area_m2<=0?t.push(`${i}.min_area_m2: must be > 0`):n.min_area_m2<=e?t.push(`${i}.min_area_m2: must be strictly ascending`):e=n.min_area_m2,(!m(n.discount_pct)||n.discount_pct<0||n.discount_pct>=100)&&t.push(`${i}.discount_pct: must be in [0, 100)`)):t.push(`${i}: expected object`)})}}C.min_order_total!==void 0&&C.min_order_total!==null&&(!m(C.min_order_total)||C.min_order_total<0)&&t.push(`rules.min_order_total: must be finite number >= 0`),C.small_order_threshold_m2!==void 0&&C.small_order_threshold_m2!==null&&(!m(C.small_order_threshold_m2)||C.small_order_threshold_m2<=0)&&t.push(`rules.small_order_threshold_m2: must be finite number > 0`),C.small_order_surcharge!==void 0&&(!m(C.small_order_surcharge)||C.small_order_surcharge<0)&&t.push(`rules.small_order_surcharge: must be finite number >= 0`)}let w=new Set;Array.isArray(e.options)?e.options.forEach((e,n)=>{let r=`options[${n}]`;f(e)?(y(e,[`id`,`name`,`unit`,`price`,`exclusive_group`,`min_height_mm`],r,t),p(e.id)?w.has(e.id.trim())?t.push(`${r}.id: duplicate option id '${e.id}'`):w.add(e.id.trim()):t.push(`${r}.id: required non-empty string`),p(e.name)||t.push(`${r}.name: required non-empty string`),b(e.unit,s)||t.push(`${r}.unit: invalid unit '${String(e.unit)}'`),(!m(e.price)||e.price<0)&&t.push(`${r}.price: must be finite number >= 0`),e.exclusive_group!==void 0&&e.exclusive_group!==null&&(p(e.exclusive_group)||t.push(`${r}.exclusive_group: must be non-empty string`)),e.min_height_mm!==void 0&&e.min_height_mm!==null&&(h(e.min_height_mm)||t.push(`${r}.min_height_mm: must be integer > 0`))):t.push(`${r}: expected object`)}):t.push(`options: expected array`);let T=e.geometry;if(!f(T))t.push(`geometry: expected object`);else{if(y(T,[`facade_cutout`,`hinge_cups`,`fefco_dieline_params`],`geometry`,t),T.facade_cutout!==void 0&&T.facade_cutout!==null){let e=T.facade_cutout;f(e)?(y(e,[`type`,`min_frame_stile_mm`,`min_facade_width_for_cutout_mm`,`min_facade_height_for_cutout_mm`,`corner_radius_mm`,`option_id`],`geometry.facade_cutout`,t),e.type!==`showcase_window`&&t.push(`geometry.facade_cutout.type: must be 'showcase_window'`),h(e.min_frame_stile_mm)||t.push(`geometry.facade_cutout.min_frame_stile_mm: must be integer > 0`),h(e.min_facade_width_for_cutout_mm)||t.push(`geometry.facade_cutout.min_facade_width_for_cutout_mm: must be integer > 0`),h(e.min_facade_height_for_cutout_mm)||t.push(`geometry.facade_cutout.min_facade_height_for_cutout_mm: must be integer > 0`),g(e.corner_radius_mm)||t.push(`geometry.facade_cutout.corner_radius_mm: must be integer >= 0`),p(e.option_id)?w.has(e.option_id.trim())||t.push(`geometry.facade_cutout.option_id '${e.option_id}' does not exist in options`):t.push(`geometry.facade_cutout.option_id: required non-empty string`)):t.push(`geometry.facade_cutout: expected object`)}if(T.hinge_cups!==void 0&&T.hinge_cups!==null){let e=T.hinge_cups;if(!f(e))t.push(`geometry.hinge_cups: expected object`);else if(y(e,[`edge_inset_mm`,`top_bottom_offset_mm`,`cup_diameter_mm`,`option_id`,`count_by_height_mm`],`geometry.hinge_cups`,t),h(e.edge_inset_mm)||t.push(`geometry.hinge_cups.edge_inset_mm: must be integer > 0`),h(e.top_bottom_offset_mm)||t.push(`geometry.hinge_cups.top_bottom_offset_mm: must be integer > 0`),e.cup_diameter_mm!==void 0&&!h(e.cup_diameter_mm)&&t.push(`geometry.hinge_cups.cup_diameter_mm: must be integer > 0`),p(e.option_id)?w.has(e.option_id.trim())||t.push(`geometry.hinge_cups.option_id '${e.option_id}' does not exist in options`):t.push(`geometry.hinge_cups.option_id: required non-empty string`),!Array.isArray(e.count_by_height_mm)||e.count_by_height_mm.length===0)t.push(`geometry.hinge_cups.count_by_height_mm: expected non-empty array`);else{let n=0;e.count_by_height_mm.forEach((e,r)=>{let i=`geometry.hinge_cups.count_by_height_mm[${r}]`;f(e)?(y(e,[`max_height_mm`,`count`],i,t),h(e.max_height_mm)?e.max_height_mm<=n?t.push(`${i}.max_height_mm: must be strictly ascending`):n=e.max_height_mm:t.push(`${i}.max_height_mm: must be integer > 0`),h(e.count)||t.push(`${i}.count: must be integer >= 1`)):t.push(`${i}: expected object`)})}}if(T.fefco_dieline_params!==void 0&&T.fefco_dieline_params!==null){let e=T.fefco_dieline_params;f(e)?(y(e,[`code`,`glue_tab_mm`,`crease_allowance_mm`,`flap_extra_mm`],`geometry.fefco_dieline_params`,t),p(e.code)||t.push(`geometry.fefco_dieline_params.code: required non-empty string`),h(e.glue_tab_mm)||t.push(`geometry.fefco_dieline_params.glue_tab_mm: must be integer > 0`),g(e.crease_allowance_mm)||t.push(`geometry.fefco_dieline_params.crease_allowance_mm: must be integer >= 0`),g(e.flap_extra_mm)||t.push(`geometry.fefco_dieline_params.flap_extra_mm: must be integer >= 0`)):t.push(`geometry.fefco_dieline_params: expected object`)}}let E=new Set;!Array.isArray(e.materials)||e.materials.length===0?t.push(`materials: expected non-empty array`):e.materials.forEach((e,n)=>{let r=`materials[${n}]`;if(!f(e))t.push(`${r}: expected object`);else{if(y(e,[`sku`,`category`,`name`,`price_m2`,`hex`,`weight_kg_m2`,`lead_time_days`,`thickness_mm`,`finish`],r,t),!p(e.sku))t.push(`${r}.sku: required non-empty string`);else{let n=e.sku.trim().toUpperCase();E.has(n)?t.push(`${r}.sku: duplicate material SKU '${e.sku}'`):E.add(n)}p(e.category)||t.push(`${r}.category: required non-empty string`),p(e.name)||t.push(`${r}.name: required non-empty string`),(!m(e.price_m2)||e.price_m2<=0)&&t.push(`${r}.price_m2: must be finite number > 0`),typeof e.hex==`string`&&l.test(e.hex.trim())||t.push(`${r}.hex: must be #RRGGBB`),(!m(e.weight_kg_m2)||e.weight_kg_m2<=0)&&t.push(`${r}.weight_kg_m2: must be finite number > 0`),h(e.lead_time_days)||t.push(`${r}.lead_time_days: must be integer >= 1`),e.thickness_mm!==void 0&&!h(e.thickness_mm)&&t.push(`${r}.thickness_mm: must be integer > 0`)}});let D=new Set;return Array.isArray(e.dealers)?e.dealers.forEach((e,r)=>{let i=`dealers[${r}]`;f(e)?(y(e,[`id`,`name`,`currency`,`price_mode`,`discount_pct`,`markup_pct`,`logo_path`,`contact`],i,t),p(e.id)?D.has(e.id.trim())?t.push(`${i}.id: duplicate dealer id '${e.id}'`):D.add(e.id.trim()):t.push(`${i}.id: required non-empty string`),p(e.name)||t.push(`${i}.name: required non-empty string`),b(e.currency,n)?d.has(e.currency)||t.push(`${i}.currency: '${e.currency}' not found in meta.exchange_rates`):t.push(`${i}.currency: invalid currency '${String(e.currency)}'`),b(e.price_mode,c)||t.push(`${i}.price_mode: invalid '${String(e.price_mode)}'`),(!m(e.discount_pct)||e.discount_pct<0||e.discount_pct>=100)&&t.push(`${i}.discount_pct: must be in [0, 100)`),(!m(e.markup_pct)||e.markup_pct<0)&&t.push(`${i}.markup_pct: must be finite number >= 0`)):t.push(`${i}: expected object`)}):t.push(`dealers: expected array`),t.length>0?{ok:!1,errors:t}:{ok:!0,value:e}}function C(e){let t=[];return f(e)?(y(e,[`schema_version`,`catalog_url`,`sha256`,`updated_at`,`company`,`materials_count`],`manifest`,t),e.schema_version!==`2.4`&&t.push(`manifest.schema_version: expected '2.4'`),p(e.catalog_url)?(v(e.catalog_url)||!e.catalog_url.trim().toLowerCase().endsWith(`.json`))&&t.push(`manifest.catalog_url: must be a relative same-origin .json path`):t.push(`manifest.catalog_url: required non-empty string`),typeof e.sha256==`string`&&u.test(e.sha256.trim())||t.push(`manifest.sha256: must be 64-character hex digest`),_(e.updated_at)||t.push(`manifest.updated_at: must be ISO 8601 datetime`),p(e.company)||t.push(`manifest.company: required non-empty string`),h(e.materials_count)||t.push(`manifest.materials_count: must be integer >= 1`),t.length>0?{ok:!1,errors:t}:{ok:!0,value:e}):{ok:!1,errors:[`manifest: expected JSON object`]}}var w={BYN:`BYN`,RUB:`₽`,USD:`$`,EUR:`€`,KZT:`₸`};function T(e){let t=(typeof e==`number`?e.toString():e).trim();if(!t||t===`NaN`||t===`Infinity`||t===`-Infinity`)throw Error(`Invalid finite decimal value: '${t}'`);let n=1n,r=t;r.startsWith(`-`)?(n=-1n,r=r.slice(1)):r.startsWith(`+`)&&(r=r.slice(1));let i=0,a=r.search(/[eE]/);a!==-1&&(i=Number.parseInt(r.slice(a+1),10),r=r.slice(0,a));let o=r.indexOf(`.`),s,c=0;o===-1?s=r:(s=r.slice(0,o)+r.slice(o+1),c=r.length-o-1);let l=c-i,u=BigInt(s||`0`)*n;return l>=0?{num:u,den:10n**BigInt(l)}:{num:u*10n**BigInt(-l),den:1n}}function E(e,t){let n=T(e),r=10n**BigInt(t);return BigInt(k(n.num*r,n.den,`half_up`,1))}function D(e,t){return e.den===t.den?{num:e.num+t.num,den:e.den}:{num:e.num*t.den+t.num*e.den,den:e.den*t.den}}function O(e,t){return{num:e.num*t.num,den:e.den*t.den}}function k(e,t,n,r=1){if(t<=0n)throw Error(`Denominator must be positive`);let i=BigInt(r);if(i<=0n)throw Error(`stepMinorUnits must be >= 1`);let a=e<0n,o=a?-e:e,s=t*i,c=o/s,l=o%s,u=c;if(l>0n)switch(n){case`half_up`:2n*l>=s&&(u=c+1n);break;case`half_even`:{let e=2n*l;(e>s||e===s&&c%2n!=0n)&&(u=c+1n);break}case`ceil`:a||(u=c+1n);break;case`floor`:a&&(u=c+1n)}let d=u*i;return Number(a?-d:d)}function A(e,t){let n=e<0?`−`:``,r=Math.abs(Math.trunc(e)),i=Math.floor(r/100),a=String(r%100).padStart(2,`0`);return`${n}${i.toString().replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`)}.${a}\u00a0${w[t]??t}`}var j=1000000n,ee=1000n,M=10000n;function te(e,t){let n=t.hinge_cups;if(!n||n.count_by_height_mm.length===0)return 0;for(let t of n.count_by_height_mm)if(e<=t.max_height_mm)return t.count;return n.count_by_height_mm[n.count_by_height_mm.length-1].count}function ne(e,t){let n=[],{rules:r,geometry:i}=t;if(e.width_mm<r.width_mm.min||e.width_mm>r.width_mm.max){let t=Math.min(r.width_mm.max,Math.max(r.width_mm.min,Math.round(e.width_mm)));n.push({code:`WIDTH_OUT_OF_RANGE`,severity:`error`,message:`Ширина ${e.width_mm} мм вне допусков станка (${r.width_mm.min}–${r.width_mm.max} мм).`,autoFix:{width_mm:t}})}if(e.height_mm<r.height_mm.min||e.height_mm>r.height_mm.max){let t=Math.min(r.height_mm.max,Math.max(r.height_mm.min,Math.round(e.height_mm)));n.push({code:`HEIGHT_OUT_OF_RANGE`,severity:`error`,message:`Высота ${e.height_mm} мм вне допусков станка (${r.height_mm.min}–${r.height_mm.max} мм).`,autoFix:{height_mm:t}})}if(e.has_cutout&&i.facade_cutout){let t=i.facade_cutout,r=Math.max(t.min_facade_width_for_cutout_mm,t.min_frame_stile_mm*2+40),a=Math.max(t.min_facade_height_for_cutout_mm,t.min_frame_stile_mm*2+40);(e.width_mm<r||e.height_mm<a)&&n.push({code:`CUTOUT_TOO_SMALL`,severity:`error`,message:`Вырез под витрину требует фасад минимум ${r}×${a} мм (рамка от ${t.min_frame_stile_mm} мм).`,autoFix:{width_mm:Math.max(e.width_mm,r),height_mm:Math.max(e.height_mm,a)}})}r.oversize_surcharge_pct>0&&e.height_mm>r.oversize_height_mm&&e.height_mm<=r.height_mm.max&&n.push({code:`OVERSIZE_SURCHARGE`,severity:`warning`,message:`Негабарит по высоте (> ${r.oversize_height_mm} мм): применяется наценка +${r.oversize_surcharge_pct}%.`,autoFix:{height_mm:r.oversize_height_mm}});let a=e.width_mm*e.height_mm/1e6;return a>0&&a<r.min_area_m2&&n.push({code:`MIN_AREA_APPLIED`,severity:`warning`,message:`Площадь ${a.toFixed(3)} м² меньше минимальной (${r.min_area_m2} м²) — расчет идет по ${r.min_area_m2} м².`}),n}function re(e,t){let n=e.materials.find(e=>e.sku.toUpperCase()===t.trim().toUpperCase());if(!n)throw Error(`Unknown material SKU: '${t}'`);return n}function ie(e,t){if(!t)return null;let n=e.dealers.find(e=>e.id===t);if(!n)throw Error(`Unknown dealer id: '${t}'`);return n}function N(e,t){return e.options.find(e=>e.id===t)}function ae(e,t){if(!t)return e;let n=E(t.discount_pct,2),r=t.price_mode===`retail_markup`?E(t.markup_pct,2):0n,i={num:M-n,den:M},a={num:M+r,den:M};return O(O(e,i),a)}function oe(e,t,n,r,i){let a=i?E(i.discount_pct,2):0n,o=i&&i.price_mode===`retail_markup`?E(i.markup_pct,2):0n,s={num:M-a,den:M},c={num:M+o,den:M},l=t?{num:n,den:M}:{num:0n,den:M},u,d;if(r===`before_dealer_discount`){let t=O(e,l);u=O(D(e,t),s),d=O(t,s)}else{let t=O(e,s),n=O(e,l);u=D(t,n),d=n}return{finalRational:O(u,c),oversizeRational:O(d,c)}}function se(e,t,n,r){let i=ie(t,n),a=r??i?.currency??t.meta.currency_base,o=t.meta.exchange_rates[a];if(o===void 0)throw Error(`Currency '${a}' is not defined in meta.exchange_rates`);let s=T(o),{finalRational:c}=oe({num:E(e,2),den:1n},!1,0n,t.rules.surcharge_order,i),l=O(c,s);return k(l.num,l.den,t.rounding.mode,t.rounding.step_minor_units)}function ce(e,t){let n=re(t,e.sku),r=ie(t,e.dealer_id),i=e.currency??r?.currency??t.meta.currency_base,a=t.meta.exchange_rates[i];if(a===void 0)throw Error(`Currency '${i}' is not defined in meta.exchange_rates`);let o=Math.max(1,Math.trunc(e.quantity)),s=Math.max(1,Math.trunc(e.width_mm)),c=Math.max(1,Math.trunc(e.height_mm)),l=ne({...e,width_mm:s,height_mm:c,quantity:o},t),u=BigInt(s)*BigInt(c),d=E(t.rules.min_area_m2,6),f=u>d?u:d,p={num:E(n.price_m2,2)*f,den:j},m=e.has_hinges?e.hinge_count_override&&e.hinge_count_override>0?Math.trunc(e.hinge_count_override):te(c,t.geometry):0,h=T(a),{mode:g,step_minor_units:_}=t.rounding,v={num:0n,den:j},y=[],b=new Set,x=new Set,S=(e,t)=>{if(t<=0)return;if(e.min_height_mm!=null&&c<e.min_height_mm){l.push({code:`OPTION_MIN_HEIGHT_NOT_MET`,severity:`warning`,message:`Опция «${e.name}» доступна при высоте от ${e.min_height_mm} мм и не включена в расчет.`});return}let n=e.exclusive_group?.trim()||null;if(n!==null&&x.has(n))return;b.add(e.id),n!==null&&x.add(n);let i=E(e.price,2),a;if(e.unit===`m2`)a={num:i*f*BigInt(t),den:j};else if(e.unit===`pct_material`){let n=E(e.price,2);a=O(p,{num:n*BigInt(t),den:M})}else a=e.unit===`lm_perimeter`?{num:i*(2n*(BigInt(s)+BigInt(c)))*BigInt(t),den:ee}:e.unit===`lm_width`?{num:i*BigInt(s)*BigInt(t),den:ee}:{num:i*BigInt(t),den:1n};v=D(v,a);let o=O(ae(a,r),h),u=e.unit===`pct_material`?k(o.num,o.den*BigInt(t),g,_):(()=>{let e=O(ae({num:i,den:1n},r),h);return k(e.num,e.den,g,_)})();y.push({id:e.id,name:e.name,unit:e.unit,count:t,unitPriceMinor:u,subtotalMinor:k(o.num,o.den,g,_)})};if(e.has_hinges&&t.geometry.hinge_cups&&m>0){let e=N(t,t.geometry.hinge_cups.option_id);e&&S(e,m)}if(e.has_cutout&&t.geometry.facade_cutout){let e=N(t,t.geometry.facade_cutout.option_id);e&&S(e,1)}for(let n of e.extra_option_ids??[]){if(b.has(n))continue;let e=N(t,n);e&&S(e,1)}let C=D(p,v),w=t.rules.oversize_surcharge_pct>0&&c>t.rules.oversize_height_mm,{finalRational:se,oversizeRational:ce}=oe(C,w,E(t.rules.oversize_surcharge_pct,2),t.rules.surcharge_order,r),le=O(se,h),ue=O(ce,h),P=O(p,h),de=O(v,h),fe=k(le.num,le.den,g,_),F={num:le.num*BigInt(o),den:le.den},pe=t.rounding.apply_at===`line_item`?fe*o:k(F.num,F.den,g,_),I=Number(u)/1e6,me=Number(f)/1e6,L=Math.round(I*n.weight_kg_m2*100)/100,he=Math.round(L*o*100)/100;return{sku:n.sku,materialName:n.name,category:n.category,hex:n.hex,currency:i,width_mm:s,height_mm:c,quantity:o,actualAreaM2:I,chargeableAreaM2:me,isOversize:w,hingeCount:m,hasCutout:e.has_cutout,unitWeightKg:L,totalWeightKg:he,leadTimeDays:n.lead_time_days,materialUnitMinor:k(P.num,P.den,g,_),optionsUnitMinor:k(de.num,de.den,g,_),oversizeUnitMinor:k(ue.num,ue.den,g,_),unitPriceMinor:fe,lineTotalMinor:pe,unitPriceFormatted:A(fe,i),lineTotalFormatted:A(pe,i),lineTotalRational:F,optionsBreakdown:y,warnings:l,hasBlockingError:l.some(e=>e.severity===`error`)}}function le(e,t,n){let r=ie(t,n?.dealerId),i=n?.currency??r?.currency??t.meta.currency_base,a=e.map(e=>ce({...e,dealer_id:n?.dealerId===void 0?e.dealer_id:n.dealerId,currency:i},t)),o=a.reduce((e,t)=>e+t.quantity,0),s=Math.round(a.reduce((e,t)=>e+t.actualAreaM2*t.quantity,0)*1e4)/1e4,c=Math.round(a.reduce((e,t)=>e+t.chargeableAreaM2*t.quantity,0)*1e4)/1e4,l=Math.round(a.reduce((e,t)=>e+t.totalWeightKg,0)*100)/100,u=a.reduce((e,t)=>Math.max(e,t.leadTimeDays),0),{mode:d,step_minor_units:f,apply_at:p}=t.rounding,m;if(p===`total`&&a.length>0){let e=a.reduce((e,t)=>D(e,t.lineTotalRational),{num:0n,den:1n});m=k(e.num,e.den,d,f)}else m=a.reduce((e,t)=>e+t.lineTotalMinor,0);let h=0;for(let e of t.rules.volume_discounts??[])c>=e.min_area_m2&&(h=e.discount_pct);let g=0;if(h>0&&m>0){let e=E(h,2);g=k(BigInt(m)*e,M,d,f)}let _=Math.max(0,m-g),v=E(t.rules.min_area_m2,6),y=a.reduce((e,t)=>{let n=BigInt(t.width_mm)*BigInt(t.height_mm);return e+(n>v?n:v)*BigInt(t.quantity)},0n),b=[],x=0,S=t.rules.small_order_threshold_m2??null,C=t.rules.small_order_surcharge??0;a.length>0&&S!==null&&S>0&&C>0&&y<E(S,6)&&(x=se(C,t,r?.id??null,i),b.push({code:`SMALL_ORDER_SURCHARGE_APPLIED`,severity:`warning`,message:`Заказ менее ${S} м²: добавлена доплата за малый объем +${A(x,i)}.`}));let w=_+x,T=!1,O=0,j=0,ee=w,te=t.rules.min_order_total??null;return a.length>0&&te!==null&&te>0&&(j=se(te,t,r?.id??null,i),w<j&&(T=!0,O=j-w,ee=j,b.push({code:`MIN_ORDER_TOTAL_APPLIED`,severity:`warning`,message:`Минимальная сумма заказа ${A(j,i)}: добавлена доплата +${A(O,i)}.`}))),{currency:i,items:a,totalQuantity:o,totalActualAreaM2:s,totalChargeableAreaM2:c,totalWeightKg:l,maxLeadTimeDays:u,subtotalMinor:m,volumeDiscountPct:h,volumeDiscountMinor:g,smallOrderSurchargeMinor:x,minOrderApplied:T,minOrderDeltaMinor:O,minOrderThresholdMinor:j,orderWarnings:b,totalMinor:ee,totalFormatted:A(ee,i),hasBlockingErrors:a.some(e=>e.hasBlockingError)}}var ue=`production-v2.4`,P=`./`;if(typeof document<`u`&&document.currentScript instanceof HTMLScriptElement){let e=document.currentScript.src;e&&(P=e.slice(0,e.lastIndexOf(`/`)+1))}function de(e){let t=e&&e.trim()||P;return t.endsWith(`/`)?t:`${t}/`}function fe(e,t=1500){if(typeof window>`u`){e();return}let n=window;typeof n.requestIdleCallback==`function`?n.requestIdleCallback(e,{timeout:t}):window.setTimeout(e,200)}var F=null,pe=!1,I={status:`idle`,loadTimeMs:null,errorMessage:null},me=new Set;function L(e){I=e;for(let e of me)e(I)}function he(e){return me.add(e),e(I),()=>{me.delete(e)}}function ge(e){if(typeof window<`u`&&window.__EngCalcPdfEngine__)return I.status!==`ready`&&L({status:`ready`,loadTimeMs:I.loadTimeMs??0,errorMessage:null}),Promise.resolve(window.__EngCalcPdfEngine__);if(F)return F;let t=`${de(e)}pdf-engine.iife.js`,n=typeof performance<`u`?performance.now():Date.now();return L({status:`loading`,loadTimeMs:null,errorMessage:null}),F=new Promise((e,r)=>{if(typeof document>`u`){r(Error(`PDF engine can only be loaded in a browser environment`));return}if(document.querySelector(`script[data-eng-calc-pdf-engine="true"]`)&&window.__EngCalcPdfEngine__){L({status:`ready`,loadTimeMs:Math.round((typeof performance<`u`?performance.now():Date.now())-n),errorMessage:null}),e(window.__EngCalcPdfEngine__);return}let i=document.createElement(`script`);i.src=t,i.async=!0,i.dataset.engCalcPdfEngine=`true`,i.onload=()=>{let t=Math.round((typeof performance<`u`?performance.now():Date.now())-n),i=window.__EngCalcPdfEngine__;if(i)L({status:`ready`,loadTimeMs:t,errorMessage:null}),e(i);else{let e=`PDF-движок загружен, но __EngCalcPdfEngine__ не зарегистрирован`;F=null,L({status:`error`,loadTimeMs:t,errorMessage:e}),r(Error(e))}},i.onerror=()=>{let e=`Не удалось загрузить PDF-движок (${t})`;F=null,pe=!1,L({status:`error`,loadTimeMs:null,errorMessage:e}),r(Error(e))},document.head.appendChild(i)}),F}function _e(e){pe||F||(typeof window<`u`&&window.__EngCalcPdfEngine__?L({status:`ready`,loadTimeMs:0,errorMessage:null}):(pe=!0,L({status:`scheduled`,loadTimeMs:null,errorMessage:null}),fe(()=>{ge(e).catch(()=>{})})))}var ve=`Если файл открылся во встроенном браузере, нажмите ⋯ → «Открыть в Safari», чтобы сохранить PDF.`;function ye(e=typeof navigator<`u`?navigator:{}){let t=e.userAgent??``,n=e.platform??``,r=e.maxTouchPoints??0;return/iPad|iPhone|iPod/i.test(t)||n===`MacIntel`&&r>1}function be(e=typeof navigator<`u`?navigator:{}){if(ye(e)){if(typeof e.share==`function`&&typeof e.canShare==`function`&&typeof File<`u`)try{let t=new File([new Uint8Array([37,80,68,70])],`probe.pdf`,{type:`application/pdf`});if(e.canShare({files:[t]}))return`ios-web-share`}catch{}return`ios-blob-tab`}return`anchor-download`}function xe(e){let t=URL.createObjectURL(e),n=window.open(t,`_blank`,`noopener`);return window.setTimeout(()=>{URL.revokeObjectURL(t)},6e4),n!==null}async function Se(e){let t=e.mode??be();if(t===`ios-web-share`&&typeof navigator<`u`&&typeof navigator.share==`function`){let t=new File([e.blob],e.filename,{type:`application/pdf`});try{return await navigator.share({files:[t],title:e.title}),{modeUsed:`ios-web-share`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}}catch(t){let n=t instanceof Error?t.name:``;return n===`AbortError`?{modeUsed:`ios-web-share`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}:n===`NotAllowedError`?{modeUsed:`ios-web-share`,showSafariHint:!0,hintText:ve,needsManualAction:!0,reason:`share_not_allowed`}:{modeUsed:`ios-blob-tab`,showSafariHint:!0,hintText:ve,needsManualAction:!0,reason:xe(e.blob)?`ios_tab_fallback`:`popup_blocked`}}}if(t===`ios-blob-tab`){let t=xe(e.blob);return{modeUsed:`ios-blob-tab`,showSafariHint:!0,hintText:ve,needsManualAction:!t,reason:t?`ios_tab_fallback`:`popup_blocked`}}let n=URL.createObjectURL(e.blob),r=document.createElement(`a`);return r.href=n,r.download=e.filename,r.style.display=`none`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>{URL.revokeObjectURL(n)},6e4),{modeUsed:`anchor-download`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}}var Ce=`production-v2.4`;function we(e){let t=e.replace(`#`,``);if(t.length!==6)return!1;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255<.45}function Te(e,t,n=460,r=380){let i=t.materials.find(t=>t.sku.toUpperCase()===e.sku.toUpperCase())??t.materials[0],a=Math.max(50,Math.round(e.width_mm)),o=Math.max(50,Math.round(e.height_mm)),s=n-74-104,c=r-48-64,l=Math.min(s/a,c/o),u=a*l,d=o*l,f=Math.max(32,u),p=Math.max(28,d),m=f>u*1.15||p>d*1.15,h=f/a,g=p/o,_=74+(s-f)/2,v=48+(c-p)/2,y=we(i.hex),b=y?`#1E1D1A`:`#2B2925`,x=y?`rgba(255,255,255,0.45)`:`rgba(43,41,37,0.34)`,S=(i.finish??``).toLowerCase().includes(`глянец`)||i.name.toLowerCase().includes(`глянец`),C=null,w=t.geometry.facade_cutout,T=w?.min_frame_stile_mm??null;if(e.has_cutout&&w){let e=a-w.min_frame_stile_mm*2,t=o-w.min_frame_stile_mm*2;if(a>=w.min_facade_width_for_cutout_mm&&o>=w.min_facade_height_for_cutout_mm&&e>20&&t>20){let n=w.min_frame_stile_mm*h,r=w.min_frame_stile_mm*g,i=e*h,a=t*g,o=`${e}×${t}`,s=i-8,c=a-8,u=e=>o.length*e*.64,d=10.5,f=!1,p=!1;for(let e of[10.5,9.5,8.5])if(u(e)<=s&&e<=c){d=e,f=!1,p=!0;break}if(!p&&a>i){for(let e of[10.5,9.5,8.5])if(u(e)<=c&&e<=s){d=e,f=!0,p=!0;break}}C={x:_+n,y:v+r,w:i,h:a,rx:Math.max(1.5,w.corner_radius_mm*l),label:o,labelFontSize:d,labelRotated:f,showLabel:p}}}let E=[],D=t.geometry.hinge_cups,O=D?.cup_diameter_mm??35,k=D?.edge_inset_mm??22,A=D?.top_bottom_offset_mm??100,j=o>=A*2+20?A:Math.max(15,Math.round(o*.22));if(e.has_hinges&&D){let n=e.hinge_count_override&&e.hinge_count_override>0?Math.trunc(e.hinge_count_override):te(o,t.geometry),r=Math.min(f*.25,Math.max(7,D.edge_inset_mm*h)),i=Math.min(7.5,Math.max(3.5,O/2*l)),a=Math.min(2,Math.max(.6,i*.3));if(C){let e=C.x-_;r=e/2;let t=Math.max(1.8,e*.42);i=Math.min(i,Math.min(t,Math.max(2.5,e*.34))),a=Math.min(2,Math.max(.4,i*.3),Math.max(0,r-i-.5))}else r=Math.max(r,i+1.5);let s=i+2,c=Math.min(p*.22,Math.max(10,D.top_bottom_offset_mm*g)),u=Math.max(s,Math.min(p/2-1,c));if(n===1)E.push({cx:_+r,cy:v+p/2,r:i,crossPad:a});else if(n>=2){let e=v+u,t=v+p-u;for(let o=0;o<n;o++){let s=e+(t-e)*o/(n-1);E.push({cx:_+r,cy:s,r:i,crossPad:a})}}}let ee=null;if(E.length>=2){let e=E.length-1,t=Math.max(0,o-2*j),n=Math.round(t/e);ee=e===1?String(n):`${e}×${n}`}let M=(e.extra_option_ids??[]).map(e=>t.options.find(t=>t.id===e)).filter(e=>!(!e||e.min_height_mm!=null&&o<e.min_height_mm)),ne=M.some(e=>e.id.toLowerCase().includes(`tensioner`)||e.name.toLowerCase().includes(`натяжител`)),re=M.some(e=>e.id.toLowerCase().includes(`brass_molding`)||e.name.toLowerCase().includes(`молдинг`)),ie=M.some(e=>e.id.toLowerCase().includes(`integrated_handle`)||e.name.toLowerCase().includes(`интегрированная ручка`)),N=M.some(e=>e.id.toLowerCase().includes(`back_edge_paint`)||e.name.toLowerCase().includes(`тыльную сторону`)),ae=M.some(e=>e.id.toLowerCase().includes(`patina`)),oe=M.some(e=>e.id.toLowerCase().includes(`milling`)),se=ae||oe,ce=M.some(e=>e.id.toLowerCase().includes(`two_colors`)),le=M.some(e=>e.id.toLowerCase().includes(`high_durability_lacquer`)),ue=null;if(ne){let e=Math.max(14,p*.08),t=v+e,n=v+p-e,r,i;if(C){let e=C.x+C.w,t=_+f-e;r=e+t/2,i=Math.min(4,Math.max(2,t*.34))}else if(E.length>0){let e=Math.max(...E.map(e=>e.cx+e.r+e.crossPad));r=Math.min(_+f-6,Math.max(_+f*.66,e+5));let t=Math.max(2,r-e-1.5),n=Math.max(2,_+f-r-1.5);i=Math.min(4.2,Math.max(2.6,f*.1),t,n)}else r=_+f/2,i=Math.min(4.2,Math.max(2.6,f*.1));ue={x:r,yTop:t,yBottom:n,headRadius:i}}let P=[];C&&P.push(`Витрина`),ue&&P.push(`Натяжитель`),re&&P.push(`Молдинг латунь`),ie&&P.push(`Инт. ручка`),ae?P.push(`Патина`):oe&&P.push(`Фрезеровка`),ce&&P.push(`2 цвета`),N&&P.push(`Тыл 100 мм`),le&&P.push(`Лак усил.`);let de=a*o/1e6,fe=Math.max(24,v-16),F=Math.min(n-40,Math.max(40,_+f/2)),pe=Math.min(n-64,_+f+18);return{viewWidth:n,viewHeight:r,facadeRect:{x:_,y:v,w:f,h:p},fillHex:i.hex,strokeHex:b,innerStrokeHex:x,isDarkFill:y,isGlossFinish:S,hasMillingFrame:se,hasBrassMolding:re,hasIntegratedHandle:ie,hasBackEdgePaint:N,cutoutRect:C,cutoutStileMm:T,hinges:E,hingeDiameterMm:O,hingeEdgeInsetMm:k,hingeTopBottomOffsetMm:A,hingeEffOffsetMm:j,hingeStepLabel:ee,tensioner:ue,optionTags:P,isSchematicScale:m,widthMm:a,heightMm:o,sku:i.sku,thicknessMm:i.thickness_mm??19,areaM2Text:`${de.toFixed(3)} м²`,topDimY:fe,topLabelX:F,rightDimX:pe,isOversize:t.rules.oversize_surcharge_pct>0&&o>t.rules.oversize_height_mm,accentColor:t.meta.branding.accent_color||`#1E40AF`}}function Ee(e,t,n,r=7,i=2.2){let a=n*Math.PI/180,o=Math.cos(a),s=Math.sin(a),c=e-o*r,l=t-s*r,u=c-s*i,d=l+o*i,f=c+s*i,p=l-o*i;return`${e.toFixed(1)},${t.toFixed(1)} ${u.toFixed(1)},${d.toFixed(1)} ${f.toFixed(1)},${p.toFixed(1)}`}function R(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function De(e,t,n=`#6E6961`){return`<line x1="${(e-3).toFixed(1)}" y1="${(t+3).toFixed(1)}" x2="${(e+3).toFixed(1)}" y2="${(t-3).toFixed(1)}" stroke="${n}" stroke-width="1" />`}function Oe(e){let{facadeRect:t,viewWidth:n,viewHeight:r}=e,i=`#2B2925`,a=e.isOversize?`#B45309`:R(e.accentColor||`#1E40AF`),o=r-40,s=[];s.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${r}" width="100%" role="img" aria-label="2D чертеж фасада ${e.widthMm} на ${e.heightMm} мм" data-facade-svg="true">`),s.push(`<rect x="1" y="1" width="${n-2}" height="${r-2}" rx="6" fill="#FBF9F5" stroke="#E3DDD3" stroke-width="1" />`);let c=o-4;for(let e=24;e<=n-24;e+=24)s.push(`<line x1="${e}" y1="10" x2="${e}" y2="${c}" stroke="#EFECE5" stroke-width="0.55" />`);for(let e=24;e<=c;e+=24)s.push(`<line x1="10" y1="${e}" x2="${n-10}" y2="${e}" stroke="#EFECE5" stroke-width="0.55" />`);s.push(`<line x1="12" y1="${o}" x2="${n-12}" y2="${o}" stroke="#E3DDD3" stroke-width="0.9" />`);let l=e.thicknessMm>=22?8:6,u=n-58,d=[];for(let e=16;e<=33;e+=5){let t=u+.6,n=u+l-.6,r=Math.max(12.6,e-(n-t));d.push(`<line x1="${t.toFixed(1)}" y1="${e.toFixed(1)}" x2="${n.toFixed(1)}" y2="${r.toFixed(1)}" stroke="#9E9689" stroke-width="0.65" />`)}if(s.push(`<g data-part="thickness-profile"><rect x="${u}" y="12" width="${l}" height="22" rx="1" fill="#EFECE5" stroke="#6E6961" stroke-width="1" />`+d.join(``)+`<line x1="${u+l}" y1="12" x2="${u+l}" y2="34" stroke="${e.strokeHex}" stroke-width="1.6" />`+(e.hasBackEdgePaint?`<line x1="${u}" y1="12" x2="${u}" y2="18" stroke="${a}" stroke-width="2" /><line x1="${u}" y1="28" x2="${u}" y2="34" stroke="${a}" stroke-width="2" />`:``)+`<text x="${u+l+5}" y="22" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="700" fill="#2B2925">S=${e.thicknessMm} мм</text>`+(e.hasBackEdgePaint?`<text x="${u+l+5}" y="32" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="7.5" font-weight="600" fill="${a}">тыл 100</text>`:`<text x="${u+l+5}" y="32" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="7.5" fill="#787166">сечение</text>`)+`</g>`),s.push(`<rect x="${(t.x+2.5).toFixed(1)}" y="${(t.y+3.5).toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="1.5" fill="rgba(30,29,26,0.08)" />`),s.push(`<rect x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="1.5" fill="${R(e.fillHex)}" stroke="${e.strokeHex}" stroke-width="1.6" data-part="facade-panel" />`),e.isGlossFinish&&!e.cutoutRect&&t.w>=28&&t.h>=28&&s.push(`<line x1="${(t.x+t.w*.16).toFixed(1)}" y1="${(t.y+t.h*.72).toFixed(1)}" x2="${(t.x+t.w*.76).toFixed(1)}" y2="${(t.y+t.h*.14).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.4" opacity="0.35" />`,`<line x1="${(t.x+t.w*.3).toFixed(1)}" y1="${(t.y+t.h*.8).toFixed(1)}" x2="${(t.x+t.w*.84).toFixed(1)}" y2="${(t.y+t.h*.28).toFixed(1)}" stroke="#FFFFFF" stroke-width="0.9" opacity="0.22" />`),e.hasMillingFrame&&t.w>=24&&t.h>=24){let n=e.cutoutRect?e.cutoutRect.x-t.x:null,r=n===null?Math.min(10,t.w*.14,t.h*.12):Math.max(2,Math.min(4.5,n*.35));s.push(`<g data-part="milling-frame"><rect x="${(t.x+r).toFixed(1)}" y="${(t.y+r).toFixed(1)}" width="${(t.w-r*2).toFixed(1)}" height="${(t.h-r*2).toFixed(1)}" rx="1" fill="none" stroke="${e.innerStrokeHex}" stroke-width="1.1" stroke-dasharray="4 3" />`+(!e.cutoutRect&&t.w>=44&&t.h>=44?`<rect x="${(t.x+r+2.5).toFixed(1)}" y="${(t.y+r+2.5).toFixed(1)}" width="${(t.w-(r+2.5)*2).toFixed(1)}" height="${(t.h-(r+2.5)*2).toFixed(1)}" rx="0.8" fill="none" stroke="${e.innerStrokeHex}" stroke-width="0.7" opacity="0.75" />`:``)+`</g>`)}if(e.hasBrassMolding&&t.w>=20&&t.h>=20){let n=e.cutoutRect?e.cutoutRect.x-t.x:null,r=n===null?Math.min(4.5,t.w*.1,t.h*.08):Math.max(1.8,Math.min(3.5,n*.3));s.push(`<rect x="${(t.x+r).toFixed(1)}" y="${(t.y+r).toFixed(1)}" width="${(t.w-r*2).toFixed(1)}" height="${(t.h-r*2).toFixed(1)}" rx="1" fill="none" stroke="#B68D2C" stroke-width="1.6" data-part="brass-molding" />`)}if(e.hasIntegratedHandle&&t.w>=20&&t.h>=24){let n=e.cutoutRect?Math.max(2.5,(e.cutoutRect.y-t.y)*.55):5.5,r=Math.min(5.5,n,Math.max(3,t.h*.025)),i=e.isDarkFill?`rgba(255,255,255,0.5)`:`#5C574F`;s.push(`<g data-part="integrated-handle"><rect x="${(t.x+1.5).toFixed(1)}" y="${(t.y+1.2).toFixed(1)}" width="${(t.w-3).toFixed(1)}" height="${r.toFixed(1)}" fill="rgba(30,29,26,0.13)" /><line x1="${(t.x+1.5).toFixed(1)}" y1="${(t.y+1.2+r).toFixed(1)}" x2="${(t.x+t.w-1.5).toFixed(1)}" y2="${(t.y+1.2+r).toFixed(1)}" stroke="${i}" stroke-width="1.1" /></g>`)}if(e.cutoutRect){let t=e.cutoutRect;if(s.push(`<rect x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="${t.rx.toFixed(1)}" fill="#DDE7EC" stroke="#526A78" stroke-width="1.35" data-part="showcase-cutout" />`),t.w>14&&t.h>14&&s.push(`<line x1="${(t.x+t.w*.2).toFixed(1)}" y1="${(t.y+t.h*.78).toFixed(1)}" x2="${(t.x+t.w*.78).toFixed(1)}" y2="${(t.y+t.h*.2).toFixed(1)}" stroke="#7B95A6" stroke-width="1" opacity="0.55" />`,`<line x1="${(t.x+t.w*.35).toFixed(1)}" y1="${(t.y+t.h*.85).toFixed(1)}" x2="${(t.x+t.w*.85).toFixed(1)}" y2="${(t.y+t.h*.35).toFixed(1)}" stroke="#7B95A6" stroke-width="0.85" opacity="0.38" />`),t.showLabel){let e=t.x+t.w/2,n=t.y+t.h/2,r=t.labelRotated?` transform="rotate(-90 ${e.toFixed(1)} ${n.toFixed(1)})"`:``;s.push(`<text x="${e.toFixed(1)}" y="${n.toFixed(1)}"${r} text-anchor="middle" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="${t.labelFontSize}" font-weight="700" fill="#3A5463" data-part="cutout-label">${R(t.label)}</text>`)}}for(let t of e.hinges){let e=t.r+t.crossPad;s.push(`<g data-part="hinge-cup"><circle cx="${t.cx.toFixed(1)}" cy="${t.cy.toFixed(1)}" r="${t.r.toFixed(1)}" fill="#FFFFFF" fill-opacity="0.92" stroke="${a}" stroke-width="1.2" /><line x1="${(t.cx-e).toFixed(1)}" y1="${t.cy.toFixed(1)}" x2="${(t.cx+e).toFixed(1)}" y2="${t.cy.toFixed(1)}" stroke="${a}" stroke-width="0.75" /><line x1="${t.cx.toFixed(1)}" y1="${(t.cy-e).toFixed(1)}" x2="${t.cx.toFixed(1)}" y2="${(t.cy+e).toFixed(1)}" stroke="${a}" stroke-width="0.75" /></g>`)}if(e.tensioner){let t=e.tensioner,r=t.headRadius,i=r*.55,o=t.yTop+r,c=t.yBottom-r,l=Math.min(1.4,r*.45);s.push(`<g data-part="tensioner"><line x1="${(t.x-l).toFixed(1)}" y1="${o.toFixed(1)}" x2="${(t.x-l).toFixed(1)}" y2="${c.toFixed(1)}" stroke="#3F3B36" stroke-width="0.9" stroke-dasharray="5 3" /><line x1="${(t.x+l).toFixed(1)}" y1="${o.toFixed(1)}" x2="${(t.x+l).toFixed(1)}" y2="${c.toFixed(1)}" stroke="#3F3B36" stroke-width="0.9" stroke-dasharray="5 3" /><line x1="${t.x.toFixed(1)}" y1="${o.toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${c.toFixed(1)}" stroke="${a}" stroke-width="0.95" stroke-dasharray="8 3 2 3" /><circle cx="${t.x.toFixed(1)}" cy="${t.yTop.toFixed(1)}" r="${r.toFixed(1)}" fill="#FBF9F5" stroke="#3F3B36" stroke-width="1.2" /><line x1="${(t.x-i).toFixed(1)}" y1="${t.yTop.toFixed(1)}" x2="${(t.x+i).toFixed(1)}" y2="${t.yTop.toFixed(1)}" stroke="#3F3B36" stroke-width="0.85" /><line x1="${t.x.toFixed(1)}" y1="${(t.yTop-i).toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${(t.yTop+i).toFixed(1)}" stroke="#3F3B36" stroke-width="0.85" /><circle cx="${t.x.toFixed(1)}" cy="${t.yBottom.toFixed(1)}" r="${r.toFixed(1)}" fill="#FBF9F5" stroke="#3F3B36" stroke-width="1.2" /><line x1="${(t.x-i).toFixed(1)}" y1="${t.yBottom.toFixed(1)}" x2="${(t.x+i).toFixed(1)}" y2="${t.yBottom.toFixed(1)}" stroke="#3F3B36" stroke-width="0.85" /><line x1="${t.x.toFixed(1)}" y1="${(t.yBottom-i).toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${(t.yBottom+i).toFixed(1)}" stroke="#3F3B36" stroke-width="0.85" /></g>`);let u=Math.min(n-56,e.rightDimX+10),d=u+3,f=d+86>n-6;s.push(`<g data-part="tensioner-callout"><line x1="${(t.x+r+.5).toFixed(1)}" y1="${t.yTop.toFixed(1)}" x2="${u.toFixed(1)}" y2="${t.yTop.toFixed(1)}" stroke="#787166" stroke-width="0.8" stroke-dasharray="2 2" />`+(f?`<text x="${d.toFixed(1)}" y="${(t.yTop-3).toFixed(1)}" text-anchor="start" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="#3F3B36">Натяжитель</text><text x="${d.toFixed(1)}" y="${(t.yTop+7).toFixed(1)}" text-anchor="start" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8" fill="#787166">(тыл)</text>`:`<text x="${d.toFixed(1)}" y="${t.yTop.toFixed(1)}" text-anchor="start" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="#3F3B36">Натяжитель (тыл)</text>`)+`</g>`)}let f=t.x-20,p=e.hinges.length>0&&f<96;if(e.hinges.length>0){let n=e.hinges[0],r=e.hinges[e.hinges.length-1],i=[];i.push(`<line x1="${f.toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${f.toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="#787166" stroke-width="0.85" />`),i.push(`<line x1="${(t.x-3).toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${(f-4).toFixed(1)}" y2="${t.y.toFixed(1)}" stroke="#B5ADA0" stroke-width="0.75" />`,`<line x1="${(t.x-3).toFixed(1)}" y1="${(t.y+t.h).toFixed(1)}" x2="${(f-4).toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="#B5ADA0" stroke-width="0.75" />`,De(f,t.y),De(f,t.y+t.h));for(let n of e.hinges)i.push(`<line x1="${(t.x-3).toFixed(1)}" y1="${n.cy.toFixed(1)}" x2="${(f-4).toFixed(1)}" y2="${n.cy.toFixed(1)}" stroke="#B5ADA0" stroke-width="0.75" />`,De(f,n.cy));let c=n.cy-t.y,l=r.cy-n.cy,u=t.y+t.h-r.cy,d=f-6;if(c>=9.5){let n=t.y+c/2;i.push(`<text x="${d.toFixed(1)}" y="${n.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" fill="#5C574F">${e.hingeEffOffsetMm}</text>`)}if(e.hingeStepLabel&&l>=18){let t=(n.cy+r.cy)/2;i.push(`<text x="${d.toFixed(1)}" y="${t.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="#2B2925">${R(e.hingeStepLabel)}</text>`)}if(e.hinges.length>=2&&u>=9.5&&l>=24){let t=r.cy+u/2;i.push(`<text x="${d.toFixed(1)}" y="${t.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" fill="#5C574F">${e.hingeEffOffsetMm}</text>`)}let m=`∅${e.hingeDiameterMm} · K${e.hingeEdgeInsetMm}`;if(p){let e=Math.min(o-8,t.y+t.h+13);i.push(`<text x="${t.x.toFixed(1)}" y="${e.toFixed(1)}" text-anchor="start" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="${a}">${R(m)}</text>`)}else{let e=Math.max(t.y+13,n.cy),r=f-28;i.push(`<line x1="${(f-4).toFixed(1)}" y1="${n.cy.toFixed(1)}" x2="${r.toFixed(1)}" y2="${e.toFixed(1)}" stroke="#B5ADA0" stroke-width="0.75" stroke-dasharray="2 2" />`,`<text x="${(r-3).toFixed(1)}" y="${e.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" font-weight="600" fill="${a}">${R(m)}</text>`)}s.push(`<g data-part="hinge-chain">${i.join(``)}</g>`)}if(e.cutoutRect&&e.cutoutStileMm!==null){let n=Math.min(o-8,t.y+t.h+13),r=`рамка ${e.cutoutStileMm} мм`;p?t.w>=115&&s.push(`<text x="${(t.x+t.w).toFixed(1)}" y="${n.toFixed(1)}" text-anchor="end" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" fill="#3A5463" data-part="frame-stile-label">${R(r)}</text>`):s.push(`<text x="${(t.x+t.w/2).toFixed(1)}" y="${n.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="8.5" fill="#3A5463" data-part="frame-stile-label">${R(r)}</text>`)}let m=e.topDimY,h=Math.min(7,t.w*.35);s.push(`<line x1="${t.x.toFixed(1)}" y1="${(t.y-3).toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${(m-4).toFixed(1)}" stroke="#B5ADA0" stroke-width="0.9" />`,`<line x1="${(t.x+t.w).toFixed(1)}" y1="${(t.y-3).toFixed(1)}" x2="${(t.x+t.w).toFixed(1)}" y2="${(m-4).toFixed(1)}" stroke="#B5ADA0" stroke-width="0.9" />`,`<line x1="${t.x.toFixed(1)}" y1="${m.toFixed(1)}" x2="${(t.x+t.w).toFixed(1)}" y2="${m.toFixed(1)}" stroke="${i}" stroke-width="1.1" />`,`<polygon points="${Ee(t.x,m,180,h)}" fill="${i}" />`,`<polygon points="${Ee(t.x+t.w,m,0,h)}" fill="${i}" />`,`<text x="${e.topLabelX.toFixed(1)}" y="${(m-6).toFixed(1)}" text-anchor="middle" font-family="EngCalcInter, sans-serif" font-size="12" font-weight="700" fill="#1E1D1A" data-dim="width">${e.widthMm} мм</text>`);let g=e.rightDimX,_=Math.min(7,t.h*.35);s.push(`<line x1="${(t.x+t.w+3).toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${(g+4).toFixed(1)}" y2="${t.y.toFixed(1)}" stroke="#B5ADA0" stroke-width="0.9" />`,`<line x1="${(t.x+t.w+3).toFixed(1)}" y1="${(t.y+t.h).toFixed(1)}" x2="${(g+4).toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="#B5ADA0" stroke-width="0.9" />`,`<line x1="${g.toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${g.toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="${a}" stroke-width="1.1" />`,`<polygon points="${Ee(g,t.y,-90,_)}" fill="${a}" />`,`<polygon points="${Ee(g,t.y+t.h,90,_)}" fill="${a}" />`,`<text x="${(g+7).toFixed(1)}" y="${(t.y+t.h/2+4).toFixed(1)}" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="12" font-weight="700" fill="${a}" data-dim="height">${e.heightMm} мм</text>`);let v=e.hinges.length>0?` · Петли: ${e.hinges.length}×∅${e.hingeDiameterMm}`:``,y=e.isSchematicScale?` · (усл.)`:``,b=`${e.sku} · S=${e.thicknessMm} мм · ${e.areaM2Text}${v}${y}`,x=e.optionTags.length>0,S=x?r-24:r-16;if(s.push(`<text x="${(n/2).toFixed(1)}" y="${S.toFixed(1)}" text-anchor="middle" font-family="EngCalcInter, sans-serif" font-size="10.5" font-weight="600" fill="#3F3B36">${R(b)}</text>`),x){let t=e.optionTags.join(` · `),i=t.length>72?8:t.length>56?8.8:9.5;s.push(`<text x="${(n/2).toFixed(1)}" y="${(r-10).toFixed(1)}" text-anchor="middle" font-family="EngCalcInter, sans-serif" font-size="${i}" fill="#6E6961">${R(t)}</text>`)}return s.push(`</svg>`),s.join(``)}function ke(e,t,n,r,i,a=7,o=2.2){let s=r*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=t-c*a,d=n-l*a;e.save(),e.fillStyle=i,e.beginPath(),e.moveTo(t,n),e.lineTo(u-l*o,d+c*o),e.lineTo(u+l*o,d-c*o),e.closePath(),e.fill(),e.restore()}function Ae(e,t,n,r=`#6E6961`){e.save(),e.strokeStyle=r,e.lineWidth=1,e.beginPath(),e.moveTo(t-3,n+3),e.lineTo(t+3,n-3),e.stroke(),e.restore()}async function je(e){if(typeof document>`u`)throw Error(`Canvas rendering requires a browser DOM`);if(`fonts`in document&&typeof document.fonts.load==`function`)try{await Promise.all([document.fonts.load(`12px EngCalcInter`),document.fonts.load(`700 12px EngCalcInter`)])}catch{}let t=e.viewWidth,n=e.viewHeight,r=document.createElement(`canvas`);r.width=t*2,r.height=n*2;let i=r.getContext(`2d`);if(!i)throw Error(`Could not acquire 2D canvas context`);i.scale(2,2);let a=e.facadeRect,o=`#2B2925`,s=e.isOversize?`#B45309`:e.accentColor||`#1E40AF`,c=n-40;i.fillStyle=`#FBF9F5`,i.fillRect(0,0,t,n),i.strokeStyle=`#E3DDD3`,i.lineWidth=1,i.strokeRect(.5,.5,t-1,n-1);let l=c-4;i.strokeStyle=`#EFECE5`,i.lineWidth=.55,i.beginPath();for(let e=24;e<=t-24;e+=24)i.moveTo(e,10),i.lineTo(e,l);for(let e=24;e<=l;e+=24)i.moveTo(10,e),i.lineTo(t-10,e);i.stroke(),i.strokeStyle=`#E3DDD3`,i.lineWidth=.9,i.beginPath(),i.moveTo(12,c),i.lineTo(t-12,c),i.stroke();let u=e.thicknessMm>=22?8:6,d=t-58;i.fillStyle=`#EFECE5`,i.fillRect(d,12,u,22),i.strokeStyle=`#9E9689`,i.lineWidth=.65,i.beginPath();for(let e=16;e<=33;e+=5){let t=d+.6,n=d+u-.6,r=Math.max(12.6,e-(n-t));i.moveTo(t,e),i.lineTo(n,r)}if(i.stroke(),i.strokeStyle=`#6E6961`,i.lineWidth=1,i.strokeRect(d,12,u,22),i.strokeStyle=e.strokeHex,i.lineWidth=1.6,i.beginPath(),i.moveTo(d+u,12),i.lineTo(d+u,34),i.stroke(),e.hasBackEdgePaint&&(i.strokeStyle=s,i.lineWidth=2,i.beginPath(),i.moveTo(d,12),i.lineTo(d,18),i.moveTo(d,28),i.lineTo(d,34),i.stroke()),i.textAlign=`left`,i.textBaseline=`alphabetic`,i.fillStyle=`#2B2925`,i.font=`700 8.5px EngCalcInter, sans-serif`,i.fillText(`S=${e.thicknessMm} мм`,d+u+5,22),e.hasBackEdgePaint?(i.fillStyle=s,i.font=`600 7.5px EngCalcInter, sans-serif`,i.fillText(`тыл 100`,d+u+5,32)):(i.fillStyle=`#787166`,i.font=`400 7.5px EngCalcInter, sans-serif`,i.fillText(`сечение`,d+u+5,32)),i.fillStyle=`rgba(30,29,26,0.08)`,i.fillRect(a.x+2.5,a.y+3.5,a.w,a.h),i.fillStyle=e.fillHex,i.fillRect(a.x,a.y,a.w,a.h),i.strokeStyle=e.strokeHex,i.lineWidth=1.6,i.strokeRect(a.x,a.y,a.w,a.h),e.isGlossFinish&&!e.cutoutRect&&a.w>=28&&a.h>=28&&(i.save(),i.strokeStyle=`rgba(255,255,255,0.35)`,i.lineWidth=1.4,i.beginPath(),i.moveTo(a.x+a.w*.16,a.y+a.h*.72),i.lineTo(a.x+a.w*.76,a.y+a.h*.14),i.stroke(),i.strokeStyle=`rgba(255,255,255,0.22)`,i.lineWidth=.9,i.beginPath(),i.moveTo(a.x+a.w*.3,a.y+a.h*.8),i.lineTo(a.x+a.w*.84,a.y+a.h*.28),i.stroke(),i.restore()),e.hasMillingFrame&&a.w>=24&&a.h>=24){let t=e.cutoutRect?e.cutoutRect.x-a.x:null,n=t===null?Math.min(10,a.w*.14,a.h*.12):Math.max(2,Math.min(4.5,t*.35));i.save(),i.setLineDash([4,3]),i.strokeStyle=e.innerStrokeHex,i.lineWidth=1.1,i.strokeRect(a.x+n,a.y+n,a.w-n*2,a.h-n*2),!e.cutoutRect&&a.w>=44&&a.h>=44&&(i.setLineDash([]),i.lineWidth=.7,i.globalAlpha=.75,i.strokeRect(a.x+n+2.5,a.y+n+2.5,a.w-(n+2.5)*2,a.h-(n+2.5)*2)),i.restore()}if(e.hasBrassMolding&&a.w>=20&&a.h>=20){let t=e.cutoutRect?e.cutoutRect.x-a.x:null,n=t===null?Math.min(4.5,a.w*.1,a.h*.08):Math.max(1.8,Math.min(3.5,t*.3));i.save(),i.strokeStyle=`#B68D2C`,i.lineWidth=1.6,i.strokeRect(a.x+n,a.y+n,a.w-n*2,a.h-n*2),i.restore()}if(e.hasIntegratedHandle&&a.w>=20&&a.h>=24){let t=e.cutoutRect?Math.max(2.5,(e.cutoutRect.y-a.y)*.55):5.5,n=Math.min(5.5,t,Math.max(3,a.h*.025)),r=e.isDarkFill?`rgba(255,255,255,0.5)`:`#5C574F`;i.save(),i.fillStyle=`rgba(30,29,26,0.13)`,i.fillRect(a.x+1.5,a.y+1.2,a.w-3,n),i.strokeStyle=r,i.lineWidth=1.1,i.beginPath(),i.moveTo(a.x+1.5,a.y+1.2+n),i.lineTo(a.x+a.w-1.5,a.y+1.2+n),i.stroke(),i.restore()}if(e.cutoutRect){let t=e.cutoutRect;if(i.fillStyle=`#DDE7EC`,i.fillRect(t.x,t.y,t.w,t.h),i.strokeStyle=`#526A78`,i.lineWidth=1.35,i.strokeRect(t.x,t.y,t.w,t.h),t.w>14&&t.h>14&&(i.strokeStyle=`rgba(123, 149, 166, 0.55)`,i.lineWidth=1,i.beginPath(),i.moveTo(t.x+t.w*.2,t.y+t.h*.78),i.lineTo(t.x+t.w*.78,t.y+t.h*.2),i.stroke(),i.strokeStyle=`rgba(123, 149, 166, 0.38)`,i.lineWidth=.85,i.beginPath(),i.moveTo(t.x+t.w*.35,t.y+t.h*.85),i.lineTo(t.x+t.w*.85,t.y+t.h*.35),i.stroke()),t.showLabel){i.save(),i.fillStyle=`#3A5463`,i.font=`700 ${t.labelFontSize}px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`;let e=t.x+t.w/2,n=t.y+t.h/2;t.labelRotated?(i.translate(e,n),i.rotate(-Math.PI/2),i.fillText(t.label,0,0)):i.fillText(t.label,e,n),i.restore()}}for(let t of e.hinges){let e=t.r+t.crossPad;i.fillStyle=`rgba(255,255,255,0.92)`,i.strokeStyle=s,i.lineWidth=1.2,i.beginPath(),i.arc(t.cx,t.cy,t.r,0,Math.PI*2),i.fill(),i.stroke(),i.lineWidth=.75,i.beginPath(),i.moveTo(t.cx-e,t.cy),i.lineTo(t.cx+e,t.cy),i.moveTo(t.cx,t.cy-e),i.lineTo(t.cx,t.cy+e),i.stroke()}if(e.tensioner){let n=e.tensioner,r=n.headRadius,a=r*.55,o=n.yTop+r,c=n.yBottom-r,l=Math.min(1.4,r*.45);i.save(),i.strokeStyle=`#3F3B36`,i.lineWidth=.9,i.setLineDash([5,3]),i.beginPath(),i.moveTo(n.x-l,o),i.lineTo(n.x-l,c),i.moveTo(n.x+l,o),i.lineTo(n.x+l,c),i.stroke(),i.strokeStyle=s,i.lineWidth=.95,i.setLineDash([8,3,2,3]),i.beginPath(),i.moveTo(n.x,o),i.lineTo(n.x,c),i.stroke(),i.setLineDash([]);for(let e of[n.yTop,n.yBottom])i.fillStyle=`#FBF9F5`,i.strokeStyle=`#3F3B36`,i.lineWidth=1.2,i.beginPath(),i.arc(n.x,e,r,0,Math.PI*2),i.fill(),i.stroke(),i.lineWidth=.85,i.beginPath(),i.moveTo(n.x-a,e),i.lineTo(n.x+a,e),i.moveTo(n.x,e-a),i.lineTo(n.x,e+a),i.stroke();let u=Math.min(t-56,e.rightDimX+10),d=u+3,f=d+86>t-6;i.strokeStyle=`#787166`,i.lineWidth=.8,i.setLineDash([2,2]),i.beginPath(),i.moveTo(n.x+r+.5,n.yTop),i.lineTo(u,n.yTop),i.stroke(),i.setLineDash([]),i.textAlign=`left`,i.textBaseline=`middle`,f?(i.fillStyle=`#3F3B36`,i.font=`600 8.5px EngCalcInter, sans-serif`,i.fillText(`Натяжитель`,d,n.yTop-3),i.fillStyle=`#787166`,i.font=`400 8px EngCalcInter, sans-serif`,i.fillText(`(тыл)`,d,n.yTop+7)):(i.fillStyle=`#3F3B36`,i.font=`600 8.5px EngCalcInter, sans-serif`,i.fillText(`Натяжитель (тыл)`,d,n.yTop)),i.restore()}let f=a.x-20,p=e.hinges.length>0&&f<96;if(e.hinges.length>0){let t=e.hinges[0],n=e.hinges[e.hinges.length-1];i.save(),i.strokeStyle=`#787166`,i.lineWidth=.85,i.beginPath(),i.moveTo(f,a.y),i.lineTo(f,a.y+a.h),i.stroke(),i.strokeStyle=`#B5ADA0`,i.lineWidth=.75,i.beginPath(),i.moveTo(a.x-3,a.y),i.lineTo(f-4,a.y),i.moveTo(a.x-3,a.y+a.h),i.lineTo(f-4,a.y+a.h);for(let t of e.hinges)i.moveTo(a.x-3,t.cy),i.lineTo(f-4,t.cy);i.stroke(),Ae(i,f,a.y),Ae(i,f,a.y+a.h);for(let t of e.hinges)Ae(i,f,t.cy);let r=t.cy-a.y,o=n.cy-t.cy,l=a.y+a.h-n.cy,u=f-6;i.textAlign=`right`,i.textBaseline=`middle`,r>=9.5&&(i.fillStyle=`#5C574F`,i.font=`400 8.5px EngCalcInter, sans-serif`,i.fillText(String(e.hingeEffOffsetMm),u,a.y+r/2)),e.hingeStepLabel&&o>=18&&(i.fillStyle=`#2B2925`,i.font=`600 8.5px EngCalcInter, sans-serif`,i.fillText(e.hingeStepLabel,u,(t.cy+n.cy)/2)),e.hinges.length>=2&&l>=9.5&&o>=24&&(i.fillStyle=`#5C574F`,i.font=`400 8.5px EngCalcInter, sans-serif`,i.fillText(String(e.hingeEffOffsetMm),u,n.cy+l/2));let d=`∅${e.hingeDiameterMm} · K${e.hingeEdgeInsetMm}`;if(p){let e=Math.min(c-8,a.y+a.h+13);i.fillStyle=s,i.font=`600 8.5px EngCalcInter, sans-serif`,i.textAlign=`left`,i.fillText(d,a.x,e)}else{let e=Math.max(a.y+13,t.cy),n=f-28;i.strokeStyle=`#B5ADA0`,i.lineWidth=.75,i.setLineDash([2,2]),i.beginPath(),i.moveTo(f-4,t.cy),i.lineTo(n,e),i.stroke(),i.setLineDash([]),i.fillStyle=s,i.font=`600 8.5px EngCalcInter, sans-serif`,i.textAlign=`right`,i.fillText(d,n-3,e)}i.restore()}if(e.cutoutRect&&e.cutoutStileMm!==null){let t=Math.min(c-8,a.y+a.h+13),n=`рамка ${e.cutoutStileMm} мм`;i.save(),i.fillStyle=`#3A5463`,i.font=`400 8.5px EngCalcInter, sans-serif`,i.textBaseline=`middle`,p?a.w>=115&&(i.textAlign=`right`,i.fillText(n,a.x+a.w,t)):(i.textAlign=`center`,i.fillText(n,a.x+a.w/2,t)),i.restore()}let m=e.topDimY,h=Math.min(7,a.w*.35);i.strokeStyle=`#B5ADA0`,i.lineWidth=.9,i.beginPath(),i.moveTo(a.x,a.y-3),i.lineTo(a.x,m-4),i.moveTo(a.x+a.w,a.y-3),i.lineTo(a.x+a.w,m-4),i.stroke(),i.strokeStyle=o,i.lineWidth=1.1,i.beginPath(),i.moveTo(a.x,m),i.lineTo(a.x+a.w,m),i.stroke(),ke(i,a.x,m,180,o,h),ke(i,a.x+a.w,m,0,o,h),i.fillStyle=`#1E1D1A`,i.font=`700 12px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`bottom`,i.fillText(`${e.widthMm} мм`,e.topLabelX,m-5);let g=e.rightDimX,_=Math.min(7,a.h*.35);i.strokeStyle=`#B5ADA0`,i.lineWidth=.9,i.beginPath(),i.moveTo(a.x+a.w+3,a.y),i.lineTo(g+4,a.y),i.moveTo(a.x+a.w+3,a.y+a.h),i.lineTo(g+4,a.y+a.h),i.stroke(),i.strokeStyle=s,i.lineWidth=1.1,i.beginPath(),i.moveTo(g,a.y),i.lineTo(g,a.y+a.h),i.stroke(),ke(i,g,a.y,-90,s,_),ke(i,g,a.y+a.h,90,s,_),i.fillStyle=s,i.font=`700 12px EngCalcInter, sans-serif`,i.textAlign=`left`,i.textBaseline=`middle`,i.fillText(`${e.heightMm} мм`,g+7,a.y+a.h/2);let v=e.hinges.length>0?` · Петли: ${e.hinges.length}×∅${e.hingeDiameterMm}`:``,y=e.isSchematicScale?` · (усл.)`:``,b=`${e.sku} · S=${e.thicknessMm} мм · ${e.areaM2Text}${v}${y}`,x=e.optionTags.length>0,S=x?n-24:n-16;if(i.fillStyle=`#3F3B36`,i.font=`600 10.5px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`alphabetic`,i.fillText(b,t/2,S),x){let r=e.optionTags.join(` · `),a=r.length>72?8:r.length>56?8.8:9.5;i.fillStyle=`#6E6961`,i.font=`400 ${a}px EngCalcInter, sans-serif`,i.fillText(r,t/2,n-10)}return r.toDataURL(`image/png`)}var Me=`production-v2.4`,z,Ne,Pe,Fe,B,Ie,Le,Re,ze,Be,Ve=Symbol.for(`pv`),V={},He=[],Ue=/^m(i|n|o|s|text|space)$/,We=Array.isArray,Ge=He.slice,H=Object.assign;function U(e){e&&e.parentNode&&e.remove()}function Ke(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?Ge.call(arguments,2):n),W(e,o,r,i,null)}function W(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Ve,__v:i||++Ne,__i:-1,__u:0};return!i&&z.vnode&&z.vnode(a),a}function qe(e){return e.children}function Je(e,t){this.props=e,this.context=t,this.__g=0}function Ye(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&Ye(e.__,e.__i+1)}function Xe(e){(8&e.__g||(e.__g|=8,Pe.push(e),B++))&&Fe==z.debounceRendering||((Fe=z.debounceRendering)||queueMicrotask)(G)}function G(){try{for(var e,t,n,r,i,a,o,s=1;Pe.length;)if(z.__k&&z.__k(),Pe.length>s&&Pe.sort(Ie),e=Pe.shift(),s=Pe.length,e&&8&e.__g&&(i=e.__P)&&(r=(t=e.__v).__e,a=[],o=[],(n=H({constructor:Ve},t)).__v=t.__v+1,z.vnode&&z.vnode(n),it(i,n,t,e.__n,i.namespaceURI,32&t.__u?[r]:null,a,r||Ye(t),32&t.__u,o),n.__v=t.__v,n.__.__k[n.__i]=n,st(a,n,o),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(e){return e&&(n.__e=e.__e)})}finally{(B=Pe.length)&&(Fe||queueMicrotask)(G)}}function Ze(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,h,g,_,v=r.__k||He;for(We(t)||(t=[t]),c=Qe(n,t,v,c,g=t.length),d=0;d<g;d++)(p=n.__k[d])!=null&&(f=~p.__i&&v[p.__i]||V,p.__i=d,_=it(e,p,f,i,a,o,s,c,l,u),m=p.__e,(f.ref!=p.ref||8&f.__u)&&(f.ref&&lt(f.ref,null,p,f),p.ref&&u.push(p.ref,p.__c||m,p)),h||=m,!(4&p.__u)||p.__v&&c&&c==f.__e&&typeof p.type==`function`?typeof p.type==`function`&&_!==void 0?c=_:m&&(c=m.nextSibling):c=$e(p,c,e,!f.__v),f.__&&(f.__=f.__e=null),p.__u&=-21);return n.__e=h,c}function Qe(e,t,n,r,i){var a,o,s,c,l,u,d,f,p,m=n.length,h=m,g=0,_=0,v=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=v[a]=W(null,o):We(o)?o=v[a]=W(qe,{children:o}):o.constructor===Ve&&o.__b?o=v[a]=W(o.type,o.props,o.key,o.ref,o.__v):v[a]=o,c=a+g,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=et(o,n,c,h))&&(h--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?g--:l==c+1?g++:l!=c&&(l>c?g--:g++,_=1)):(~l||(i>m?g--:i<m&&g++),typeof o.type!=`function`&&(o.__u|=4))):v[a]=null;if(_){for(u=[],d=[],a=0;a<i;a++)if((o=v[a])&&16&o.__u){for(g=0,f=u.length;g<f;)u[p=g+f>>1]<o.__i?g=p+1:f=p;u[g]=o.__i,d[a]=g+1}for(g=u.length;a--;)d[a]&&(d[a]==g?g--:v[a].__u|=4)}if(h)for(a=0;a<m;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=Ye(s)),ut(s,s));return r}function $e(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=$e(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=Ye(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function et(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function tt(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function nt(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||tt(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||tt(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=Be[t]||(Be[t]=rt(t)),(e.__a||={})[t]=ze,a=t!=(t=t.replace(Re,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function rt(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[Le]==null)t[Le]=ze++;else if(t[Le]<this.__a[e])return;return n(z.event?z.event(t):t)}}}function it(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O=t.type;if(t.constructor!==Ve)return null;128&n.__u&&(c=32&n.__u,u=n.__c.__z)&&(t.__u|=c,d=a=[],u.nodeType==8?s=at(u,a):a.push(u),s=a[0]||s),(u=z.__b)&&u(t);e:if(typeof O==`function`){f=o.length;try{if(_=t.props,v=(u=O.prototype)&&u.render,y=(u=O.contextType)&&r[u.__c],b=u?y?y.props.value:u.__:r,(p=n.__c)?(t.__c=p,2&p.__g&&(p.__g|=1)):(v?t.__c=p=new O(_,b):(t.__c=p=new Je(_,b),p.constructor=O,p.render=dt),y&&y.sub(p),p.state||(p.state={}),p.__n=r,p.__g|=8,p.__h=[],p.__k=[]),v&&(p.__s||(p.__s=p.state),O.getDerivedStateFromProps&&(p.__s==p.state&&(p.__s=H({},p.__s)),H(p.__s,O.getDerivedStateFromProps(_,p.__s)))),m=p.props,h=p.state,p.__v=t,n.__c){if(_!==m&&v&&!O.getDerivedStateFromProps&&p.componentWillReceiveProps&&p.componentWillReceiveProps(_,b),t.__v==n.__v&&!(8&p.__g)||!(4&p.__g)&&p.shouldComponentUpdate&&!1===p.shouldComponentUpdate(_,p.__s,b)){t.__v!=n.__v&&(p.props=_,p.state=p.__s,p.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),He.push.apply(p.__h,p.__k),p.__k=[],p.__h.length&&o.push(p),s=Ye(n);break e}p.componentWillUpdate&&p.componentWillUpdate(_,p.__s,b),v&&p.componentDidUpdate&&p.__h.push(function(){p.componentDidUpdate(m,h,g)})}else v&&!O.getDerivedStateFromProps&&p.componentWillMount&&p.componentWillMount(),v&&p.componentDidMount&&p.__h.push(p.componentDidMount);p.context=b,p.props=_,p.__P=e,p.__g&=-5,x=z.__r,S=v?1:25;do p.__g&=-9,x&&x(t),u=p.render(p.props,p.state=p.__s,p.context);while(8&p.__g&&--S);v&&(He.push.apply(p.__h,p.__k),p.__k=[]),p.state=p.__s,p.getChildContext&&(r=H({},r,p.getChildContext())),v&&n.__c&&p.getSnapshotBeforeUpdate&&(g=p.getSnapshotBeforeUpdate(m,h)),C=u&&u.type===qe&&u.key==null?u.props.children:u,_.__P&&(u=s,i=(e=_.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&ut(e,e)}),n.__k=null),s=n.__k&&Ye(n,0)),s=Ze(e,C,t,n,r,i,a,o,s,c,l),_.__P&&(t.__e=null,s=u),t.__u&=-161,d&&d.some(U),p.__h.length&&o.push(p),1&p.__g&&(p.__g&=-4)}catch(e){if(o.length=f,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(E=a.indexOf(s||void 0))||(E=a.length);(D=a[E-1])&&D.nodeType==8;)E--;for(;E<a.length;E++)if(D=a[E]){if(a[E]=null,w){if(D==T)break}else{if(D.nodeType!=8)break;D.data.startsWith(`$s`)&&(T=at(w=D))}}}if(!w){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;w=s}(u=at(w=t.__c.__z||(t.__c.__z=w)))?(t.__e=w,s=u):t.__e=s,s&&=s.nextSibling}else a&&a.some(U)}else t.__e=n.__e;t.__k||=n.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||ot(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),z.__e(e,t,n)}}else s=t.__e=ct(n.__e,t,n,r,i,a,o,c,l,e);return(u=z.diffed)&&u(t),s}function at(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function ot(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ot))}function st(e,t,n){for(var r=0;r<n.length;)lt(n[r++],n[r++],n[r++]);z.__c&&z.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){z.__e(e,t.__v)}})}function ct(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v=n.props||V,y=t.props,b=t.type;if(b==`svg`?i=`http://www.w3.org/2000/svg`:b==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(u=0;u<a.length;u++)if((m=a[u])&&(b?m.localName==b:m.nodeType==3)){e=m,a[u]=null;break}}if(!e){if(_=l.ownerDocument||document,!b)return _.createTextNode(y);e=_.createElementNS(i,b,y.is?y:l),s&&=(z.__m&&z.__m(t,a),!1),a=null}if(b){if(l=b==`template`&&e.content||e,a=b==`textarea`&&y.defaultValue!=null?null:a&&Ge.call(l.childNodes),!s&&a)for(v={},u=0;u<e.attributes.length;u++)v[(m=e.attributes[u]).name]=m.value;for(u in v)m=v[u],u==`dangerouslySetInnerHTML`?f=m:u==`children`||u in y||u==`value`&&`defaultValue`in y||u==`checked`&&`defaultChecked`in y||nt(e,u,null,m,i);for(u in y)m=y[u],u==`children`?p=m:u==`dangerouslySetInnerHTML`?d=m:u==`value`?h=m:u==`checked`?g=m:s&&typeof m!=`function`||v[u]===m||nt(e,u,m,v[u],i);d?(s||f&&(d.__html==f.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[]):(f&&(e.textContent=``),(b==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&Ue.test(b))&&(i=`http://www.w3.org/1999/xhtml`),Ze(l,p,t,n,r,i,a,o,a?a[0]:n.__k&&Ye(n,0),s,c),a&&a.some(U)),s&&b!=`textarea`||(u=`value`,b==`progress`&&h==null?e.removeAttribute(u):h==null||h===e[u]&&(b!=`progress`||h)||nt(e,u,h,v[u],i),u=`checked`,g!=null&&g!=e[u]&&nt(e,u,g,v[u],i))}else v===y||s&&e.data==y||(e.data=y);return e}function lt(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){z.__e(e,n)}}function ut(e,t,n){var r,i,a,o;if(z.unmount&&z.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||lt(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){z.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&ut(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=at(r,a=[]))&&(r==e.__e&&a.some(U),U(i),U(r)),U(e.__e)),e.__e=e.__c=e.__=null}function dt(e,t,n){return this.constructor(e,n)}function ft(e,t){var n,r,i,a;z.__&&z.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=W(qe,{children:[e]}),i=[],a=[],it(t,t.__k,r||V,V,t.namespaceURI,r?null:t.firstChild?Ge.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),st(i,t.__k,a),t.__k.props.children=null}z={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&(t=i.__v)&&!(1&i.__g)){i.__g|=4;try{if((o=(a=i.constructor)&&a.getDerivedStateFromError)&&i.setState(a.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),o=1),o&&8&i.__g)return void(i.__g|=2)}catch(t){e=t}}throw B=0,e}},Ne=0,Je.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=H({},this.state)),typeof e==`function`&&(e=e(H({},n),this.props)),e&&(H(n,e),this.__v&&(t&&this.__k.push(t),Xe(this)))},Je.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Xe(this))},Je.prototype.render=qe,Pe=[],B=0,Ie=function(e,t){return e.__v.__b-t.__v.__b},Le=Symbol(),Re=/(PointerCapture)$|Capture$/i,ze=0,Be={};function pt(e){return`eng_calc_last_good:${e}`}function mt(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(`ru-RU`,{day:`2-digit`,month:`2-digit`,year:`numeric`})}function ht(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}function K(e){try{let t=window.localStorage.getItem(e);if(!t)return null;let n=JSON.parse(t),r=C(n.manifest),i=S(n.catalog);return!r.ok||!i.ok?null:{manifest:r.value,catalog:i.value,savedAt:n.savedAt}}catch{return null}}async function q(e,t){let n=pt(t||e);try{let t=await fetch(e,{cache:`no-cache`});if(!t.ok)throw Error(`HTTP ${t.status} при загрузке manifest.json`);let r=C(await t.json());if(!r.ok)throw Error(`Некорректный manifest.json: ${r.errors[0]}`);let i=r.value,a=new URL(i.catalog_url,new URL(e,window.location.href)).toString(),o=await fetch(a);if(!o.ok)throw Error(`HTTP ${o.status} при загрузке ${i.catalog_url}`);let s=S(await o.json());if(!s.ok)throw Error(`Некорректный catalog_core.json: ${s.errors[0]}`);let c=s.value;return ht(n,{manifest:i,catalog:c,savedAt:new Date().toISOString()}),{catalog:c,manifest:i,isFallback:!1,fallbackReason:null,priceDateFormatted:mt(c.meta.updated_at)}}catch(e){let t=K(n),r=e instanceof Error?e.message:String(e);if(t)return{catalog:t.catalog,manifest:t.manifest,isFallback:!0,fallbackReason:r,priceDateFormatted:mt(t.catalog.meta.updated_at)};throw e}}var gt,J,_t,vt=Object.is,yt=0,bt=[],xt=[],Y=z,St=Y.__r,Ct=Y.diffed,wt=Y.__c,Tt=Y.unmount;function Et(e){var t=gt++;Y.__h&&Y.__h(J,t,yt||e),yt=0;var n=J.__H||(J.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function X(e){return yt=1,Dt(Lt,e)}function Dt(e,t,n){var r,i=Et(2);return i.t=e,i.__c||(i.__=[n?n(t):Lt(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);vt(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=J,J.__f||(J.__f=!0,J.shouldComponentUpdate=(r=J.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,vt(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}function Z(e,t){var n=Et(3);!Y.__s&&It(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,J.__H.__h.push(n))}function Ot(e){return yt=5,Q(function(){return{current:e}},[])}function Q(e,t){var n=Et(7);return It(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function kt(e){for(var t,n=[],r=function(){try{Pt(t)}catch(r){e?Y.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=xt.shift();)r();xt=n}function At(){var e;do for(kt(1);e=bt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Pt),t.__h.some(Ft),t.__h=[]}catch(n){t.__h=[],Y.__e(n,e.__v)}}while(xt.length)}Y.__k=kt,Y.__r=function(e){St&&St(e);var t=e.__c,n=t.__H;n&&(J==t?t.__h=[]:(n.__h.some(Pt),n.__h.some(Ft)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),J=t,gt=0},Y.diffed=function(e){Ct&&Ct(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&Nt(bt.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),J=null},Y.__c=function(e,t){t.some(function(e){try{e.__h.some(Pt),e.__h=e.__h.filter(function(e){return!e.__||Ft(e)})}catch(t){e.__h=[function(){throw t}]}}),wt&&wt(e,t)},Y.unmount=function(e){Tt&&Tt(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,Nt(xt.push(r))}else Pt(r)}catch(e){t=e}}),r.__H=void 0,t&&Y.__e(t,r.__v))};var jt=typeof requestAnimationFrame==`function`;function Mt(e){var t=function(){clearTimeout(n),jt&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=jt&&requestAnimationFrame(t)}function Nt(e){e!=1&&_t==Y.requestAnimationFrame||((_t=Y.requestAnimationFrame)||Mt)(At)}function Pt(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function Ft(e){e.__c=e.__()}function It(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!vt(t,e[n])})}function Lt(e,t){return typeof t==`function`?t(e):t}var Rt=Symbol.for(`pv`),zt=0;Array.isArray;function $(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Rt,__v:--zt,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),z.vnode&&z.vnode(l),l}var Bt=[[296,716],[396,716],[596,716],[596,916],[596,2100]],Vt=new Set([`3D`,`ПВХ`,`МДФ`,`RAL`,`NCS`,`CS`]);function Ht(e){let t=e.trim();return t?t.charAt(0).toUpperCase()+t.slice(1):``}function Ut(e){let t=e.trim();if(!t)return``;if(!((t.match(/[А-ЯЁа-яё]/g)??[]).length>=4&&t===t.toUpperCase()&&t!==t.toLowerCase()))return Ht(t);let n=t.toLowerCase();return(n.charAt(0).toUpperCase()+n.slice(1)).replace(/\b(3d|пвх|мдф|ral|ncs|cs)\b/gi,e=>{let t=e.toUpperCase();return Vt.has(t)?t:e})}function Wt(e,t){let n=`${e??``} ${t??``}`.toLowerCase();return n.includes(`перламутр`)||n.includes(`металлик`)||n.includes(`сатин`)?`ec-swatch-pearl`:n.includes(`глянец`)||n.includes(`gloss`)?`ec-swatch-gloss`:n.includes(`дерев`)||n.includes(`шпон`)?`ec-swatch-wood`:``}function Gt(e,t){let n=`${e.thickness_mm??19} мм`,r=/^(.+?)\s*\(([^)]+)\)$/,i=t.map(e=>e.name.trim().match(r));if(i.length>=2&&i.every(e=>e!==null)&&new Set(i.map(e=>e[1].trim().toLowerCase())).size===1){let t=e.name.trim().match(r);if(t)return{title:Ht(t[2]),meta:n}}let a=Ut(e.name),o=e.finish?.trim()||``,s=o!==``&&e.name.toLowerCase().includes(o.toLowerCase().slice(0,4));return{title:a,meta:o&&!s?`${n} · ${Ut(o)}`:n}}function Kt(e,t){let n=Ut(e.name),r=e.finish?.trim()||``,i=r!==``&&e.name.toLowerCase().includes(r.toLowerCase().slice(0,4));return`${r&&!i?`${n} — ${Ut(r)}`:n} (${t}/м²)`}function qt(e){let t=`${e.id} ${e.name}`.toLowerCase();return/tensioner|натяжител|выравнивател|hinge|cutout|витрин|петл/i.test(t)?`constructive`:/two_color|back_edge|lacquer|second_side|thickness|цвет|тыльн|лак|второй сторон|толщин/i.test(t)?`coating`:`decor`}function Jt(e){if(e.length<2)return null;let t=e.map(e=>e.trim().split(/\s+/)[0]??``);return t[0]&&t.every(e=>e.toLowerCase()===t[0].toLowerCase())?Ht(t[0]):null}function Yt(e){let t=new Map;for(let n of e){let e=n.exclusive_group?.trim()||``;if(e){let r=t.get(e)??[];r.push(n),t.set(e,r)}}let n=new Set,r=[];for(let i of e){let e=i.exclusive_group?.trim()||``;if(e&&(t.get(e)?.length??0)>=2){if(n.has(e))continue;n.add(e);let i=t.get(e),a=Jt(i.map(e=>e.name)),o=a??Ht(e);r.push({kind:`segmented`,groupKey:e,label:o,options:i.map(e=>{let t=e.name.trim();return a&&t.toLowerCase().startsWith(a.toLowerCase())&&(t=t.slice(a.length).trim()),t=t.replace(/^по\s+/i,``).trim(),{option:e,shortLabel:Ht(t||e.name)}})})}else r.push({kind:`checkbox`,option:i})}return r}function Xt(e){let{catalog:t,assetsBaseUrl:n}=e,r=Q(()=>e.dealerId?t.dealers.find(t=>t.id===e.dealerId)??null:null,[t,e.dealerId]),i=r?.id??null,a=Q(()=>Object.keys(t.meta.exchange_rates),[t]),o=Q(()=>Array.from(new Set(t.materials.map(e=>e.category))),[t]),s=Q(()=>{let e=new Map;for(let n of t.materials)e.set(n.category,(e.get(n.category)??0)+1);return e},[t]),c=Q(()=>{let e=new Set;return t.geometry.hinge_cups&&e.add(t.geometry.hinge_cups.option_id),t.geometry.facade_cutout&&e.add(t.geometry.facade_cutout.option_id),t.options.filter(t=>!e.has(t.id))},[t]),l=Q(()=>{let e={constructive:[],coating:[],decor:[]};for(let t of c)e[qt(t)].push(t);return{constructive:Yt(e.constructive),coating:Yt(e.coating),decor:Yt(e.decor)}},[c]),u=Q(()=>{if(e.initialSku){let n=e.initialSku.trim().toUpperCase(),r=t.materials.find(e=>e.sku.toUpperCase()===n);if(r)return r}return t.materials[0]??null},[t,e.initialSku]),[d,f]=X(e.initialCurrency&&a.includes(e.initialCurrency)?e.initialCurrency:r&&a.includes(r.currency)?r.currency:t.meta.currency_base),[p,m]=X(u?.category??o[0]??``),[h,g]=X(null),[_,v]=X(u?.sku??``),[y,b]=X(396),[x,S]=X(`396`),[C,w]=X(716),[T,E]=X(`716`),[D,O]=X(1),[k,j]=X(`1`),[ee,M]=X(!1),[te,ne]=X(!0),[re,ie]=X([]),[N,ae]=X([]),[oe,ue]=X(0),[P,de]=X({status:`idle`,loadTimeMs:null,errorMessage:null}),[fe,F]=X(!1),[pe,I]=X(null),[me,L]=X(null),[ye,xe]=X(null),[Ce,we]=X(null),[Ee,R]=X(null),[De,ke]=X(!1),[Ae,Me]=X(!1),[z,Ne]=X(!0),[Pe,Fe]=X(!1),B=Q(()=>be(),[]),Ie=Ot(null),Le=Ot(null),Re=Ot(null),ze=Ot(null),Be=Ot(null),Ve=Ot(null);Z(()=>he(de),[]),Z(()=>{e.initialCurrency&&a.includes(e.initialCurrency)?f(e.initialCurrency):r&&a.includes(r.currency)&&f(r.currency)},[e.initialCurrency,r,a]),Z(()=>{if(e.initialSku){let n=e.initialSku.trim().toUpperCase(),r=t.materials.find(e=>e.sku.toUpperCase()===n);r&&(m(r.category),g(null),v(r.sku))}},[e.initialSku,t]),Z(()=>{let e=ze.current;if(!e)return;let t=()=>{ke(e.scrollWidth-e.clientWidth-e.scrollLeft>4)};t(),e.addEventListener(`scroll`,t,{passive:!0});let n=null;return typeof ResizeObserver<`u`&&(n=new ResizeObserver(t),n.observe(e)),()=>{e.removeEventListener(`scroll`,t),n?.disconnect()}},[o]),Z(()=>{if(typeof IntersectionObserver>`u`)return;let e=Be.current,t=Ve.current,n=[];if(e){let t=new IntersectionObserver(e=>{let t=e[0];t&&Me(t.isIntersecting)},{threshold:.05});t.observe(e),n.push(t)}if(t){let e=new IntersectionObserver(e=>{let t=e[0];t&&Ne(t.isIntersecting)},{threshold:.15});e.observe(t),n.push(e)}return()=>{for(let e of n)e.disconnect()}},[]),Z(()=>{let e=Re.current;if(!e)return;let t=e=>{let t=e.target;if(!t)return;let n=t.tagName;if(n===`INPUT`){let e=t.type;(e===`text`||e===`number`||e===`tel`||e===`search`)&&Fe(!0)}else n===`TEXTAREA`&&Fe(!0)},n=()=>{Fe(!1)};e.addEventListener(`focusin`,t),e.addEventListener(`focusout`,n);let r=typeof window<`u`?window.visualViewport:null,i=()=>{r&&typeof window<`u`&&Fe(r.height<window.innerHeight-150)};return r?.addEventListener(`resize`,i),()=>{e.removeEventListener(`focusin`,t),e.removeEventListener(`focusout`,n),r?.removeEventListener(`resize`,i)}},[]);let V=Q(()=>t.materials.filter(e=>e.category===p),[t,p]),He=V.length<=6,Ue=Q(()=>{if(He)return[];let e=new Map;for(let t of V){let n=(t.finish??``).trim();if(!n)continue;let r=n.toLowerCase(),i=e.get(r);i?i.count+=1:e.set(r,{key:r,label:Ut(n),count:1})}return Array.from(e.values())},[V,He]),We=Q(()=>{if(He||!h)return V;let e=V.filter(e=>(e.finish??``).trim().toLowerCase()===h);return e.length>0?e:V},[V,He,h]),Ge=Q(()=>t.materials.find(e=>e.sku.toUpperCase()===_.toUpperCase())??V[0]??t.materials[0]??null,[t.materials,V,_]),H=Q(()=>({sku:_,width_mm:y,height_mm:C,quantity:D,has_cutout:ee,has_hinges:te,extra_option_ids:re,dealer_id:i,currency:d}),[_,y,C,D,ee,te,re,i,d]),U=Q(()=>ce(H,t),[H,t]),Ke=Q(()=>N.length>0?N.map(e=>e.input):[H],[N,H]),W=Q(()=>le(Ke,t,{dealerId:i,currency:d}),[Ke,t,i,d]),Je=Q(()=>Te(H,t),[H,t]),Ye=Q(()=>Oe(Je),[Je]),Xe=Q(()=>JSON.stringify({currency:d,dealerId:i,items:Ke}),[d,i,Ke]);Z(()=>{Le.current&&=(URL.revokeObjectURL(Le.current),null),xe(null)},[Xe]),Z(()=>()=>{Le.current&&=(URL.revokeObjectURL(Le.current),null)},[]);let G=()=>{ue(e=>{let t=e+1;return t>=2&&_e(n),t})};Z(()=>{ie(e=>{let n=e.filter(e=>{let n=t.options.find(t=>t.id===e);return!(n?.min_height_mm!=null&&C<n.min_height_mm)});return n.length===e.length?e:n})},[C,t.options]),Z(()=>{let n=N.length>0?`cart`:`draft`,a=W.items.map((e,t)=>{let n=e.optionsBreakdown.length>0?` | Опции: ${e.optionsBreakdown.map(e=>e.unit===`pcs`?`${e.name} (${e.count})`:e.name).join(`, `)}`:``;return`${t+1}. ${e.materialName} (${e.sku}) ${e.width_mm}×${e.height_mm} мм × ${e.quantity} шт${n} = ${e.lineTotalFormatted}`}),o=r?`Дилер: ${r.name} (${r.id})\n`:``,s={source:`eng-calc-widget`,schema_version:`2.4`,company:t.meta.company,dealer_id:i,currency:d,updated_at:t.meta.updated_at,mode:n,items:W.items.map(e=>({sku:e.sku,name:e.materialName,width_mm:e.width_mm,height_mm:e.height_mm,quantity:e.quantity,has_cutout:e.hasCutout,hinges:e.hingeCount,options:e.optionsBreakdown.map(e=>({id:e.id,name:e.name,unit:e.unit,count:e.count,subtotal_minor:e.subtotalMinor})),area_m2:Number((e.chargeableAreaM2*e.quantity).toFixed(4)),unit_price_minor:e.unitPriceMinor,line_total_minor:e.lineTotalMinor})),total_minor:W.totalMinor,total_formatted:W.totalFormatted,total_area_m2:W.totalChargeableAreaM2,total_weight_kg:W.totalWeightKg,lead_time_days:W.maxLeadTimeDays,summary_text:`${o}${a.join(`
`)}\nИТОГО: ${W.totalFormatted} (${W.totalChargeableAreaM2.toFixed(2)} м², ~${W.totalWeightKg.toFixed(1)} кг)`};e.onSpecChange(s)},[W,N.length,t,d,i,r]),Z(()=>{e.onDiagnosticsChange({pdfEngineStatus:P.status,pdfLoadTimeMs:P.loadTimeMs,lastPdfGenerateMs:Ce,lastPdfSizeBytes:Ee,deliveryMode:B,interactionCount:oe,isFallback:e.isFallback,priceDate:e.priceDateFormatted})},[P,Ce,Ee,B,oe,e.isFallback,e.priceDateFormatted]);let Ze=async()=>{let e=typeof performance<`u`?performance.now():Date.now(),i=await ge(n),a=await je(Te(Ke[0]??H,t)),o=new Date().toISOString(),s=`KP-${o.slice(2,10).replace(/-/g,``)}-${String(W.items.length).padStart(2,`0`)}`,c=await i.generateQuotePdfBlob({company:t.meta.company,branding:t.meta.branding,currency:d,spec:W,drawingPngDataUrl:a,drawingCaption:W.items.length>1?`Эскиз позиции №1 из спецификации`:null,generatedAtIso:o,quoteNumber:s,catalogUpdatedAt:t.meta.updated_at,dealer:r?{id:r.id,name:r.name,price_mode:r.price_mode,contact:r.contact}:null}),l=Math.round((typeof performance<`u`?performance.now():Date.now())-e);return we(l),R(c.size),c};Z(()=>{e.registerPdfGenerator(Ze)}),Z(()=>{if(B===`anchor-download`||P.status!==`ready`)return;let e=window.setTimeout(()=>{Ze().then(e=>{Ie.current={signature:Xe,blob:e,filename:`kp-fasad.pdf`}}).catch(()=>{Ie.current=null})},600);return()=>window.clearTimeout(e)},[Xe,B,P.status]);let Qe=(e,n)=>{m(e),g(null);let r=t.materials.find(t=>t.category===e);r&&v(r.sku),n?.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`smooth`}),G()},$e=e=>{g(e);let t=e?V.filter(t=>(t.finish??``).trim().toLowerCase()===e):V;t.length>0&&!t.some(e=>e.sku===_)&&v(t[0].sku),G()},et=()=>{U.hasBlockingError||(_e(n),ae(e=>[...e,{id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,input:{...H}}]))},tt=e=>{b(e),S(String(e))},nt=e=>{w(e),E(String(e))},rt=e=>{let t=Math.min(500,Math.max(1,Math.trunc(e)));O(t),j(String(t))},it=()=>{let e=Number.parseInt(x,10);!x||Number.isNaN(e)||e<=0?S(String(y)):(b(e),S(String(e)))},at=()=>{let e=Number.parseInt(T,10);!T||Number.isNaN(e)||e<=0?E(String(C)):(w(e),E(String(e)))},ot=()=>{let e=Number.parseInt(k,10),t=Math.min(500,Math.max(1,Number.isNaN(e)?1:e));O(t),j(String(t))},st=e=>{e.width_mm!==void 0&&tt(e.width_mm),e.height_mm!==void 0&&nt(e.height_mm),e.has_cutout!==void 0&&M(e.has_cutout),G()},ct=(e,t)=>{Le.current&&URL.revokeObjectURL(Le.current);let n=URL.createObjectURL(e);Le.current=n,xe({blob:e,url:n,filename:t})},lt=()=>{if(!ye)return;let e=`КП — ${t.meta.company}`;if(typeof navigator<`u`&&typeof navigator.share==`function`&&typeof File<`u`){let t=new File([ye.blob],ye.filename,{type:`application/pdf`});navigator.share({files:[t],title:e}).catch(()=>{I(ve)});return}let n=document.createElement(`a`);n.href=ye.url,n.download=ye.filename,n.style.display=`none`,document.body.appendChild(n),n.click(),n.remove()},ut=async()=>{L(null),I(null);let e=Ie.current;if(B!==`anchor-download`&&e&&e.signature===Xe){let n=await Se({blob:e.blob,filename:e.filename,title:`КП — ${t.meta.company}`,mode:B});n.needsManualAction&&ct(e.blob,e.filename),n.showSafariHint&&I(n.hintText)}else{F(!0);try{let e=await Ze(),n=await Se({blob:e,filename:`kp-fasad.pdf`,title:`КП — ${t.meta.company}`,mode:B});n.needsManualAction&&ct(e,`kp-fasad.pdf`),n.showSafariHint&&I(n.hintText)}catch(e){L(e instanceof Error?e.message:`Ошибка генерации PDF`)}finally{F(!1)}}},dt=e=>{if(e.unit===`pct_material`)return`+${e.price}%`;let n=se(e.price,t,i,d),r=e.unit===`m2`?`/м²`:e.unit===`lm_perimeter`||e.unit===`lm_width`?`/пог.м`:e.unit===`item`?`/изд.`:`/шт`;return`+${A(n,d)}${r}`},ft=e=>{e.min_height_mm!=null&&C<e.min_height_mm||(ie(n=>{if(n.includes(e.id))return n.filter(t=>t!==e.id);let r=e.exclusive_group?.trim()||null;return[...r?n.filter(e=>(t.options.find(t=>t.id===e)?.exclusive_group?.trim()||null)!==r):n,e.id]}),G())},pt=e=>{ie(n=>n.filter(n=>(t.options.find(e=>e.id===n)?.exclusive_group?.trim()||``)!==e)),G()},mt=t.geometry.hinge_cups?t.options.find(e=>e.id===t.geometry.hinge_cups.option_id):void 0,ht=t.geometry.facade_cutout?t.options.find(e=>e.id===t.geometry.facade_cutout.option_id):void 0,K=t.rules.width_mm,q=t.rules.height_mm,gt=(K.max-K.min)%5==0?5:1,J=(q.max-q.min)%5==0?5:1,_t=Math.min(K.max,Math.max(K.min,y)),vt=Math.min(q.max,Math.max(q.min,C)),yt=K.max>K.min?`${((_t-K.min)/(K.max-K.min)*100).toFixed(2)}%`:`0%`,bt=q.max>q.min?`${((vt-q.min)/(q.max-q.min)*100).toFixed(2)}%`:`0%`,xt=U.warnings.some(e=>e.code===`WIDTH_OUT_OF_RANGE`),Y=U.warnings.some(e=>e.code===`HEIGHT_OUT_OF_RANGE`),St=Q(()=>Bt.filter(([e,t])=>e>=K.min&&e<=K.max&&t>=q.min&&t<=q.max),[K,q]),Ct=y!==C&&C>=K.min&&C<=K.max&&y>=q.min&&y<=q.max,wt=U.optionsBreakdown.reduce((e,t)=>e+t.subtotalMinor,0),Tt=U.oversizeUnitMinor,Et=Math.max(0,U.unitPriceMinor-wt-Tt),Dt=wt>0||Tt>0,kt=Ae&&!z&&!Pe,At=t.meta.branding.manager_note?.trim()||``,jt=e=>e.map(e=>{if(e.kind===`segmented`){let t=e.options.some(({option:e})=>!(e.min_height_mm!=null&&C<e.min_height_mm)&&re.includes(e.id));return $(`div`,{class:`ec-seg-row`,children:[$(`span`,{class:`ec-seg-label`,children:e.label}),$(`div`,{class:`ec-segmented`,role:`group`,"aria-label":e.label,children:[$(`button`,{type:`button`,class:`ec-seg-item${t?``:` ec-seg-item-active`}`,"aria-pressed":!t,"data-seg-none":e.groupKey,onClick:()=>pt(e.groupKey),children:$(`span`,{children:`Нет`})}),e.options.map(({option:e,shortLabel:t})=>{let n=e.min_height_mm??null,r=n!==null&&C<n,i=!r&&re.includes(e.id);return $(`label`,{for:`ec-opt-${e.id}`,class:`ec-seg-item${i?` ec-seg-item-active`:``}${r?` ec-seg-item-disabled`:``}`,title:e.name,"data-option-disabled":r?`true`:void 0,children:[$(`input`,{id:`ec-opt-${e.id}`,class:`ec-seg-input`,type:`checkbox`,checked:i,disabled:r,onChange:()=>ft(e)}),$(`span`,{children:t}),$(`span`,{class:`ec-opt-price ec-seg-price`,children:dt(e)})]},e.id)})]})]},`seg-${e.groupKey}`)}let t=e.option,n=t.min_height_mm??null,r=n!==null&&C<n,i=!r&&re.includes(t.id);return $(`label`,{class:`ec-check-row${r?` ec-check-row-disabled`:``}`,for:`ec-opt-${t.id}`,"data-option-disabled":r?`true`:void 0,title:r?`Доступно при высоте от ${n} мм`:void 0,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-${t.id}`,class:`ec-checkbox`,type:`checkbox`,checked:i,disabled:r,onChange:()=>ft(t)}),$(`span`,{children:[t.name,n!==null&&!t.name.toLowerCase().includes(`от ${n}`)&&$(`span`,{class:`ec-opt-hint`,children:[` (от `,n,` мм)`]})]})]}),$(`span`,{class:`ec-opt-price`,children:dt(t)})]},t.id)}),Mt=!!(mt||ht||l.constructive.length>0),Nt=l.coating.length>0,Pt=l.decor.length>0;return $(`div`,{ref:Re,class:`ec-root`,style:{"--eng-calc-accent":t.meta.branding.accent_color,"--eng-calc-accent-text":t.meta.branding.accent_text_color,"--eng-calc-surface":t.meta.branding.surface_color},children:[$(`header`,{class:`ec-header`,children:[$(`div`,{class:`ec-title-wrap`,children:[$(`h2`,{class:`ec-company`,children:t.meta.company}),$(`p`,{class:`ec-subtitle`,children:[`Прайс от `,e.priceDateFormatted,r?` · Дилер: ${r.name}`:``]})]}),$(`div`,{class:`ec-header-controls`,children:[$(`label`,{class:`ec-currency-label`,for:`ec-currency`,children:`Валюта`}),$(`select`,{id:`ec-currency`,class:`ec-select-sm`,value:d,onChange:e=>{f(e.currentTarget.value),G()},children:a.map(e=>$(`option`,{value:e,children:e},e))})]})]}),e.isFallback&&$(`div`,{class:`ec-banner ec-banner-warn ec-fallback-top`,role:`status`,"data-fallback-banner":`true`,children:$(`span`,{children:[`Офлайн-режим: сервер прайса временно недоступен, загружена сохраненная копия прайса от`,` `,$(`strong`,{children:e.priceDateFormatted}),`.`]})}),$(`div`,{class:`ec-grid`,children:[$(`section`,{class:`ec-preview-col`,"aria-label":`2D-чертеж изделия`,children:[$(`div`,{class:`ec-svg-box`,dangerouslySetInnerHTML:{__html:Ye}}),$(`div`,{class:`ec-chips`,children:[$(`span`,{class:`ec-chip`,children:[$(`span`,{class:`ec-swatch`,style:{backgroundColor:U.hex}}),U.sku]}),$(`span`,{class:`ec-chip`,"data-chip":`area`,children:[`Площадь: `,U.chargeableAreaM2.toFixed(3),` м²`,U.quantity>1?` (×${U.quantity} = ${(U.chargeableAreaM2*U.quantity).toFixed(3)})`:``]}),$(`span`,{class:`ec-chip`,"data-chip":`weight`,children:[`Вес: ~`,U.unitWeightKg.toFixed(2),` кг`,U.quantity>1?` (×${U.quantity} = ${U.totalWeightKg.toFixed(2)})`:``]}),$(`span`,{class:`ec-chip`,children:[`Срок: `,U.leadTimeDays,` раб. дн.`]})]})]}),$(`section`,{class:`ec-controls-col`,ref:Be,"aria-label":`Параметры фасада`,children:[$(`div`,{class:`ec-section`,children:[$(`div`,{class:`ec-tabs-wrap`,"data-fade-right":De?`true`:void 0,children:[$(`select`,{id:`ec-category`,class:`ec-sr-select`,tabIndex:-1,"aria-hidden":`true`,value:p,onChange:e=>Qe(e.currentTarget.value),children:o.map(e=>$(`option`,{value:e,children:e},e))}),$(`div`,{class:`ec-tabs-track`,ref:ze,role:`tablist`,"aria-label":`Серии фасадов`,children:o.map(e=>$(`button`,{type:`button`,role:`tab`,class:`ec-tab`,"aria-selected":e===p,"data-category-tab":e,title:e,onClick:t=>Qe(e,t.currentTarget),children:[$(`span`,{children:Ut(e)}),$(`span`,{class:`ec-tab-count`,children:s.get(e)??0})]},e))})]}),$(`div`,{class:`ec-material-area`,children:[$(`label`,{id:`ec-material-label`,class:`ec-section-label`,for:`ec-material`,children:`Модель / Декор`}),He?$(qe,{children:[$(`select`,{id:`ec-material`,class:`ec-sr-select`,tabIndex:-1,"aria-hidden":`true`,value:_,onChange:e=>{v(e.currentTarget.value),G()},children:V.map(e=>{let n=se(e.price_m2,t,i,d);return $(`option`,{value:e.sku,children:Kt(e,A(n,d))},e.sku)})}),$(`div`,{class:`ec-swatch-grid`,"data-count":V.length,role:`radiogroup`,"aria-labelledby":`ec-material-label`,children:V.map(e=>{let n=se(e.price_m2,t,i,d),r=e.sku===_,a=Gt(e,V),o=Wt(e.finish,e.name);return $(`button`,{type:`button`,role:`radio`,"aria-checked":r,class:`ec-swatch-card`,"data-sku":e.sku,title:e.name,onClick:()=>{v(e.sku),G()},children:[$(`span`,{class:`ec-swatch-box ${o}`,style:{backgroundColor:e.hex},"aria-hidden":`true`}),$(`span`,{class:`ec-swatch-body`,children:[$(`span`,{class:`ec-swatch-title`,children:a.title}),$(`span`,{class:`ec-swatch-meta`,children:a.meta}),$(`span`,{class:`ec-swatch-price`,children:[A(n,d),`/м²`]})]})]},e.sku)})})]}):$(qe,{children:[Ue.length>=2&&$(`div`,{class:`ec-finish-filters`,role:`group`,"aria-label":`Фильтр по финишу`,children:[$(`button`,{type:`button`,class:`ec-filter-pill`,"aria-pressed":h===null,onClick:()=>$e(null),children:[`Все (`,V.length,`)`]}),Ue.map(e=>$(`button`,{type:`button`,class:`ec-filter-pill`,"aria-pressed":h===e.key,onClick:()=>$e(e.key),children:[e.label,` (`,e.count,`)`]},e.key))]}),$(`div`,{class:`ec-material-select-row`,children:[Ge&&$(`span`,{class:`ec-swatch-box ec-swatch-preview ${Wt(Ge.finish,Ge.name)}`,style:{backgroundColor:Ge.hex},"aria-hidden":`true`}),$(`select`,{id:`ec-material`,class:`ec-select`,value:_,onChange:e=>{v(e.currentTarget.value),G()},children:We.map(e=>{let n=se(e.price_m2,t,i,d);return $(`option`,{value:e.sku,children:Kt(e,A(n,d))},e.sku)})})]})]})]})]}),$(`div`,{class:`ec-section`,children:[$(`div`,{class:`ec-section-head`,children:[$(`span`,{class:`ec-section-label`,children:`Размеры и тираж`}),$(`button`,{type:`button`,class:`ec-swap-btn`,"aria-label":`Поменять ширину и высоту местами`,disabled:!Ct,title:Ct?`Поменять ширину и высоту местами`:`Обмен недоступен для допусков Ш ${K.min}–${K.max} × В ${q.min}–${q.max} мм`,onClick:()=>{if(!Ct)return;let e=C,t=y;tt(e),nt(t),G()},children:`Ш ⇄ В`})]}),$(`div`,{class:`ec-row-2 ec-row-dims`,children:[$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-width`,children:[`Ширина, мм (`,K.min,`–`,K.max,`)`]}),$(`input`,{id:`ec-width`,class:`ec-input ec-num-input`,type:`text`,inputMode:`numeric`,pattern:`[0-9]*`,autoComplete:`off`,"aria-invalid":xt?`true`:void 0,value:x,onInput:e=>{let t=e.currentTarget,n=t.value,r=n.replace(/\D/g,``);if(n!==r&&(t.value=r),S(r),r!==``){let e=Number.parseInt(r,10);e>0&&(b(e),G())}},onBlur:it,onKeyDown:e=>{e.key===`Enter`&&!e.isComposing&&(it(),e.currentTarget.blur())}}),$(`input`,{"aria-label":`Ползунок ширины`,"aria-valuetext":`${_t} мм`,class:`ec-range`,type:`range`,min:K.min,max:K.max,step:gt,value:_t,style:{"--ec-range-pct":yt},onInput:e=>{tt(Number(e.currentTarget.value)),G()}})]}),$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-height`,children:[`Высота, мм (`,q.min,`–`,q.max,`)`]}),$(`input`,{id:`ec-height`,class:`ec-input ec-num-input`,type:`text`,inputMode:`numeric`,pattern:`[0-9]*`,autoComplete:`off`,"aria-invalid":Y?`true`:void 0,value:T,onInput:e=>{let t=e.currentTarget,n=t.value,r=n.replace(/\D/g,``);if(n!==r&&(t.value=r),E(r),r!==``){let e=Number.parseInt(r,10);e>0&&(w(e),G())}},onBlur:at,onKeyDown:e=>{e.key===`Enter`&&!e.isComposing&&(at(),e.currentTarget.blur())}}),$(`input`,{"aria-label":`Ползунок высоты`,"aria-valuetext":`${vt} мм`,class:`ec-range`,type:`range`,min:q.min,max:q.max,step:J,value:vt,style:{"--ec-range-pct":bt},onInput:e=>{nt(Number(e.currentTarget.value)),G()}})]})]}),St.length>0&&$(`div`,{class:`ec-presets`,role:`group`,"aria-label":`Стандартные размеры модулей`,children:St.map(([e,t])=>$(`button`,{type:`button`,class:`ec-preset-btn`,"aria-pressed":y===e&&C===t,"data-preset":`${e}x${t}`,onClick:()=>{tt(e),nt(t),G()},children:[e,`×`,t]},`${e}x${t}`))}),$(`div`,{class:`ec-qty-row`,children:[$(`label`,{class:`ec-label`,for:`ec-qty`,children:`Количество, шт.`}),$(`div`,{class:`ec-stepper`,children:[$(`button`,{type:`button`,class:`ec-stepper-btn ec-stepper-dec`,"aria-label":`Уменьшить количество`,disabled:D<=1,onClick:()=>{rt(D-1),G()},children:`−`}),$(`input`,{id:`ec-qty`,class:`ec-input ec-stepper-input`,type:`text`,inputMode:`numeric`,pattern:`[0-9]*`,autoComplete:`off`,value:k,onInput:e=>{let t=e.currentTarget,n=t.value,r=n.replace(/\D/g,``);if(n!==r&&(t.value=r),j(r),r!==``){let e=Number.parseInt(r,10);e>=1&&(O(Math.min(500,e)),G())}},onBlur:ot,onKeyDown:e=>{e.key===`Enter`&&!e.isComposing&&(ot(),e.currentTarget.blur())}}),$(`button`,{type:`button`,class:`ec-stepper-btn ec-stepper-inc`,"aria-label":`Увеличить количество`,disabled:D>=500,onClick:()=>{rt(D+1),G()},children:`+`})]})]})]}),Mt&&$(`fieldset`,{class:`ec-options-group`,children:[$(`legend`,{class:`ec-section-label`,children:`Конструктив`}),$(`div`,{class:`ec-options-list`,children:[mt&&$(`label`,{class:`ec-check-row`,for:`ec-opt-hinges`,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-hinges`,class:`ec-checkbox`,type:`checkbox`,checked:te,onChange:e=>{ne(e.currentTarget.checked),G()}}),$(`span`,{children:[mt.name,` (`,U.hingeCount||`авто`,` шт.)`]})]}),$(`span`,{class:`ec-opt-price`,children:dt(mt)})]}),ht&&$(`label`,{class:`ec-check-row`,for:`ec-opt-cutout`,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-cutout`,class:`ec-checkbox`,type:`checkbox`,checked:ee,onChange:e=>{M(e.currentTarget.checked),G()}}),$(`span`,{children:ht.name})]}),$(`span`,{class:`ec-opt-price`,children:dt(ht)})]}),jt(l.constructive)]})]}),Nt&&$(`fieldset`,{class:`ec-options-group`,children:[$(`legend`,{class:`ec-section-label`,children:`Покрытие и плита`}),$(`div`,{class:`ec-options-list`,children:jt(l.coating)})]}),Pt&&$(`fieldset`,{class:`ec-options-group`,children:[$(`legend`,{class:`ec-section-label`,children:`Декор`}),$(`div`,{class:`ec-options-list`,children:jt(l.decor)})]}),U.warnings.length>0&&$(`div`,{"aria-live":`polite`,"data-warnings-box":`true`,style:`margin-top:10px`,children:U.warnings.map(e=>$(`div`,{class:`ec-banner ${e.severity===`error`?`ec-banner-error`:`ec-banner-warn`}`,"data-warning-code":e.code,children:[$(`span`,{children:e.message}),e.autoFix&&$(`button`,{type:`button`,class:`ec-btn ec-btn-secondary ec-btn-sm`,"data-autofix-btn":e.code,onClick:()=>st(e.autoFix),children:`Исправить`})]},e.code))}),$(`div`,{class:`ec-price-card`,ref:Ve,"aria-live":`polite`,children:[Dt&&$(`div`,{class:`ec-breakdown`,children:[`Полотно: `,A(Et*U.quantity,d),wt>0?` · Обработка: +${A(wt*U.quantity,d)}`:``,Tt>0?` · Негабарит: +${A(Tt*U.quantity,d)}`:``]}),$(`div`,{class:`ec-price-row`,children:[$(`span`,{class:`ec-price-main`,"data-active-total":`true`,children:U.lineTotalFormatted}),$(`span`,{class:`ec-price-sub`,children:[`за `,U.quantity,` шт.`,U.quantity>1?` (${U.unitPriceFormatted}/шт.)`:``]})]}),$(`div`,{class:`ec-actions`,children:[$(`button`,{type:`button`,class:`ec-btn ec-btn-primary`,disabled:U.hasBlockingError,"data-add-cart-btn":`true`,onClick:et,children:`Добавить в спецификацию`}),$(`button`,{type:`button`,class:`ec-btn ec-btn-secondary`,disabled:fe||W.hasBlockingErrors,"data-download-pdf-btn":`true`,onClick:ut,children:fe?`Генерация PDF…`:`Скачать PDF-КП`})]}),At&&$(`p`,{class:`ec-manager-note`,children:At}),ye&&$(`div`,{class:`ec-pdf-ready`,role:`region`,"aria-label":`PDF-КП готов`,"data-pdf-ready-panel":`true`,children:[$(`div`,{class:`ec-pdf-ready-title`,children:`PDF-КП готов`}),$(`div`,{class:`ec-pdf-ready-actions`,children:[$(`button`,{type:`button`,class:`ec-btn ec-btn-primary ec-btn-sm`,"data-pdf-share-btn":`true`,onClick:lt,children:`Поделиться / Сохранить PDF`}),$(`a`,{class:`ec-btn ec-btn-secondary ec-btn-sm ec-link-btn`,href:ye.url,target:`_blank`,rel:`noopener`,"data-pdf-open-link":`true`,children:`Открыть PDF в новой вкладке`})]}),$(`p`,{class:`ec-pdf-ready-hint`,children:`Если файл открылся во встроенном браузере, нажмите ⋯ → «Открыть в Safari», чтобы сохранить PDF.`})]}),pe&&!ye&&$(`div`,{class:`ec-banner ec-banner-info`,role:`status`,"data-safari-hint":`true`,children:pe}),me&&$(`div`,{class:`ec-banner ec-banner-error`,role:`alert`,children:me})]})]})]}),$(`section`,{class:`ec-cart-section`,"aria-label":`Спецификация заказа`,children:[$(`div`,{class:`ec-cart-head`,children:[$(`h3`,{class:`ec-cart-title`,children:[`Спецификация (`,N.length>0?`${N.length} поз.`:`текущий расчет`,`)`]}),N.length>0&&$(`button`,{type:`button`,class:`ec-btn ec-btn-danger ec-btn-sm`,onClick:()=>ae([]),children:`Очистить`})]}),$(`div`,{class:`ec-table-wrap`,tabIndex:0,role:`region`,"aria-label":`Таблица позиций спецификации`,children:$(`table`,{class:`ec-table`,children:[$(`thead`,{children:$(`tr`,{children:[$(`th`,{children:`Материал`}),$(`th`,{children:`Размер, мм`}),$(`th`,{children:`Опции`}),$(`th`,{children:`Кол-во`}),$(`th`,{class:`ec-col-num`,children:`Сумма`}),N.length>0&&$(`th`,{children:`Действие`})]})}),$(`tbody`,{children:W.items.map((e,t)=>$(`tr`,{children:[$(`td`,{"data-label":`Материал`,children:$(`span`,{children:[$(`strong`,{children:e.materialName}),` (`,e.sku,`)`]})}),$(`td`,{"data-label":`Размер`,children:[e.width_mm,`×`,e.height_mm,` мм`]}),$(`td`,{"data-label":`Опции`,children:e.optionsBreakdown.length>0?e.optionsBreakdown.map(e=>e.unit===`pcs`?`${e.name} (${e.count})`:e.name).join(`, `):`—`}),$(`td`,{"data-label":`Кол-во`,children:[e.quantity,` шт.`]}),$(`td`,{"data-label":`Сумма`,class:`ec-col-num`,children:$(`strong`,{children:e.lineTotalFormatted})}),N.length>0&&$(`td`,{"data-label":`Действие`,children:$(`button`,{type:`button`,class:`ec-btn ec-btn-danger ec-btn-sm`,onClick:()=>ae(e=>e.filter((e,n)=>n!==t)),children:`Удалить`})})]},N[t]?.id??`draft-${t}`))})]})}),W.orderWarnings.length>0&&$(`div`,{"aria-live":`polite`,"data-order-warnings-box":`true`,style:`margin-top:10px`,children:W.orderWarnings.map(e=>$(`div`,{class:`ec-banner ec-banner-warn`,style:`margin-bottom:6px`,"data-order-warning-code":e.code,children:$(`span`,{children:e.message})},e.code))}),$(`div`,{class:`ec-totals-bar`,children:[$(`div`,{children:[$(`span`,{children:[`Площадь: `,$(`strong`,{children:[W.totalChargeableAreaM2.toFixed(3),` м²`]})]}),` `,`·`,` `,$(`span`,{children:[`Вес: `,$(`strong`,{children:[`~`,W.totalWeightKg.toFixed(2),` кг`]})]}),` `,`·`,` `,$(`span`,{children:[`Срок: `,$(`strong`,{children:[`от `,W.maxLeadTimeDays,` раб. дн.`]})]}),W.volumeDiscountMinor>0&&$(`span`,{children:[` `,`· Скидка `,W.volumeDiscountPct,`%:`,` `,$(`strong`,{children:[`−`,A(W.volumeDiscountMinor,d)]})]}),W.smallOrderSurchargeMinor>0&&$(`span`,{children:[` `,`· Малый заказ:`,` `,$(`strong`,{children:[`+`,A(W.smallOrderSurchargeMinor,d)]})]}),W.minOrderApplied&&W.minOrderDeltaMinor>0&&$(`span`,{children:[` `,`· Доплата до мин. заказа:`,` `,$(`strong`,{children:[`+`,A(W.minOrderDeltaMinor,d)]})]})]}),$(`div`,{class:`ec-price-main`,"data-spec-total":`true`,children:W.totalFormatted})]}),$(`p`,{class:`ec-disclaimer`,children:t.meta.branding.disclaimer})]}),kt&&$(`div`,{class:`ec-mobile-sticky`,role:`region`,"aria-label":`Текущий расчёт`,children:[$(`div`,{class:`ec-mobile-sticky-info`,children:[$(`span`,{class:`ec-mobile-sticky-price`,children:U.lineTotalFormatted}),$(`span`,{class:`ec-mobile-sticky-meta`,children:[y,`×`,C,` мм · `,D,` шт.`]})]}),$(`button`,{type:`button`,class:`ec-btn ec-btn-primary ec-mobile-sticky-btn`,disabled:U.hasBlockingError,onClick:et,children:`В спецификацию`})]})]})}var Zt=`
:host {
  all: initial;
  display: block;
  container-type: inline-size;
  font-family: 'EngCalcInter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 16px;
  font-size-adjust: from-font;
  line-height: 1.45;
  color: #1E1D1A;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
}

:host([hidden]) {
  display: none;
}

*, *::before, *::after {
  box-sizing: border-box;
}

button, input, select, textarea {
  font: inherit;
  color: inherit;
  margin: 0;
}

input, select, textarea {
  font-size: max(1rem, 16px);
}

.ec-root {
  --_accent: var(--eng-calc-accent, #1E40AF);
  --_accent-text: var(--eng-calc-accent-text, #FFFFFF);
  --_canvas: var(--eng-calc-canvas, #FBF9F5);
  --_paper: #FBF9F5;
  --_ink: #1E1D1A;
  --_muted: #6E6961;
  --_subtle: #8C867D;
  --_line: #E3DDD3;
  --_line-soft: #EDE8DF;
  --_input-border: #CFC7BA;
  --_accent-soft: #EFF4F2;
  background: var(--_canvas);
  border: var(--eng-calc-frame-border, 1px solid #E3DDD3);
  border-radius: var(--eng-calc-frame-radius, 8px);
  width: 100%;
  max-width: 100%;
  color: var(--_ink);
  font-size: 16px;
}

@supports (background: color-mix(in oklab, red 10%, white)) {
  .ec-root {
    --_accent-soft: color-mix(in oklab, var(--_accent) 7%, #FBF9F5);
  }
}

/* Quiet editorial widget header */
.ec-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
  padding: var(--eng-calc-header-pad, 10px 18px);
  border-bottom: 1px solid var(--_line);
}

.ec-title-wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 10px;
  min-width: 0;
}

.ec-company {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--_muted);
  margin: 0;
  letter-spacing: -0.005em;
}

.ec-subtitle {
  font-size: 0.78rem;
  color: var(--_subtle);
  margin: 0;
}

.ec-header-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.ec-currency-label {
  font-size: 0.78rem;
  color: var(--_subtle);
  font-weight: 500;
}

.ec-select-sm {
  min-height: 36px;
  padding: 4px 10px;
  border: 1px solid var(--_input-border);
  border-radius: 6px;
  background: #FFFFFF;
  color: var(--_ink);
  font-weight: 600;
  cursor: pointer;
  touch-action: manipulation;
  transition: border-color 0.14s ease;
}

.ec-select-sm:hover {
  border-color: #A89F91;
}

/* Banners */
.ec-banner {
  padding: 10px 14px;
  font-size: 0.84rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-radius: 6px;
}

.ec-banner-warn {
  background: #FDF7E7;
  color: #7C4A03;
  border: 1px solid #EBD7A7;
}

.ec-banner-error {
  background: #FDF2F2;
  color: #991B1B;
  border: 1px solid #F3C4C4;
  margin-top: 8px;
}

.ec-banner-info {
  background: #F3F6F8;
  color: #2B4555;
  border: 1px solid #CFDCE3;
  margin-top: 8px;
}

.ec-fallback-top {
  border-radius: 0;
  border-left: 0;
  border-right: 0;
  border-top: 0;
}

/* Main 2-column architectural workspace */
.ec-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  padding: var(--eng-calc-body-pad, 18px);
}

@container (min-width: 760px) {
  .ec-grid {
    grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);
    align-items: start;
    gap: 28px;
  }
  .ec-preview-col {
    position: sticky;
    top: 20px;
  }
}

.ec-preview-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.ec-svg-box {
  width: 100%;
  aspect-ratio: 460 / 380;
  background: var(--_paper);
  border: 1px solid var(--_line);
  border-radius: 8px;
  overflow: hidden;
}

@container (max-width: 540px) {
  .ec-header {
    flex-wrap: nowrap;
    align-items: center;
    gap: 8px 10px;
  }
  .ec-title-wrap {
    flex: 1 1 auto;
    flex-direction: column;
    gap: 1px;
  }
  .ec-currency-label {
    display: none;
  }
  .ec-svg-box {
    max-width: 340px;
    max-height: 268px;
    margin-inline: auto;
  }
}

@container (min-width: 541px) and (max-width: 759px) {
  .ec-svg-box {
    max-width: 500px;
    max-height: 380px;
    margin-inline: auto;
  }
}

.ec-svg-box svg {
  display: block;
  width: 100%;
  height: 100%;
}

/* Quiet editorial caption beneath drawing sheet */
.ec-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 2px 0;
  color: var(--_muted);
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.45;
}

.ec-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 500;
}

.ec-chip:not(:last-child)::after {
  content: "·";
  margin: 0 7px;
  color: #C2B9AC;
}

.ec-swatch {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  border: 1px solid rgba(30, 29, 26, 0.24);
  flex-shrink: 0;
  forced-color-adjust: none;
}

/* Right configuration column (borderless hairline-divided sections) */
.ec-controls-col {
  display: flex;
  flex-direction: column;
  gap: 0;
  min-width: 0;
}

.ec-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 0;
  border-bottom: 1px solid var(--_line-soft);
}

.ec-section:first-child {
  padding-top: 0;
}

.ec-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.ec-section-label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--_muted);
  margin: 0;
  padding: 0;
}

/* Visually hidden synchronized <select> for E2E / form compatibility */
.ec-sr-select {
  position: absolute;
  left: 0;
  top: 0;
  width: 1px;
  height: 1px;
  opacity: 0;
  border: 0;
  padding: 0;
  margin: 0;
  overflow: hidden;
  min-height: 1px;
}

/* Editorial category tabs */
.ec-tabs-wrap {
  position: relative;
  border-bottom: 1px solid var(--_line);
  margin-bottom: 2px;
}

.ec-tabs-track {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 18px;
}

@container (max-width: 540px) {
  .ec-tabs-track {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-x: contain;
    scroll-snap-type: x proximity;
    gap: 16px;
    padding-right: 24px;
  }
  .ec-tabs-track::-webkit-scrollbar {
    display: none;
  }
  .ec-tabs-wrap[data-fade-right="true"]::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 1px;
    width: 36px;
    pointer-events: none;
    background: linear-gradient(to right, rgba(246, 243, 238, 0), var(--_canvas) 82%);
  }
}

.ec-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 8px 0 10px;
  border: 0;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  background: transparent;
  color: var(--_muted);
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.25;
  white-space: nowrap;
  flex: 0 0 auto;
  scroll-snap-align: start;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.14s ease, border-color 0.14s ease;
}

.ec-tab:hover {
  color: var(--_ink);
}

.ec-tab[aria-selected="true"] {
  color: var(--_ink);
  font-weight: 600;
  border-bottom-color: var(--_accent);
}

.ec-tab-count {
  font-size: 0.72rem;
  color: var(--_subtle);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.ec-tab[aria-selected="true"] .ec-tab-count {
  color: var(--_accent);
}

/* Adaptive material picker */
.ec-material-area {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ec-swatch-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

@container (min-width: 460px) {
  .ec-swatch-grid[data-count="3"],
  .ec-swatch-grid[data-count="5"],
  .ec-swatch-grid[data-count="6"] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@container (max-width: 330px) {
  .ec-swatch-grid {
    grid-template-columns: 1fr;
  }
}

.ec-swatch-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 7px;
  border: 1px solid var(--_line);
  background: #FFFFFF;
  color: var(--_ink);
  text-align: left;
  cursor: pointer;
  min-width: 0;
  min-height: 54px;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.14s ease, background-color 0.14s ease;
}

.ec-swatch-card:hover {
  border-color: #B4AA9B;
  background: var(--_paper);
}

.ec-swatch-card[aria-checked="true"] {
  border: 1.5px solid var(--_accent);
  background: var(--_accent-soft);
  padding: 8.5px 9.5px;
}

.ec-swatch-box {
  width: 32px;
  height: 32px;
  border-radius: 5px;
  border: 1px solid rgba(30, 29, 26, 0.15);
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
  forced-color-adjust: none;
}

.ec-swatch-gloss::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.68) 0%,
    rgba(255, 255, 255, 0.12) 42%,
    rgba(255, 255, 255, 0) 52%,
    rgba(255, 255, 255, 0.28) 100%
  );
}

.ec-swatch-pearl::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 252, 245, 0.56) 0%,
    rgba(186, 168, 146, 0.30) 48%,
    rgba(255, 250, 242, 0.44) 100%
  );
}

.ec-swatch-wood::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    90deg,
    rgba(60, 42, 24, 0.08) 0 2px,
    transparent 2px 5px
  );
}

.ec-swatch-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1;
}

.ec-swatch-title {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--_ink);
  line-height: 1.2;
  overflow-wrap: break-word;
}

.ec-swatch-meta {
  font-size: 0.72rem;
  color: var(--_subtle);
  line-height: 1.2;
}

.ec-swatch-price {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--_muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  margin-top: 2px;
}

.ec-swatch-card[aria-checked="true"] .ec-swatch-price {
  color: var(--_accent);
}

/* Large category finish filters & select row */
.ec-finish-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ec-filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 32px;
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid var(--_line);
  background: #FFFFFF;
  color: var(--_muted);
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.14s ease, background-color 0.14s ease, color 0.14s ease;
}

.ec-filter-pill:hover {
  border-color: #A89F91;
  color: var(--_ink);
}

.ec-filter-pill[aria-pressed="true"] {
  border-color: var(--_accent);
  background: var(--_accent-soft);
  color: var(--_accent);
  font-weight: 600;
}

.ec-material-select-row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.ec-swatch-preview {
  width: 44px;
  height: 44px;
  border-radius: 6px;
}

/* Inputs & Selects */
.ec-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.ec-label {
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--_muted);
}

.ec-input, .ec-select {
  width: 100%;
  min-height: 44px;
  padding: 8px 11px;
  border: 1px solid var(--_input-border);
  border-radius: 6px;
  background: #FFFFFF;
  color: var(--_ink);
  transition: border-color 0.14s ease;
}

.ec-input:hover, .ec-select:hover {
  border-color: #A89F91;
}

.ec-num-input {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.ec-input[aria-invalid="true"] {
  border-color: #B91C1C;
  background: #FEF2F2;
}

.ec-input:focus-visible,
.ec-select:focus-visible,
.ec-select-sm:focus-visible,
.ec-btn:focus-visible,
.ec-stepper-btn:focus-visible,
.ec-checkbox:focus-visible,
.ec-tab:focus-visible,
.ec-swatch-card:focus-visible,
.ec-preset-btn:focus-visible,
.ec-swap-btn:focus-visible,
.ec-filter-pill:focus-visible,
.ec-seg-item:focus-visible,
.ec-seg-item:has(.ec-seg-input:focus-visible) {
  outline: 2px solid var(--_accent);
  outline-offset: 2px;
}

.ec-row-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@container (max-width: 480px) {
  .ec-row-dims {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

.ec-swap-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 30px;
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid var(--_line);
  background: #FFFFFF;
  color: var(--_muted);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.14s ease, color 0.14s ease;
}

.ec-swap-btn:hover:not(:disabled) {
  border-color: var(--_accent);
  color: var(--_accent);
}

.ec-swap-btn:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

/* Quick dimension presets */
.ec-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ec-preset-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 34px;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--_line);
  background: #FFFFFF;
  color: var(--_ink);
  font-size: 0.79rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.14s ease, background-color 0.14s ease, color 0.14s ease;
}

.ec-preset-btn:hover {
  border-color: #A89F91;
  background: var(--_paper);
}

.ec-preset-btn[aria-pressed="true"] {
  border-color: var(--_accent);
  background: var(--_accent-soft);
  color: var(--_accent);
  font-weight: 600;
}

/* Custom touch-friendly range slider (WebKit & Firefox rules kept strictly separate) */
.ec-range {
  --ec-slider-track-h: 4px;
  --ec-slider-thumb-size: 20px;
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 38px;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.ec-range::-webkit-slider-runnable-track {
  height: var(--ec-slider-track-h);
  border: 0;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    var(--_accent) var(--ec-range-pct, 0%),
    #948C7F var(--ec-range-pct, 0%)
  );
}

.ec-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: var(--ec-slider-thumb-size);
  height: var(--ec-slider-thumb-size);
  border-radius: 50%;
  background: #FFFFFF;
  border: 2px solid var(--_accent);
  box-shadow: 0 1px 3px rgba(30, 29, 26, 0.22);
  margin-top: calc((var(--ec-slider-track-h) - var(--ec-slider-thumb-size)) / 2);
}

.ec-range::-moz-range-track {
  height: var(--ec-slider-track-h);
  border: 0;
  border-radius: 999px;
  background: #948C7F;
}

.ec-range::-moz-range-progress {
  height: var(--ec-slider-track-h);
  border-radius: 999px;
  background: var(--_accent);
}

.ec-range::-moz-range-thumb {
  width: var(--ec-slider-thumb-size);
  height: var(--ec-slider-thumb-size);
  box-sizing: border-box;
  border-radius: 50%;
  background: #FFFFFF;
  border: 2px solid var(--_accent);
  box-shadow: 0 1px 3px rgba(30, 29, 26, 0.22);
}

.ec-range:focus-visible {
  outline: 2px solid var(--_accent);
  outline-offset: 2px;
  border-radius: 6px;
}

/* Quantity stepper */
.ec-qty-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  margin-top: 2px;
}

.ec-stepper {
  display: grid;
  grid-template-columns: 44px minmax(64px, 1fr) 44px;
  max-width: 184px;
  width: 100%;
  align-items: stretch;
}

.ec-stepper-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  min-height: 44px;
  border: 1px solid var(--_input-border);
  background: var(--_paper);
  color: var(--_ink);
  font-size: 1.15rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.12s ease;
}

.ec-stepper-btn:hover:not(:disabled) {
  background: var(--_line-soft);
}

.ec-stepper-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.ec-stepper-dec {
  border-radius: 6px 0 0 6px;
  border-right: 0;
}

.ec-stepper-inc {
  border-radius: 0 6px 6px 0;
  border-left: 0;
}

.ec-stepper-input {
  border-radius: 0;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  padding: 8px 6px;
}

.ec-stepper-btn:focus-visible,
.ec-stepper-input:focus-visible {
  position: relative;
  z-index: 1;
}

/* Grouped semantic options */
.ec-options-group {
  border: 0;
  padding: 14px 0;
  margin: 0;
  border-bottom: 1px solid var(--_line-soft);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ec-options-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ec-check-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 40px;
  padding: 6px 8px;
  margin: 0 -8px;
  border-radius: 6px;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.12s ease;
}

.ec-check-row:hover {
  background: rgba(30, 29, 26, 0.03);
}

.ec-check-row:has(input:checked) {
  background: var(--_accent-soft);
}

.ec-check-left {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 0.875rem;
  color: var(--_ink);
  min-width: 0;
}

.ec-checkbox {
  width: 18px;
  height: 18px;
  accent-color: var(--_accent);
  cursor: pointer;
  flex-shrink: 0;
}

.ec-opt-price {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--_muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-shrink: 0;
}

.ec-check-row-disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ec-check-row-disabled:hover {
  background: transparent;
}

.ec-check-row-disabled .ec-checkbox {
  cursor: not-allowed;
}

.ec-opt-hint {
  font-size: 0.82em;
  color: var(--_subtle);
  font-weight: 400;
}

/* Segmented control for exclusive_group (e.g. Патина: Нет | Базовая | RAL) */
.ec-seg-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  padding: 6px 0;
}

.ec-seg-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--_ink);
}

.ec-segmented {
  display: inline-flex;
  align-items: stretch;
  border: 1px solid var(--_input-border);
  border-radius: 6px;
  background: #FFFFFF;
  overflow: hidden;
  max-width: 100%;
}

.ec-seg-item {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 5px 12px;
  border: 0;
  border-right: 1px solid var(--_line);
  background: transparent;
  color: var(--_ink);
  font-size: 0.82rem;
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 0.12s ease, color 0.12s ease;
}

.ec-seg-item:last-child {
  border-right: 0;
}

.ec-seg-item:hover:not(.ec-seg-item-active):not(.ec-seg-item-disabled) {
  background: var(--_paper);
}

.ec-seg-item-active,
.ec-seg-item:has(.ec-seg-input:checked) {
  background: var(--_accent);
  color: var(--_accent-text);
  font-weight: 600;
}

.ec-seg-item-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ec-seg-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  margin: 0;
  cursor: pointer;
}

.ec-seg-price {
  font-size: 0.68rem;
  font-weight: 500;
  color: var(--_subtle);
  margin-top: 1px;
}

.ec-seg-item-active .ec-seg-price,
.ec-seg-item:has(.ec-seg-input:checked) .ec-seg-price {
  color: rgba(255, 255, 255, 0.86);
}

/* Price & Action block */
.ec-price-card {
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ec-breakdown {
  font-size: 0.79rem;
  color: var(--_muted);
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
}

.ec-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
}

.ec-price-main {
  font-size: 1.65rem;
  font-weight: 700;
  color: var(--_accent);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.ec-price-sub {
  font-size: 0.84rem;
  color: var(--_muted);
  font-variant-numeric: tabular-nums;
}

.ec-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ec-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 44px;
  padding: 10px 18px;
  border-radius: 6px;
  border: 1px solid transparent;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  flex: 1 1 180px;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: opacity 0.14s ease, background-color 0.14s ease, border-color 0.14s ease;
}

.ec-btn:active:not(:disabled) {
  opacity: 0.88;
}

.ec-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ec-btn-primary {
  background: var(--_accent);
  color: var(--_accent-text);
}

.ec-btn-secondary {
  background: #FFFFFF;
  color: var(--_ink);
  border-color: var(--_ink);
}

.ec-btn-secondary:hover:not(:disabled) {
  background: var(--_paper);
}

.ec-btn-sm {
  min-height: 36px;
  padding: 6px 12px;
  font-size: 0.82rem;
  flex: 0 0 auto;
}

.ec-btn-danger {
  background: transparent;
  color: #991B1B;
  border-color: #E5C2C2;
}

.ec-btn-danger:hover:not(:disabled) {
  background: #FDF2F2;
}

.ec-link-btn {
  text-decoration: none;
}

.ec-manager-note {
  margin: 0;
  padding-top: 2px;
  font-size: 0.78rem;
  color: var(--_muted);
  line-height: 1.45;
}

/* iOS / Telegram PDF ready panel in warm Atelier palette */
.ec-pdf-ready {
  background: var(--_accent-soft);
  border: 1px solid var(--_line);
  border-radius: 7px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ec-pdf-ready-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--_ink);
}

.ec-pdf-ready-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ec-pdf-ready-actions .ec-btn {
  flex: 1 1 160px;
}

.ec-pdf-ready-hint {
  margin: 0;
  font-size: 0.79rem;
  color: var(--_muted);
  line-height: 1.4;
}

/* Printed invoice specification section */
.ec-cart-section {
  border-top: 1px solid var(--_line);
  padding: var(--eng-calc-cart-pad, 20px 18px 18px);
}

.ec-cart-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.ec-cart-title {
  font-size: 0.96rem;
  font-weight: 600;
  color: var(--_ink);
  margin: 0;
}

.ec-table-wrap {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  container-type: inline-size;
}

.ec-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
}

.ec-table th {
  text-align: left;
  padding: 8px 10px;
  color: var(--_muted);
  font-weight: 500;
  font-size: 0.76rem;
  white-space: nowrap;
  border-bottom: 1px solid var(--_line);
}

.ec-table td {
  padding: 10px;
  border-bottom: 1px solid var(--_line-soft);
  vertical-align: middle;
}

.ec-table .ec-col-num {
  text-align: right;
  white-space: nowrap;
}

@container (max-width: 540px) {
  .ec-table, .ec-table thead, .ec-table tbody, .ec-table tr, .ec-table th, .ec-table td {
    display: block;
    width: 100%;
  }
  .ec-table thead {
    display: none;
  }
  .ec-table tr {
    border: 1px solid var(--_line);
    border-radius: 7px;
    padding: 10px 12px;
    margin-bottom: 10px;
    background: var(--_paper);
  }
  .ec-table td {
    border: 0;
    padding: 4px 0;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    text-align: right;
    gap: 8px;
  }
  .ec-table td::before {
    content: attr(data-label);
    font-weight: 500;
    color: var(--_muted);
    text-align: left;
    flex-shrink: 0;
  }
}

.ec-totals-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  margin-top: 14px;
  padding: 13px 16px;
  background: var(--_paper);
  border-radius: 7px;
  border: 1px solid var(--_line);
  font-size: 0.86rem;
  color: var(--_muted);
  font-variant-numeric: tabular-nums;
}

.ec-totals-bar strong {
  color: var(--_ink);
}

.ec-disclaimer {
  margin: 12px 0 0;
  font-size: 0.76rem;
  color: var(--_subtle);
  line-height: 1.45;
}

/* Mobile sticky summary bar */
.ec-mobile-sticky {
  display: none;
}

@media (max-width: 680px) {
  .ec-mobile-sticky {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 40;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px max(14px, env(safe-area-inset-right, 0px)) max(10px, env(safe-area-inset-bottom, 0px)) max(14px, env(safe-area-inset-left, 0px));
    background: rgba(251, 249, 245, 0.94);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
    border-top: 1px solid var(--_line);
    box-shadow: 0 -4px 16px rgba(30, 29, 26, 0.06);
  }
  .ec-mobile-sticky-info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .ec-mobile-sticky-price {
    font-size: 1.12rem;
    font-weight: 700;
    color: var(--_accent);
    font-variant-numeric: tabular-nums;
    line-height: 1.15;
  }
  .ec-mobile-sticky-meta {
    font-size: 0.74rem;
    color: var(--_muted);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .ec-mobile-sticky-btn {
    flex: 0 0 auto;
    min-height: 44px;
    padding: 8px 16px;
    font-size: 0.86rem;
  }
}

@container (max-width: 440px) {
  .ec-header {
    padding: var(--eng-calc-header-pad-sm, 10px 12px);
  }
  .ec-grid {
    padding: var(--eng-calc-body-pad-sm, 14px 12px);
    gap: 16px;
  }
  .ec-cart-section {
    padding: var(--eng-calc-cart-pad-sm, 16px 12px);
  }
}

@media (pointer: coarse) {
  .ec-input, .ec-select, .ec-btn, .ec-stepper-btn {
    min-height: 48px;
  }
  .ec-select-sm {
    min-height: 44px;
  }
  .ec-check-row, .ec-tab, .ec-preset-btn, .ec-seg-item, .ec-filter-pill {
    min-height: 44px;
  }
}
`,Qt=`eng-calc-inter-font-face`,$t=null;function en(){if(typeof CSSStyleSheet>`u`)return null;if(!$t)try{let e=new CSSStyleSheet;e.replaceSync(Zt),$t=e}catch{return null}return $t}function tn(e){if(typeof document>`u`||!document.head||document.getElementById(Qt))return;let t=de(e),n=document.createElement(`style`);n.id=Qt,n.textContent=`
@font-face {
  font-family: 'EngCalcInter';
  src: url('${t}EngCalcInter-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'EngCalcInter';
  src: url('${t}EngCalcInter-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
`.trim(),document.head.appendChild(n)}function nn(e,t){if(typeof document>`u`||!e.trim())return;let n=JSON.stringify(t),r=e.replace(/"/g,`\\"`);document.querySelectorAll(`input[name="${r}"], textarea[name="${r}"]`).forEach(e=>{e.value!==n&&(e.value=n,e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0})))})}var rn=typeof HTMLElement<`u`?HTMLElement:class{},an=class extends rn{static observedAttributes=[`manifest-url`,`assets-base-url`,`target-form-field`,`dealer-id`,`currency`,`initial-sku`];#e;#t=null;#n=null;#r=null;#i=null;#a=!1;constructor(){super();let e=this.attachShadow({mode:`open`}),t=en();if(t&&`adoptedStyleSheets`in e)e.adoptedStyleSheets=[t];else{let t=document.createElement(`style`);t.textContent=Zt,e.appendChild(t)}this.#e=document.createElement(`div`),e.appendChild(this.#e)}get manifestUrl(){return this.getAttribute(`manifest-url`)||`./manifest.json`}get assetsBaseUrl(){return de(this.getAttribute(`assets-base-url`))}get targetFormField(){return this.getAttribute(`target-form-field`)||`calc_spec`}get dealerId(){return this.getAttribute(`dealer-id`)||null}get currency(){return this.getAttribute(`currency`)||null}get initialSku(){return this.getAttribute(`initial-sku`)||null}connectedCallback(){tn(this.assetsBaseUrl),this.#a||(this.#a=!0,this.reloadCatalog())}disconnectedCallback(){ft(null,this.#e)}attributeChangedCallback(e,t,n){t!==n&&this.#a&&(e===`assets-base-url`&&tn(this.assetsBaseUrl),e===`manifest-url`?this.reloadCatalog():this.#t&&this.#s())}async reloadCatalog(e,t){let n=e||this.manifestUrl;this.#o(`Загрузка прайс-листа и инженерных правил…`);try{this.#t=await q(n,t||this.manifestUrl),this.#s()}catch(e){let t=e instanceof Error?e.message:String(e);this.#o(`Не удалось загрузить каталог: ${t}`,!0)}}async generateQuotePdfBlob(){if(!this.#i)throw Error(`Калькулятор еще не инициализирован`);return this.#i()}getLastSpec(){return this.#n}getDiagnostics(){return this.#r}#o(e,t=!1){ft(Ke(`div`,{class:`ec-root`,style:`padding:20px`},Ke(`div`,{class:t?`ec-banner ec-banner-error`:`ec-banner ec-banner-info`,role:t?`alert`:`status`},e)),this.#e)}#s(){if(!this.#t)return;let e=this.#t;ft(Ke(Xt,{catalog:e.catalog,isFallback:e.isFallback,fallbackReason:e.fallbackReason,priceDateFormatted:e.priceDateFormatted,assetsBaseUrl:this.assetsBaseUrl,dealerId:this.dealerId,initialCurrency:this.currency,initialSku:this.initialSku,onSpecChange:e=>{this.#n=e,nn(this.targetFormField,e),this.dispatchEvent(new CustomEvent(`eng-calc:spec-change`,{bubbles:!0,composed:!0,detail:e}))},onDiagnosticsChange:e=>{this.#r=e,this.dispatchEvent(new CustomEvent(`eng-calc:diagnostics`,{bubbles:!0,composed:!0,detail:e}))},registerPdfGenerator:e=>{this.#i=e}}),this.#e)}};function on(e=`eng-calc-widget`){typeof customElements<`u`&&!customElements.get(e)&&customElements.define(e,an)}on();var sn={packageName:`@eng-pipeline/calc-widget`,schemaVersion:`2.4`,engineStage:ue,svgStage:Me,pdfStage:Ce};return e.ENGINE_STAGE=ue,e.EngCalcWidgetElement=an,e.IOS_SAFARI_HINT_TEXT=ve,e.PDF_STAGE=Ce,e.SCHEMA_VERSION=t,e.SVG_STAGE=Me,e.WIDGET_BOOTSTRAP_INFO=sn,e.addRationals=D,e.arrowTrianglePoints=Ee,e.buildFacadeDrawingModel=Te,e.calculateDisplayUnitPriceMinor=se,e.calculateItem=ce,e.calculateSpecification=le,e.decimalToRational=T,e.decimalToScaledBigInt=E,e.deliverPdfBlob=Se,e.detectPdfDeliveryMode=be,e.formatMinorCurrency=A,e.getDefaultAssetsBaseUrl=function(){return P},e.getPdfLoaderTelemetry=function(){return I},e.isIosDevice=ye,e.loadPdfEngine=ge,e.mulRationals=O,e.normalizeBaseUrl=de,e.parseReferenceCsv=function(e){let t=e.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`));if(t.length<2)return[];let n=t[0].includes(`;`)?`;`:`,`,r=t[0].split(n).map(e=>e.trim().toLowerCase()),i=e=>r.indexOf(e),a=[];for(let e=1;e<t.length;e++){let r=t[e].split(n).map(e=>e.trim()),o=e=>{let t=i(e);return t>=0&&t<r.length?r[t]:``},s=o(`extra_option_ids`),c=s?s.split(`|`).map(e=>e.trim()).filter(Boolean):[],l=o(`dealer_id`)||null,u=o(`currency`)||null,d=o(`expected_hinges`);a.push({id:o(`id`)||`ROW-${e}`,description:o(`description`)||`Case ${e}`,input:{sku:o(`sku`),width_mm:Number.parseInt(o(`width_mm`),10),height_mm:Number.parseInt(o(`height_mm`),10),quantity:Number.parseInt(o(`quantity`)||`1`,10),has_cutout:o(`has_cutout`).toLowerCase()===`true`||o(`has_cutout`)===`1`,has_hinges:o(`has_hinges`).toLowerCase()===`true`||o(`has_hinges`)===`1`,extra_option_ids:c,dealer_id:l,currency:u},expected_unit_minor:Number.parseInt(o(`expected_unit_minor`),10),expected_line_total_minor:Number.parseInt(o(`expected_line_total_minor`),10),expected_hinges:d?Number.parseInt(d,10):void 0})}return a},e.prefetchPdfEngine=_e,e.registerEngCalcWidget=on,e.renderFacadeDrawingToPngDataUrl=je,e.renderFacadeSvgMarkup=Oe,e.resolveHingeCount=te,e.roundRationalToMinor=k,e.runReferenceCases=function(e,t){let n=[];for(let r of t){let t=ce(r.input,e),i=t.unitPriceMinor!==r.expected_unit_minor,a=t.lineTotalMinor!==r.expected_line_total_minor,o=r.expected_hinges!==void 0&&t.hingeCount!==r.expected_hinges;(i||a||o)&&n.push({id:r.id,description:r.description,expectedUnitMinor:r.expected_unit_minor,actualUnitMinor:t.unitPriceMinor,expectedLineTotalMinor:r.expected_line_total_minor,actualLineTotalMinor:t.lineTotalMinor})}return n},e.scheduleIdle=fe,e.subscribePdfLoaderTelemetry=he,e.validateItemConstraints=ne,e})({});