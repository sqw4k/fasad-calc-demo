var EngCalcWidget=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});var t=`2.4`,n=[`BYN`,`RUB`,`USD`,`EUR`,`KZT`],r=[`furniture_facade`,`corrugated_fefco`,`sheet_metal_hvac`],i=[`half_up`,`half_even`,`ceil`,`floor`],a=[`line_item`,`total`],o=[`before_dealer_discount`,`after_dealer_discount`],s=[`pcs`,`m2`,`item`,`pct_material`,`lm_perimeter`,`lm_width`],c=[`wholesale_discount`,`retail_markup`],l=/^#[0-9A-Fa-f]{6}$/,u=/^[0-9a-fA-F]{64}$/,d=[`http://`,`https://`,`//`];function f(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function p(e){return typeof e==`string`&&e.trim().length>0}function m(e){return typeof e==`number`&&Number.isFinite(e)}function h(e){return typeof e==`number`&&Number.isInteger(e)&&e>0}function g(e){return typeof e==`number`&&Number.isInteger(e)&&e>=0}function _(e){return p(e)&&!Number.isNaN(Date.parse(e))}function v(e){let t=e.trim().toLowerCase();return t.startsWith(`data:image/`)?!1:d.some(e=>t.startsWith(e))||t.includes(`://`)}function y(e,t,n,r){let i=new Set(t);for(let t of Object.keys(e))i.has(t)||r.push(`${n}: unexpected key '${t}' (extra fields/formulas are forbidden)`)}function b(e,t){return typeof e==`string`&&t.includes(e)}function x(e,t,n){f(e)?(y(e,[`min`,`max`,`step`],t,n),h(e.min)||n.push(`${t}.min: must be integer > 0`),h(e.max)||n.push(`${t}.max: must be integer > 0`),e.step!==void 0&&!h(e.step)&&n.push(`${t}.step: must be integer >= 1`),h(e.min)&&h(e.max)&&e.max<e.min&&n.push(`${t}: max (${e.max}) must be >= min (${e.min})`)):n.push(`${t}: expected object`)}function S(e){let t=[];if(!f(e))return{ok:!1,errors:[`root: expected JSON object`]};y(e,[`meta`,`rounding`,`rules`,`geometry`,`materials`,`options`,`dealers`],`root`,t);let u=e.meta,d=new Set;if(!f(u))t.push(`meta: expected object`);else{if(y(u,[`schema_version`,`company`,`vertical`,`currency_base`,`exchange_rates`,`rates_source`,`rates_fetched_at`,`updated_at`,`branding`],`meta`,t),u.schema_version!==`2.4`&&t.push(`meta.schema_version: expected '2.4'`),p(u.company)||t.push(`meta.company: required non-empty string`),b(u.vertical,r)||t.push(`meta.vertical: invalid value '${String(u.vertical)}'`),b(u.currency_base,n)||t.push(`meta.currency_base: invalid currency '${String(u.currency_base)}'`),p(u.rates_source)||t.push(`meta.rates_source: required non-empty string`),_(u.rates_fetched_at)||t.push(`meta.rates_fetched_at: must be ISO 8601 datetime`),_(u.updated_at)||t.push(`meta.updated_at: must be ISO 8601 datetime`),!f(u.exchange_rates)||Object.keys(u.exchange_rates).length===0)t.push(`meta.exchange_rates: expected non-empty object`);else{for(let[e,r]of Object.entries(u.exchange_rates))b(e,n)?d.add(e):t.push(`meta.exchange_rates: unsupported currency '${e}'`),(!m(r)||r<=0)&&t.push(`meta.exchange_rates.${e}: must be finite number > 0`);if(b(u.currency_base,n)){let e=u.exchange_rates[u.currency_base];e===void 0?t.push(`meta.exchange_rates: missing currency_base '${u.currency_base}'`):(!m(e)||Math.abs(e-1)>1e-9)&&t.push(`meta.exchange_rates.${u.currency_base}: must equal 1.0`)}}if(u.branding!==void 0){if(!f(u.branding))t.push(`meta.branding: expected object`);else{y(u.branding,[`accent_color`,`accent_text_color`,`surface_color`,`logo_svg_data_uri`,`disclaimer`,`phone`,`website`,`manager_note`],`meta.branding`,t);for(let e of[`accent_color`,`accent_text_color`,`surface_color`]){let n=u.branding[e];n===void 0||typeof n==`string`&&l.test(n.trim())||t.push(`meta.branding.${e}: must be #RRGGBB`)}u.branding.disclaimer!==void 0&&!p(u.branding.disclaimer)&&t.push(`meta.branding.disclaimer: must be non-empty string`),u.branding.logo_svg_data_uri!==void 0&&u.branding.logo_svg_data_uri!==null&&(typeof u.branding.logo_svg_data_uri!=`string`||v(u.branding.logo_svg_data_uri))&&t.push(`meta.branding.logo_svg_data_uri: external URLs are forbidden`)}}}let S=e.rounding;f(S)?(y(S,[`minor_unit_scale`,`mode`,`step_minor_units`,`apply_at`],`rounding`,t),S.minor_unit_scale!==100&&t.push(`rounding.minor_unit_scale: must equal 100`),b(S.mode,i)||t.push(`rounding.mode: invalid '${String(S.mode)}'`),h(S.step_minor_units)||t.push(`rounding.step_minor_units: must be integer >= 1`),b(S.apply_at,a)||t.push(`rounding.apply_at: invalid '${String(S.apply_at)}'`)):t.push(`rounding: expected object`);let C=e.rules;if(!f(C))t.push(`rules: expected object`);else{if(y(C,[`min_area_m2`,`width_mm`,`height_mm`,`oversize_height_mm`,`oversize_surcharge_pct`,`surcharge_order`,`volume_discounts`,`min_order_total`,`small_order_threshold_m2`,`small_order_surcharge`],`rules`,t),(!m(C.min_area_m2)||C.min_area_m2<0)&&t.push(`rules.min_area_m2: must be finite number >= 0`),x(C.width_mm,`rules.width_mm`,t),x(C.height_mm,`rules.height_mm`,t),h(C.oversize_height_mm)||t.push(`rules.oversize_height_mm: must be integer > 0`),(!m(C.oversize_surcharge_pct)||C.oversize_surcharge_pct<0)&&t.push(`rules.oversize_surcharge_pct: must be finite number >= 0`),b(C.surcharge_order,o)||t.push(`rules.surcharge_order: invalid '${String(C.surcharge_order)}'`),C.volume_discounts!==void 0){if(!Array.isArray(C.volume_discounts))t.push(`rules.volume_discounts: expected array`);else{let e=0;C.volume_discounts.forEach((n,r)=>{let i=`rules.volume_discounts[${r}]`;f(n)?(y(n,[`min_area_m2`,`discount_pct`],i,t),!m(n.min_area_m2)||n.min_area_m2<=0?t.push(`${i}.min_area_m2: must be > 0`):n.min_area_m2<=e?t.push(`${i}.min_area_m2: must be strictly ascending`):e=n.min_area_m2,(!m(n.discount_pct)||n.discount_pct<0||n.discount_pct>=100)&&t.push(`${i}.discount_pct: must be in [0, 100)`)):t.push(`${i}: expected object`)})}}C.min_order_total!==void 0&&C.min_order_total!==null&&(!m(C.min_order_total)||C.min_order_total<0)&&t.push(`rules.min_order_total: must be finite number >= 0`),C.small_order_threshold_m2!==void 0&&C.small_order_threshold_m2!==null&&(!m(C.small_order_threshold_m2)||C.small_order_threshold_m2<=0)&&t.push(`rules.small_order_threshold_m2: must be finite number > 0`),C.small_order_surcharge!==void 0&&(!m(C.small_order_surcharge)||C.small_order_surcharge<0)&&t.push(`rules.small_order_surcharge: must be finite number >= 0`)}let w=new Set;Array.isArray(e.options)?e.options.forEach((e,n)=>{let r=`options[${n}]`;f(e)?(y(e,[`id`,`name`,`unit`,`price`,`exclusive_group`,`min_height_mm`],r,t),p(e.id)?w.has(e.id.trim())?t.push(`${r}.id: duplicate option id '${e.id}'`):w.add(e.id.trim()):t.push(`${r}.id: required non-empty string`),p(e.name)||t.push(`${r}.name: required non-empty string`),b(e.unit,s)||t.push(`${r}.unit: invalid unit '${String(e.unit)}'`),(!m(e.price)||e.price<0)&&t.push(`${r}.price: must be finite number >= 0`),e.exclusive_group!==void 0&&e.exclusive_group!==null&&(p(e.exclusive_group)||t.push(`${r}.exclusive_group: must be non-empty string`)),e.min_height_mm!==void 0&&e.min_height_mm!==null&&(h(e.min_height_mm)||t.push(`${r}.min_height_mm: must be integer > 0`))):t.push(`${r}: expected object`)}):t.push(`options: expected array`);let T=e.geometry;if(!f(T))t.push(`geometry: expected object`);else{if(y(T,[`facade_cutout`,`hinge_cups`,`fefco_dieline_params`],`geometry`,t),T.facade_cutout!==void 0&&T.facade_cutout!==null){let e=T.facade_cutout;f(e)?(y(e,[`type`,`min_frame_stile_mm`,`min_facade_width_for_cutout_mm`,`min_facade_height_for_cutout_mm`,`corner_radius_mm`,`option_id`],`geometry.facade_cutout`,t),e.type!==`showcase_window`&&t.push(`geometry.facade_cutout.type: must be 'showcase_window'`),h(e.min_frame_stile_mm)||t.push(`geometry.facade_cutout.min_frame_stile_mm: must be integer > 0`),h(e.min_facade_width_for_cutout_mm)||t.push(`geometry.facade_cutout.min_facade_width_for_cutout_mm: must be integer > 0`),h(e.min_facade_height_for_cutout_mm)||t.push(`geometry.facade_cutout.min_facade_height_for_cutout_mm: must be integer > 0`),g(e.corner_radius_mm)||t.push(`geometry.facade_cutout.corner_radius_mm: must be integer >= 0`),p(e.option_id)?w.has(e.option_id.trim())||t.push(`geometry.facade_cutout.option_id '${e.option_id}' does not exist in options`):t.push(`geometry.facade_cutout.option_id: required non-empty string`)):t.push(`geometry.facade_cutout: expected object`)}if(T.hinge_cups!==void 0&&T.hinge_cups!==null){let e=T.hinge_cups;if(!f(e))t.push(`geometry.hinge_cups: expected object`);else if(y(e,[`edge_inset_mm`,`top_bottom_offset_mm`,`cup_diameter_mm`,`option_id`,`count_by_height_mm`],`geometry.hinge_cups`,t),h(e.edge_inset_mm)||t.push(`geometry.hinge_cups.edge_inset_mm: must be integer > 0`),h(e.top_bottom_offset_mm)||t.push(`geometry.hinge_cups.top_bottom_offset_mm: must be integer > 0`),e.cup_diameter_mm!==void 0&&!h(e.cup_diameter_mm)&&t.push(`geometry.hinge_cups.cup_diameter_mm: must be integer > 0`),p(e.option_id)?w.has(e.option_id.trim())||t.push(`geometry.hinge_cups.option_id '${e.option_id}' does not exist in options`):t.push(`geometry.hinge_cups.option_id: required non-empty string`),!Array.isArray(e.count_by_height_mm)||e.count_by_height_mm.length===0)t.push(`geometry.hinge_cups.count_by_height_mm: expected non-empty array`);else{let n=0;e.count_by_height_mm.forEach((e,r)=>{let i=`geometry.hinge_cups.count_by_height_mm[${r}]`;f(e)?(y(e,[`max_height_mm`,`count`],i,t),h(e.max_height_mm)?e.max_height_mm<=n?t.push(`${i}.max_height_mm: must be strictly ascending`):n=e.max_height_mm:t.push(`${i}.max_height_mm: must be integer > 0`),h(e.count)||t.push(`${i}.count: must be integer >= 1`)):t.push(`${i}: expected object`)})}}if(T.fefco_dieline_params!==void 0&&T.fefco_dieline_params!==null){let e=T.fefco_dieline_params;f(e)?(y(e,[`code`,`glue_tab_mm`,`crease_allowance_mm`,`flap_extra_mm`],`geometry.fefco_dieline_params`,t),p(e.code)||t.push(`geometry.fefco_dieline_params.code: required non-empty string`),h(e.glue_tab_mm)||t.push(`geometry.fefco_dieline_params.glue_tab_mm: must be integer > 0`),g(e.crease_allowance_mm)||t.push(`geometry.fefco_dieline_params.crease_allowance_mm: must be integer >= 0`),g(e.flap_extra_mm)||t.push(`geometry.fefco_dieline_params.flap_extra_mm: must be integer >= 0`)):t.push(`geometry.fefco_dieline_params: expected object`)}}let E=new Set;!Array.isArray(e.materials)||e.materials.length===0?t.push(`materials: expected non-empty array`):e.materials.forEach((e,n)=>{let r=`materials[${n}]`;if(!f(e))t.push(`${r}: expected object`);else{if(y(e,[`sku`,`category`,`name`,`price_m2`,`hex`,`weight_kg_m2`,`lead_time_days`,`thickness_mm`,`finish`],r,t),!p(e.sku))t.push(`${r}.sku: required non-empty string`);else{let n=e.sku.trim().toUpperCase();E.has(n)?t.push(`${r}.sku: duplicate material SKU '${e.sku}'`):E.add(n)}p(e.category)||t.push(`${r}.category: required non-empty string`),p(e.name)||t.push(`${r}.name: required non-empty string`),(!m(e.price_m2)||e.price_m2<=0)&&t.push(`${r}.price_m2: must be finite number > 0`),typeof e.hex==`string`&&l.test(e.hex.trim())||t.push(`${r}.hex: must be #RRGGBB`),(!m(e.weight_kg_m2)||e.weight_kg_m2<=0)&&t.push(`${r}.weight_kg_m2: must be finite number > 0`),h(e.lead_time_days)||t.push(`${r}.lead_time_days: must be integer >= 1`),e.thickness_mm!==void 0&&!h(e.thickness_mm)&&t.push(`${r}.thickness_mm: must be integer > 0`)}});let D=new Set;return Array.isArray(e.dealers)?e.dealers.forEach((e,r)=>{let i=`dealers[${r}]`;f(e)?(y(e,[`id`,`name`,`currency`,`price_mode`,`discount_pct`,`markup_pct`,`logo_path`,`contact`],i,t),p(e.id)?D.has(e.id.trim())?t.push(`${i}.id: duplicate dealer id '${e.id}'`):D.add(e.id.trim()):t.push(`${i}.id: required non-empty string`),p(e.name)||t.push(`${i}.name: required non-empty string`),b(e.currency,n)?d.has(e.currency)||t.push(`${i}.currency: '${e.currency}' not found in meta.exchange_rates`):t.push(`${i}.currency: invalid currency '${String(e.currency)}'`),b(e.price_mode,c)||t.push(`${i}.price_mode: invalid '${String(e.price_mode)}'`),(!m(e.discount_pct)||e.discount_pct<0||e.discount_pct>=100)&&t.push(`${i}.discount_pct: must be in [0, 100)`),(!m(e.markup_pct)||e.markup_pct<0)&&t.push(`${i}.markup_pct: must be finite number >= 0`)):t.push(`${i}: expected object`)}):t.push(`dealers: expected array`),t.length>0?{ok:!1,errors:t}:{ok:!0,value:e}}function C(e){let t=[];return f(e)?(y(e,[`schema_version`,`catalog_url`,`sha256`,`updated_at`,`company`,`materials_count`],`manifest`,t),e.schema_version!==`2.4`&&t.push(`manifest.schema_version: expected '2.4'`),p(e.catalog_url)?(v(e.catalog_url)||!e.catalog_url.trim().toLowerCase().endsWith(`.json`))&&t.push(`manifest.catalog_url: must be a relative same-origin .json path`):t.push(`manifest.catalog_url: required non-empty string`),typeof e.sha256==`string`&&u.test(e.sha256.trim())||t.push(`manifest.sha256: must be 64-character hex digest`),_(e.updated_at)||t.push(`manifest.updated_at: must be ISO 8601 datetime`),p(e.company)||t.push(`manifest.company: required non-empty string`),h(e.materials_count)||t.push(`manifest.materials_count: must be integer >= 1`),t.length>0?{ok:!1,errors:t}:{ok:!0,value:e}):{ok:!1,errors:[`manifest: expected JSON object`]}}var w={BYN:`BYN`,RUB:`₽`,USD:`$`,EUR:`€`,KZT:`₸`};function T(e){let t=(typeof e==`number`?e.toString():e).trim();if(!t||t===`NaN`||t===`Infinity`||t===`-Infinity`)throw Error(`Invalid finite decimal value: '${t}'`);let n=1n,r=t;r.startsWith(`-`)?(n=-1n,r=r.slice(1)):r.startsWith(`+`)&&(r=r.slice(1));let i=0,a=r.search(/[eE]/);a!==-1&&(i=Number.parseInt(r.slice(a+1),10),r=r.slice(0,a));let o=r.indexOf(`.`),s,c=0;o===-1?s=r:(s=r.slice(0,o)+r.slice(o+1),c=r.length-o-1);let l=c-i,u=BigInt(s||`0`)*n;return l>=0?{num:u,den:10n**BigInt(l)}:{num:u*10n**BigInt(-l),den:1n}}function E(e,t){let n=T(e),r=10n**BigInt(t);return BigInt(k(n.num*r,n.den,`half_up`,1))}function D(e,t){return e.den===t.den?{num:e.num+t.num,den:e.den}:{num:e.num*t.den+t.num*e.den,den:e.den*t.den}}function O(e,t){return{num:e.num*t.num,den:e.den*t.den}}function k(e,t,n,r=1){if(t<=0n)throw Error(`Denominator must be positive`);let i=BigInt(r);if(i<=0n)throw Error(`stepMinorUnits must be >= 1`);let a=e<0n,o=a?-e:e,s=t*i,c=o/s,l=o%s,u=c;if(l>0n)switch(n){case`half_up`:2n*l>=s&&(u=c+1n);break;case`half_even`:{let e=2n*l;(e>s||e===s&&c%2n!=0n)&&(u=c+1n);break}case`ceil`:a||(u=c+1n);break;case`floor`:a&&(u=c+1n)}let d=u*i;return Number(a?-d:d)}function A(e,t){let n=e<0?`−`:``,r=Math.abs(Math.trunc(e)),i=Math.floor(r/100),a=String(r%100).padStart(2,`0`);return`${n}${i.toString().replace(/\B(?=(\d{3})+(?!\d))/g,`\xA0`)}.${a}\u00a0${w[t]??t}`}var j=1000000n,M=1000n,N=10000n;function P(e,t){let n=t.hinge_cups;if(!n||n.count_by_height_mm.length===0)return 0;for(let t of n.count_by_height_mm)if(e<=t.max_height_mm)return t.count;return n.count_by_height_mm[n.count_by_height_mm.length-1].count}function ee(e,t){let n=[],{rules:r,geometry:i}=t;if(e.width_mm<r.width_mm.min||e.width_mm>r.width_mm.max){let t=Math.min(r.width_mm.max,Math.max(r.width_mm.min,Math.round(e.width_mm)));n.push({code:`WIDTH_OUT_OF_RANGE`,severity:`error`,message:`Ширина ${e.width_mm} мм вне допусков станка (${r.width_mm.min}–${r.width_mm.max} мм).`,autoFix:{width_mm:t}})}if(e.height_mm<r.height_mm.min||e.height_mm>r.height_mm.max){let t=Math.min(r.height_mm.max,Math.max(r.height_mm.min,Math.round(e.height_mm)));n.push({code:`HEIGHT_OUT_OF_RANGE`,severity:`error`,message:`Высота ${e.height_mm} мм вне допусков станка (${r.height_mm.min}–${r.height_mm.max} мм).`,autoFix:{height_mm:t}})}if(e.has_cutout&&i.facade_cutout){let t=i.facade_cutout,r=Math.max(t.min_facade_width_for_cutout_mm,t.min_frame_stile_mm*2+40),a=Math.max(t.min_facade_height_for_cutout_mm,t.min_frame_stile_mm*2+40);(e.width_mm<r||e.height_mm<a)&&n.push({code:`CUTOUT_TOO_SMALL`,severity:`error`,message:`Вырез под витрину требует фасад минимум ${r}×${a} мм (рамка от ${t.min_frame_stile_mm} мм).`,autoFix:{width_mm:Math.max(e.width_mm,r),height_mm:Math.max(e.height_mm,a)}})}r.oversize_surcharge_pct>0&&e.height_mm>r.oversize_height_mm&&e.height_mm<=r.height_mm.max&&n.push({code:`OVERSIZE_SURCHARGE`,severity:`warning`,message:`Негабарит по высоте (> ${r.oversize_height_mm} мм): применяется наценка +${r.oversize_surcharge_pct}%.`,autoFix:{height_mm:r.oversize_height_mm}});let a=e.width_mm*e.height_mm/1e6;return a>0&&a<r.min_area_m2&&n.push({code:`MIN_AREA_APPLIED`,severity:`warning`,message:`Площадь ${a.toFixed(3)} м² меньше минимальной (${r.min_area_m2} м²) — расчет идет по ${r.min_area_m2} м².`}),n}function te(e,t){let n=e.materials.find(e=>e.sku.toUpperCase()===t.trim().toUpperCase());if(!n)throw Error(`Unknown material SKU: '${t}'`);return n}function ne(e,t){if(!t)return null;let n=e.dealers.find(e=>e.id===t);if(!n)throw Error(`Unknown dealer id: '${t}'`);return n}function re(e,t){return e.options.find(e=>e.id===t)}function ie(e,t){if(!t)return e;let n=E(t.discount_pct,2),r=t.price_mode===`retail_markup`?E(t.markup_pct,2):0n,i={num:N-n,den:N},a={num:N+r,den:N};return O(O(e,i),a)}function F(e,t,n,r,i){let a=i?E(i.discount_pct,2):0n,o=i&&i.price_mode===`retail_markup`?E(i.markup_pct,2):0n,s={num:N-a,den:N},c={num:N+o,den:N},l=t?{num:n,den:N}:{num:0n,den:N},u,d;if(r===`before_dealer_discount`){let t=O(e,l);u=O(D(e,t),s),d=O(t,s)}else{let t=O(e,s),n=O(e,l);u=D(t,n),d=n}return{finalRational:O(u,c),oversizeRational:O(d,c)}}function ae(e,t,n,r){let i=ne(t,n),a=r??i?.currency??t.meta.currency_base,o=t.meta.exchange_rates[a];if(o===void 0)throw Error(`Currency '${a}' is not defined in meta.exchange_rates`);let s=T(o),{finalRational:c}=F({num:E(e,2),den:1n},!1,0n,t.rules.surcharge_order,i),l=O(c,s);return k(l.num,l.den,t.rounding.mode,t.rounding.step_minor_units)}function oe(e,t){let n=te(t,e.sku),r=ne(t,e.dealer_id),i=e.currency??r?.currency??t.meta.currency_base,a=t.meta.exchange_rates[i];if(a===void 0)throw Error(`Currency '${i}' is not defined in meta.exchange_rates`);let o=Math.max(1,Math.trunc(e.quantity)),s=Math.max(1,Math.trunc(e.width_mm)),c=Math.max(1,Math.trunc(e.height_mm)),l=ee({...e,width_mm:s,height_mm:c,quantity:o},t),u=BigInt(s)*BigInt(c),d=E(t.rules.min_area_m2,6),f=u>d?u:d,p={num:E(n.price_m2,2)*f,den:j},m=e.has_hinges?e.hinge_count_override&&e.hinge_count_override>0?Math.trunc(e.hinge_count_override):P(c,t.geometry):0,h=T(a),{mode:g,step_minor_units:_}=t.rounding,v={num:0n,den:j},y=[],b=new Set,x=new Set,S=(e,t)=>{if(t<=0)return;if(e.min_height_mm!=null&&c<e.min_height_mm){l.push({code:`OPTION_MIN_HEIGHT_NOT_MET`,severity:`warning`,message:`Опция «${e.name}» доступна при высоте от ${e.min_height_mm} мм и не включена в расчет.`});return}let n=e.exclusive_group?.trim()||null;if(n!==null&&x.has(n))return;b.add(e.id),n!==null&&x.add(n);let i=E(e.price,2),a;if(e.unit===`m2`)a={num:i*f*BigInt(t),den:j};else if(e.unit===`pct_material`){let n=E(e.price,2);a=O(p,{num:n*BigInt(t),den:N})}else a=e.unit===`lm_perimeter`?{num:i*(2n*(BigInt(s)+BigInt(c)))*BigInt(t),den:M}:e.unit===`lm_width`?{num:i*BigInt(s)*BigInt(t),den:M}:{num:i*BigInt(t),den:1n};v=D(v,a);let o=O(ie(a,r),h),u=e.unit===`pct_material`?k(o.num,o.den*BigInt(t),g,_):(()=>{let e=O(ie({num:i,den:1n},r),h);return k(e.num,e.den,g,_)})();y.push({id:e.id,name:e.name,unit:e.unit,count:t,unitPriceMinor:u,subtotalMinor:k(o.num,o.den,g,_)})};if(e.has_hinges&&t.geometry.hinge_cups&&m>0){let e=re(t,t.geometry.hinge_cups.option_id);e&&S(e,m)}if(e.has_cutout&&t.geometry.facade_cutout){let e=re(t,t.geometry.facade_cutout.option_id);e&&S(e,1)}for(let n of e.extra_option_ids??[]){if(b.has(n))continue;let e=re(t,n);e&&S(e,1)}let C=D(p,v),w=t.rules.oversize_surcharge_pct>0&&c>t.rules.oversize_height_mm,{finalRational:ae,oversizeRational:oe}=F(C,w,E(t.rules.oversize_surcharge_pct,2),t.rules.surcharge_order,r),se=O(ae,h),ce=O(oe,h),le=O(p,h),ue=O(v,h),de=k(se.num,se.den,g,_),I={num:se.num*BigInt(o),den:se.den},L=t.rounding.apply_at===`line_item`?de*o:k(I.num,I.den,g,_),R=Number(u)/1e6,z=Number(f)/1e6,B=Math.round(R*n.weight_kg_m2*100)/100,fe=Math.round(B*o*100)/100;return{sku:n.sku,materialName:n.name,category:n.category,hex:n.hex,currency:i,width_mm:s,height_mm:c,quantity:o,actualAreaM2:R,chargeableAreaM2:z,isOversize:w,hingeCount:m,hasCutout:e.has_cutout,unitWeightKg:B,totalWeightKg:fe,leadTimeDays:n.lead_time_days,materialUnitMinor:k(le.num,le.den,g,_),optionsUnitMinor:k(ue.num,ue.den,g,_),oversizeUnitMinor:k(ce.num,ce.den,g,_),unitPriceMinor:de,lineTotalMinor:L,unitPriceFormatted:A(de,i),lineTotalFormatted:A(L,i),lineTotalRational:I,optionsBreakdown:y,warnings:l,hasBlockingError:l.some(e=>e.severity===`error`)}}function se(e,t,n){let r=ne(t,n?.dealerId),i=n?.currency??r?.currency??t.meta.currency_base,a=e.map(e=>oe({...e,dealer_id:n?.dealerId===void 0?e.dealer_id:n.dealerId,currency:i},t)),o=a.reduce((e,t)=>e+t.quantity,0),s=Math.round(a.reduce((e,t)=>e+t.actualAreaM2*t.quantity,0)*1e4)/1e4,c=Math.round(a.reduce((e,t)=>e+t.chargeableAreaM2*t.quantity,0)*1e4)/1e4,l=Math.round(a.reduce((e,t)=>e+t.totalWeightKg,0)*100)/100,u=a.reduce((e,t)=>Math.max(e,t.leadTimeDays),0),{mode:d,step_minor_units:f,apply_at:p}=t.rounding,m;if(p===`total`&&a.length>0){let e=a.reduce((e,t)=>D(e,t.lineTotalRational),{num:0n,den:1n});m=k(e.num,e.den,d,f)}else m=a.reduce((e,t)=>e+t.lineTotalMinor,0);let h=0;for(let e of t.rules.volume_discounts??[])c>=e.min_area_m2&&(h=e.discount_pct);let g=0;if(h>0&&m>0){let e=E(h,2);g=k(BigInt(m)*e,N,d,f)}let _=Math.max(0,m-g),v=E(t.rules.min_area_m2,6),y=a.reduce((e,t)=>{let n=BigInt(t.width_mm)*BigInt(t.height_mm);return e+(n>v?n:v)*BigInt(t.quantity)},0n),b=[],x=0,S=t.rules.small_order_threshold_m2??null,C=t.rules.small_order_surcharge??0;a.length>0&&S!==null&&S>0&&C>0&&y<E(S,6)&&(x=ae(C,t,r?.id??null,i),b.push({code:`SMALL_ORDER_SURCHARGE_APPLIED`,severity:`warning`,message:`Заказ менее ${S} м²: добавлена доплата за малый объем +${A(x,i)}.`}));let w=_+x,T=!1,O=0,j=0,M=w,P=t.rules.min_order_total??null;return a.length>0&&P!==null&&P>0&&(j=ae(P,t,r?.id??null,i),w<j&&(T=!0,O=j-w,M=j,b.push({code:`MIN_ORDER_TOTAL_APPLIED`,severity:`warning`,message:`Минимальная сумма заказа ${A(j,i)}: добавлена доплата +${A(O,i)}.`}))),{currency:i,items:a,totalQuantity:o,totalActualAreaM2:s,totalChargeableAreaM2:c,totalWeightKg:l,maxLeadTimeDays:u,subtotalMinor:m,volumeDiscountPct:h,volumeDiscountMinor:g,smallOrderSurchargeMinor:x,minOrderApplied:T,minOrderDeltaMinor:O,minOrderThresholdMinor:j,orderWarnings:b,totalMinor:M,totalFormatted:A(M,i),hasBlockingErrors:a.some(e=>e.hasBlockingError)}}var ce=`production-v2.4`,le=`./`;if(typeof document<`u`&&document.currentScript instanceof HTMLScriptElement){let e=document.currentScript.src;e&&(le=e.slice(0,e.lastIndexOf(`/`)+1))}function ue(e){let t=e&&e.trim()||le;return t.endsWith(`/`)?t:`${t}/`}function de(e,t=1500){if(typeof window>`u`){e();return}let n=window;typeof n.requestIdleCallback==`function`?n.requestIdleCallback(e,{timeout:t}):window.setTimeout(e,200)}var I=null,L=!1,R={status:`idle`,loadTimeMs:null,errorMessage:null},z=new Set;function B(e){R=e;for(let e of z)e(R)}function fe(e){return z.add(e),e(R),()=>{z.delete(e)}}function pe(e){if(typeof window<`u`&&window.__EngCalcPdfEngine__)return R.status!==`ready`&&B({status:`ready`,loadTimeMs:R.loadTimeMs??0,errorMessage:null}),Promise.resolve(window.__EngCalcPdfEngine__);if(I)return I;let t=`${ue(e)}pdf-engine.iife.js`,n=typeof performance<`u`?performance.now():Date.now();return B({status:`loading`,loadTimeMs:null,errorMessage:null}),I=new Promise((e,r)=>{if(typeof document>`u`){r(Error(`PDF engine can only be loaded in a browser environment`));return}if(document.querySelector(`script[data-eng-calc-pdf-engine="true"]`)&&window.__EngCalcPdfEngine__){B({status:`ready`,loadTimeMs:Math.round((typeof performance<`u`?performance.now():Date.now())-n),errorMessage:null}),e(window.__EngCalcPdfEngine__);return}let i=document.createElement(`script`);i.src=t,i.async=!0,i.dataset.engCalcPdfEngine=`true`,i.onload=()=>{let t=Math.round((typeof performance<`u`?performance.now():Date.now())-n),i=window.__EngCalcPdfEngine__;if(i)B({status:`ready`,loadTimeMs:t,errorMessage:null}),e(i);else{let e=`PDF-движок загружен, но __EngCalcPdfEngine__ не зарегистрирован`;I=null,B({status:`error`,loadTimeMs:t,errorMessage:e}),r(Error(e))}},i.onerror=()=>{let e=`Не удалось загрузить PDF-движок (${t})`;I=null,L=!1,B({status:`error`,loadTimeMs:null,errorMessage:e}),r(Error(e))},document.head.appendChild(i)}),I}function me(e){L||I||(typeof window<`u`&&window.__EngCalcPdfEngine__?B({status:`ready`,loadTimeMs:0,errorMessage:null}):(L=!0,B({status:`scheduled`,loadTimeMs:null,errorMessage:null}),de(()=>{pe(e).catch(()=>{})})))}var he=`Если файл открылся во встроенном браузере, нажмите ⋯ → «Открыть в Safari», чтобы сохранить PDF.`;function V(e=typeof navigator<`u`?navigator:{}){let t=e.userAgent??``,n=e.platform??``,r=e.maxTouchPoints??0;return/iPad|iPhone|iPod/i.test(t)||n===`MacIntel`&&r>1}function ge(e=typeof navigator<`u`?navigator:{}){if(V(e)){if(typeof e.share==`function`&&typeof e.canShare==`function`&&typeof File<`u`)try{let t=new File([new Uint8Array([37,80,68,70])],`probe.pdf`,{type:`application/pdf`});if(e.canShare({files:[t]}))return`ios-web-share`}catch{}return`ios-blob-tab`}return`anchor-download`}function H(e){let t=URL.createObjectURL(e),n=window.open(t,`_blank`,`noopener`);return window.setTimeout(()=>{URL.revokeObjectURL(t)},6e4),n!==null}async function _e(e){let t=e.mode??ge();if(t===`ios-web-share`&&typeof navigator<`u`&&typeof navigator.share==`function`){let t=new File([e.blob],e.filename,{type:`application/pdf`});try{return await navigator.share({files:[t],title:e.title}),{modeUsed:`ios-web-share`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}}catch(t){let n=t instanceof Error?t.name:``;return n===`AbortError`?{modeUsed:`ios-web-share`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}:n===`NotAllowedError`?{modeUsed:`ios-web-share`,showSafariHint:!0,hintText:he,needsManualAction:!0,reason:`share_not_allowed`}:{modeUsed:`ios-blob-tab`,showSafariHint:!0,hintText:he,needsManualAction:!0,reason:H(e.blob)?`ios_tab_fallback`:`popup_blocked`}}}if(t===`ios-blob-tab`){let t=H(e.blob);return{modeUsed:`ios-blob-tab`,showSafariHint:!0,hintText:he,needsManualAction:!t,reason:t?`ios_tab_fallback`:`popup_blocked`}}let n=URL.createObjectURL(e.blob),r=document.createElement(`a`);return r.href=n,r.download=e.filename,r.style.display=`none`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>{URL.revokeObjectURL(n)},6e4),{modeUsed:`anchor-download`,showSafariHint:!1,hintText:null,needsManualAction:!1,reason:null}}var ve=`production-v2.4`;function U(e){let t=e.replace(`#`,``);if(t.length!==6)return!1;let n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return(.299*n+.587*r+.114*i)/255<.45}function ye(e,t,n=420,r=340){let i=t.materials.find(t=>t.sku.toUpperCase()===e.sku.toUpperCase())??t.materials[0],a=Math.max(50,Math.round(e.width_mm)),o=Math.max(50,Math.round(e.height_mm)),s=n-42-92,c=r-48-52,l=Math.min(s/a,c/o),u=Math.max(24,a*l),d=Math.max(24,o*l),f=42+(s-u)/2,p=48+(c-d)/2,m=U(i.hex),h=m?`#0F172A`:`#1E293B`,g=m?`rgba(255,255,255,0.45)`:`rgba(30,41,59,0.35)`,_=null,v=t.geometry.facade_cutout;if(e.has_cutout&&v){let e=a-v.min_frame_stile_mm*2,t=o-v.min_frame_stile_mm*2;if(a>=v.min_facade_width_for_cutout_mm&&o>=v.min_facade_height_for_cutout_mm&&e>20&&t>20){let n=v.min_frame_stile_mm*l,r=e*l,i=t*l,a=`${e}×${t}`,o=r-8,s=i-8,c=e=>a.length*e*.64,u=10.5,d=!1,m=!1;for(let e of[10.5,9.5,8.5])if(c(e)<=o&&e<=s){u=e,d=!1,m=!0;break}if(!m&&i>r){for(let e of[10.5,9.5,8.5])if(c(e)<=s&&e<=o){u=e,d=!0,m=!0;break}}_={x:f+n,y:p+n,w:r,h:i,rx:Math.max(1.5,v.corner_radius_mm*l),label:a,labelFontSize:u,labelRotated:d,showLabel:m}}}let y=[],b=t.geometry.hinge_cups,x=b?.cup_diameter_mm??35;if(e.has_hinges&&b){let n=e.hinge_count_override&&e.hinge_count_override>0?Math.trunc(e.hinge_count_override):P(o,t.geometry),r=Math.min(u*.25,Math.max(7,b.edge_inset_mm*l)),i=Math.min(7.5,Math.max(3.5,x/2*l)),a=Math.min(2,Math.max(.6,i*.3));if(_){let e=_.x-f;r=e/2;let t=Math.max(1.8,e*.42);i=Math.min(i,Math.min(t,Math.max(2.5,e*.34))),a=Math.min(2,Math.max(.4,i*.3),Math.max(0,r-i-.5))}else r=Math.max(r,i+1.5);let s=i+2,c=Math.min(d*.22,Math.max(10,b.top_bottom_offset_mm*l)),m=Math.max(s,Math.min(d/2-1,c));if(n===1)y.push({cx:f+r,cy:p+d/2,r:i,crossPad:a});else if(n>=2){let e=p+m,t=p+d-m;for(let o=0;o<n;o++){let s=e+(t-e)*o/(n-1);y.push({cx:f+r,cy:s,r:i,crossPad:a})}}}let S=(e.extra_option_ids??[]).some(e=>e.includes(`patina`)||e.includes(`milling`)),C=a*o/1e6,w=Math.max(24,p-16),T=Math.min(n-36,Math.max(36,f+u/2)),E=Math.min(n-64,f+u+18);return{viewWidth:n,viewHeight:r,facadeRect:{x:f,y:p,w:u,h:d},fillHex:i.hex,strokeHex:h,innerStrokeHex:g,hasMillingFrame:S,cutoutRect:_,hinges:y,hingeDiameterMm:x,widthMm:a,heightMm:o,sku:i.sku,thicknessMm:i.thickness_mm??19,areaM2Text:`${C.toFixed(3)} м²`,topDimY:w,topLabelX:T,rightDimX:E,isOversize:t.rules.oversize_surcharge_pct>0&&o>t.rules.oversize_height_mm,accentColor:t.meta.branding.accent_color||`#1E40AF`}}function be(e,t,n,r=8,i=3.2){let a=n*Math.PI/180,o=Math.cos(a),s=Math.sin(a),c=e-o*r,l=t-s*r,u=c-s*i,d=l+o*i,f=c+s*i,p=l-o*i;return`${e.toFixed(1)},${t.toFixed(1)} ${u.toFixed(1)},${d.toFixed(1)} ${f.toFixed(1)},${p.toFixed(1)}`}function xe(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function Se(e){let{facadeRect:t,viewWidth:n,viewHeight:r}=e,i=`#334155`,a=e.isOversize?`#B45309`:xe(e.accentColor||`#1E40AF`),o=[];if(o.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${r}" width="100%" role="img" aria-label="2D чертеж фасада ${e.widthMm} на ${e.heightMm} мм" data-facade-svg="true">`),o.push(`<rect x="1" y="1" width="${n-2}" height="${r-2}" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1" />`),o.push(`<rect x="${(t.x+3).toFixed(1)}" y="${(t.y+4).toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="2" fill="rgba(15,23,42,0.08)" />`),o.push(`<rect x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="1.5" fill="${xe(e.fillHex)}" stroke="${e.strokeHex}" stroke-width="1.8" data-part="facade-panel" />`),e.hasMillingFrame&&t.w>24&&t.h>24){let n=Math.min(10,t.w*.12,t.h*.12);o.push(`<rect x="${(t.x+n).toFixed(1)}" y="${(t.y+n).toFixed(1)}" width="${(t.w-n*2).toFixed(1)}" height="${(t.h-n*2).toFixed(1)}" rx="1" fill="none" stroke="${e.innerStrokeHex}" stroke-width="1.2" stroke-dasharray="4 3" data-part="milling-frame" />`)}if(e.cutoutRect){let t=e.cutoutRect;if(o.push(`<rect x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" width="${t.w.toFixed(1)}" height="${t.h.toFixed(1)}" rx="${t.rx.toFixed(1)}" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.4" data-part="showcase-cutout" />`),t.w>14&&t.h>14&&(o.push(`<line x1="${(t.x+t.w*.2).toFixed(1)}" y1="${(t.y+t.h*.78).toFixed(1)}" x2="${(t.x+t.w*.78).toFixed(1)}" y2="${(t.y+t.h*.2).toFixed(1)}" stroke="#38BDF8" stroke-width="1" opacity="0.65" />`),o.push(`<line x1="${(t.x+t.w*.35).toFixed(1)}" y1="${(t.y+t.h*.85).toFixed(1)}" x2="${(t.x+t.w*.85).toFixed(1)}" y2="${(t.y+t.h*.35).toFixed(1)}" stroke="#38BDF8" stroke-width="0.9" opacity="0.5" />`)),t.showLabel){let e=t.x+t.w/2,n=t.y+t.h/2,r=t.labelRotated?` transform="rotate(-90 ${e.toFixed(1)} ${n.toFixed(1)})"`:``;o.push(`<text x="${e.toFixed(1)}" y="${n.toFixed(1)}"${r} text-anchor="middle" dominant-baseline="central" font-family="EngCalcInter, sans-serif" font-size="${t.labelFontSize}" font-weight="700" fill="#0369A1" data-part="cutout-label">${xe(t.label)}</text>`)}}for(let t of e.hinges){let e=t.r+t.crossPad;o.push(`<g data-part="hinge-cup"><circle cx="${t.cx.toFixed(1)}" cy="${t.cy.toFixed(1)}" r="${t.r.toFixed(1)}" fill="#FFFFFF" fill-opacity="0.9" stroke="${a}" stroke-width="1.2" /><line x1="${(t.cx-e).toFixed(1)}" y1="${t.cy.toFixed(1)}" x2="${(t.cx+e).toFixed(1)}" y2="${t.cy.toFixed(1)}" stroke="${a}" stroke-width="0.75" /><line x1="${t.cx.toFixed(1)}" y1="${(t.cy-e).toFixed(1)}" x2="${t.cx.toFixed(1)}" y2="${(t.cy+e).toFixed(1)}" stroke="${a}" stroke-width="0.75" /></g>`)}let s=e.topDimY,c=Math.min(8,t.w*.35);o.push(`<line x1="${t.x.toFixed(1)}" y1="${(t.y-3).toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${(s-4).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" />`,`<line x1="${(t.x+t.w).toFixed(1)}" y1="${(t.y-3).toFixed(1)}" x2="${(t.x+t.w).toFixed(1)}" y2="${(s-4).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" />`,`<line x1="${t.x.toFixed(1)}" y1="${s.toFixed(1)}" x2="${(t.x+t.w).toFixed(1)}" y2="${s.toFixed(1)}" stroke="${i}" stroke-width="1.1" />`,`<polygon points="${be(t.x,s,180,c)}" fill="${i}" />`,`<polygon points="${be(t.x+t.w,s,0,c)}" fill="${i}" />`,`<text x="${e.topLabelX.toFixed(1)}" y="${(s-6).toFixed(1)}" text-anchor="middle" font-family="EngCalcInter, sans-serif" font-size="12" font-weight="700" fill="#0F172A" data-dim="width">${e.widthMm} мм</text>`);let l=e.rightDimX,u=Math.min(8,t.h*.35);o.push(`<line x1="${(t.x+t.w+3).toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${(l+4).toFixed(1)}" y2="${t.y.toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" />`,`<line x1="${(t.x+t.w+3).toFixed(1)}" y1="${(t.y+t.h).toFixed(1)}" x2="${(l+4).toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" />`,`<line x1="${l.toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${l.toFixed(1)}" y2="${(t.y+t.h).toFixed(1)}" stroke="${a}" stroke-width="1.1" />`,`<polygon points="${be(l,t.y,-90,u)}" fill="${a}" />`,`<polygon points="${be(l,t.y+t.h,90,u)}" fill="${a}" />`,`<text x="${(l+7).toFixed(1)}" y="${(t.y+t.h/2+4).toFixed(1)}" text-anchor="start" font-family="EngCalcInter, sans-serif" font-size="12" font-weight="700" fill="${a}" data-dim="height">${e.heightMm} мм</text>`);let d=e.hinges.length>0?` · Петли: ${e.hinges.length}×∅${e.hingeDiameterMm}`:``,f=`${e.sku} · ${e.thicknessMm} мм · ${e.areaM2Text}${d}`;return o.push(`<text x="${(n/2).toFixed(1)}" y="${(r-14).toFixed(1)}" text-anchor="middle" font-family="EngCalcInter, sans-serif" font-size="11" fill="#475569">${xe(f)}</text>`),o.push(`</svg>`),o.join(``)}function W(e,t,n,r,i,a=8,o=3.2){let s=r*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=t-c*a,d=n-l*a;e.save(),e.fillStyle=i,e.beginPath(),e.moveTo(t,n),e.lineTo(u-l*o,d+c*o),e.lineTo(u+l*o,d-c*o),e.closePath(),e.fill(),e.restore()}async function Ce(e){if(typeof document>`u`)throw Error(`Canvas rendering requires a browser DOM`);if(`fonts`in document&&typeof document.fonts.load==`function`)try{await Promise.all([document.fonts.load(`12px EngCalcInter`),document.fonts.load(`700 12px EngCalcInter`)])}catch{}let t=e.viewWidth,n=e.viewHeight,r=document.createElement(`canvas`);r.width=t*2,r.height=n*2;let i=r.getContext(`2d`);if(!i)throw Error(`Could not acquire 2D canvas context`);i.scale(2,2),i.fillStyle=`#F8FAFC`,i.fillRect(0,0,t,n),i.strokeStyle=`#CBD5E1`,i.lineWidth=1,i.strokeRect(.5,.5,t-1,n-1);let a=e.facadeRect,o=`#334155`,s=e.isOversize?`#B45309`:e.accentColor||`#1E40AF`;if(i.fillStyle=`rgba(15,23,42,0.08)`,i.fillRect(a.x+3,a.y+4,a.w,a.h),i.fillStyle=e.fillHex,i.fillRect(a.x,a.y,a.w,a.h),i.strokeStyle=e.strokeHex,i.lineWidth=1.8,i.strokeRect(a.x,a.y,a.w,a.h),e.hasMillingFrame&&a.w>24&&a.h>24){let t=Math.min(10,a.w*.12,a.h*.12);i.save(),i.setLineDash([4,3]),i.strokeStyle=e.innerStrokeHex,i.lineWidth=1.2,i.strokeRect(a.x+t,a.y+t,a.w-t*2,a.h-t*2),i.restore()}if(e.cutoutRect){let t=e.cutoutRect;if(i.fillStyle=`#E0F2FE`,i.fillRect(t.x,t.y,t.w,t.h),i.strokeStyle=`#0284C7`,i.lineWidth=1.4,i.strokeRect(t.x,t.y,t.w,t.h),t.w>14&&t.h>14&&(i.strokeStyle=`rgba(56, 189, 248, 0.65)`,i.lineWidth=1,i.beginPath(),i.moveTo(t.x+t.w*.2,t.y+t.h*.78),i.lineTo(t.x+t.w*.78,t.y+t.h*.2),i.stroke()),t.showLabel){i.save(),i.fillStyle=`#0369A1`,i.font=`700 ${t.labelFontSize}px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`;let e=t.x+t.w/2,n=t.y+t.h/2;t.labelRotated?(i.translate(e,n),i.rotate(-Math.PI/2),i.fillText(t.label,0,0)):i.fillText(t.label,e,n),i.restore()}}for(let t of e.hinges){let e=t.r+t.crossPad;i.fillStyle=`rgba(255,255,255,0.9)`,i.strokeStyle=s,i.lineWidth=1.2,i.beginPath(),i.arc(t.cx,t.cy,t.r,0,Math.PI*2),i.fill(),i.stroke(),i.lineWidth=.75,i.beginPath(),i.moveTo(t.cx-e,t.cy),i.lineTo(t.cx+e,t.cy),i.moveTo(t.cx,t.cy-e),i.lineTo(t.cx,t.cy+e),i.stroke()}let c=e.topDimY,l=Math.min(8,a.w*.35);i.strokeStyle=`#94A3B8`,i.lineWidth=.9,i.beginPath(),i.moveTo(a.x,a.y-3),i.lineTo(a.x,c-4),i.moveTo(a.x+a.w,a.y-3),i.lineTo(a.x+a.w,c-4),i.stroke(),i.strokeStyle=o,i.lineWidth=1.1,i.beginPath(),i.moveTo(a.x,c),i.lineTo(a.x+a.w,c),i.stroke(),W(i,a.x,c,180,o,l),W(i,a.x+a.w,c,0,o,l),i.fillStyle=`#0F172A`,i.font=`700 12px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`bottom`,i.fillText(`${e.widthMm} мм`,e.topLabelX,c-5);let u=e.rightDimX,d=Math.min(8,a.h*.35);i.strokeStyle=`#94A3B8`,i.lineWidth=.9,i.beginPath(),i.moveTo(a.x+a.w+3,a.y),i.lineTo(u+4,a.y),i.moveTo(a.x+a.w+3,a.y+a.h),i.lineTo(u+4,a.y+a.h),i.stroke(),i.strokeStyle=s,i.lineWidth=1.1,i.beginPath(),i.moveTo(u,a.y),i.lineTo(u,a.y+a.h),i.stroke(),W(i,u,a.y,-90,s,d),W(i,u,a.y+a.h,90,s,d),i.fillStyle=s,i.font=`700 12px EngCalcInter, sans-serif`,i.textAlign=`left`,i.textBaseline=`middle`,i.fillText(`${e.heightMm} мм`,u+7,a.y+a.h/2);let f=e.hinges.length>0?` · Петли: ${e.hinges.length}×∅${e.hingeDiameterMm}`:``,p=`${e.sku} · ${e.thicknessMm} мм · ${e.areaM2Text}${f}`;return i.fillStyle=`#475569`,i.font=`400 11px EngCalcInter, sans-serif`,i.textAlign=`center`,i.textBaseline=`alphabetic`,i.fillText(p,t/2,n-14),r.toDataURL(`image/png`)}var G=`production-v2.4`,K,we,q,Te,Ee,De,Oe,ke,Ae,je,Me=Symbol.for(`pv`),Ne={},Pe=[],Fe=/^m(i|n|o|s|text|space)$/,Ie=Array.isArray,Le=Pe.slice,Re=Object.assign;function ze(e){e&&e.parentNode&&e.remove()}function Be(e,t,n){var r,i,a,o={},s=arguments.length;for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return s>2&&(o.children=s>3?Le.call(arguments,2):n),Ve(e,o,r,i,null)}function Ve(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Me,__v:i||++we,__i:-1,__u:0};return!i&&K.vnode&&K.vnode(a),a}function He(e){return e.children}function Ue(e,t){this.props=e,this.context=t,this.__g=0}function We(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&We(e.__,e.__i+1)}function Ge(e){(8&e.__g||(e.__g|=8,q.push(e),Ee++))&&Te==K.debounceRendering||((Te=K.debounceRendering)||queueMicrotask)(Ke)}function Ke(){try{for(var e,t,n,r,i,a,o,s=1;q.length;)if(K.__k&&K.__k(),q.length>s&&q.sort(De),e=q.shift(),s=q.length,e&&8&e.__g&&(i=e.__P)&&(r=(t=e.__v).__e,a=[],o=[],(n=Re({constructor:Me},t)).__v=t.__v+1,K.vnode&&K.vnode(n),et(i,n,t,e.__n,i.namespaceURI,32&t.__u?[r]:null,a,r||We(t),32&t.__u,o),n.__v=t.__v,n.__.__k[n.__i]=n,rt(a,n,o),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(e){return e&&(n.__e=e.__e)})}finally{(Ee=q.length)&&(Te||queueMicrotask)(Ke)}}function qe(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,h,g,_,v=r.__k||Pe;for(Ie(t)||(t=[t]),c=Je(n,t,v,c,g=t.length),d=0;d<g;d++)(p=n.__k[d])!=null&&(f=~p.__i&&v[p.__i]||Ne,p.__i=d,_=et(e,p,f,i,a,o,s,c,l,u),m=p.__e,(f.ref!=p.ref||8&f.__u)&&(f.ref&&at(f.ref,null,p,f),p.ref&&u.push(p.ref,p.__c||m,p)),h||=m,!(4&p.__u)||p.__v&&c&&c==f.__e&&typeof p.type==`function`?typeof p.type==`function`&&_!==void 0?c=_:m&&(c=m.nextSibling):c=Ye(p,c,e,!f.__v),f.__&&(f.__=f.__e=null),p.__u&=-21);return n.__e=h,c}function Je(e,t,n,r,i){var a,o,s,c,l,u,d,f,p,m=n.length,h=m,g=0,_=0,v=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=v[a]=Ve(null,o):Ie(o)?o=v[a]=Ve(He,{children:o}):o.constructor===Me&&o.__b?o=v[a]=Ve(o.type,o.props,o.key,o.ref,o.__v):v[a]=o,c=a+g,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=Xe(o,n,c,h))&&(h--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?g--:l==c+1?g++:l!=c&&(l>c?g--:g++,_=1)):(~l||(i>m?g--:i<m&&g++),typeof o.type!=`function`&&(o.__u|=4))):v[a]=null;if(_){for(u=[],d=[],a=0;a<i;a++)if((o=v[a])&&16&o.__u){for(g=0,f=u.length;g<f;)u[p=g+f>>1]<o.__i?g=p+1:f=p;u[g]=o.__i,d[a]=g+1}for(g=u.length;a--;)d[a]&&(d[a]==g?g--:v[a].__u|=4)}if(h)for(a=0;a<m;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=We(s)),ot(s,s));return r}function Ye(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=Ye(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=We(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function Xe(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function Ze(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function Qe(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||Ze(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||Ze(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=je[t]||(je[t]=$e(t)),(e.__a||={})[t]=Ae,a=t!=(t=t.replace(ke,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function $e(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[Oe]==null)t[Oe]=Ae++;else if(t[Oe]<this.__a[e])return;return n(K.event?K.event(t):t)}}}function et(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O=t.type;if(t.constructor!==Me)return null;128&n.__u&&(c=32&n.__u,u=n.__c.__z)&&(t.__u|=c,d=a=[],u.nodeType==8?s=tt(u,a):a.push(u),s=a[0]||s),(u=K.__b)&&u(t);e:if(typeof O==`function`){f=o.length;try{if(_=t.props,v=(u=O.prototype)&&u.render,y=(u=O.contextType)&&r[u.__c],b=u?y?y.props.value:u.__:r,(p=n.__c)?(t.__c=p,2&p.__g&&(p.__g|=1)):(v?t.__c=p=new O(_,b):(t.__c=p=new Ue(_,b),p.constructor=O,p.render=st),y&&y.sub(p),p.state||(p.state={}),p.__n=r,p.__g|=8,p.__h=[],p.__k=[]),v&&(p.__s||(p.__s=p.state),O.getDerivedStateFromProps&&(p.__s==p.state&&(p.__s=Re({},p.__s)),Re(p.__s,O.getDerivedStateFromProps(_,p.__s)))),m=p.props,h=p.state,p.__v=t,n.__c){if(_!==m&&v&&!O.getDerivedStateFromProps&&p.componentWillReceiveProps&&p.componentWillReceiveProps(_,b),t.__v==n.__v&&!(8&p.__g)||!(4&p.__g)&&p.shouldComponentUpdate&&!1===p.shouldComponentUpdate(_,p.__s,b)){t.__v!=n.__v&&(p.props=_,p.state=p.__s,p.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),Pe.push.apply(p.__h,p.__k),p.__k=[],p.__h.length&&o.push(p),s=We(n);break e}p.componentWillUpdate&&p.componentWillUpdate(_,p.__s,b),v&&p.componentDidUpdate&&p.__h.push(function(){p.componentDidUpdate(m,h,g)})}else v&&!O.getDerivedStateFromProps&&p.componentWillMount&&p.componentWillMount(),v&&p.componentDidMount&&p.__h.push(p.componentDidMount);p.context=b,p.props=_,p.__P=e,p.__g&=-5,x=K.__r,S=v?1:25;do p.__g&=-9,x&&x(t),u=p.render(p.props,p.state=p.__s,p.context);while(8&p.__g&&--S);v&&(Pe.push.apply(p.__h,p.__k),p.__k=[]),p.state=p.__s,p.getChildContext&&(r=Re({},r,p.getChildContext())),v&&n.__c&&p.getSnapshotBeforeUpdate&&(g=p.getSnapshotBeforeUpdate(m,h)),C=u&&u.type===He&&u.key==null?u.props.children:u,_.__P&&(u=s,i=(e=_.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&ot(e,e)}),n.__k=null),s=n.__k&&We(n,0)),s=qe(e,C,t,n,r,i,a,o,s,c,l),_.__P&&(t.__e=null,s=u),t.__u&=-161,d&&d.some(ze),p.__h.length&&o.push(p),1&p.__g&&(p.__g&=-4)}catch(e){if(o.length=f,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(E=a.indexOf(s||void 0))||(E=a.length);(D=a[E-1])&&D.nodeType==8;)E--;for(;E<a.length;E++)if(D=a[E]){if(a[E]=null,w){if(D==T)break}else{if(D.nodeType!=8)break;D.data.startsWith(`$s`)&&(T=tt(w=D))}}}if(!w){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;w=s}(u=tt(w=t.__c.__z||(t.__c.__z=w)))?(t.__e=w,s=u):t.__e=s,s&&=s.nextSibling}else a&&a.some(ze)}else t.__e=n.__e;t.__k||=n.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||nt(t),(u=n.__c)&&u.__v!=t&&((t.__c=u).__v=t),K.__e(e,t,n)}}else s=t.__e=it(n.__e,t,n,r,i,a,o,c,l,e);return(u=K.diffed)&&u(t),s}function tt(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function nt(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(nt))}function rt(e,t,n){for(var r=0;r<n.length;)at(n[r++],n[r++],n[r++]);K.__c&&K.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){K.__e(e,t.__v)}})}function it(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v=n.props||Ne,y=t.props,b=t.type;if(b==`svg`?i=`http://www.w3.org/2000/svg`:b==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(u=0;u<a.length;u++)if((m=a[u])&&(b?m.localName==b:m.nodeType==3)){e=m,a[u]=null;break}}if(!e){if(_=l.ownerDocument||document,!b)return _.createTextNode(y);e=_.createElementNS(i,b,y.is?y:l),s&&=(K.__m&&K.__m(t,a),!1),a=null}if(b){if(l=b==`template`&&e.content||e,a=b==`textarea`&&y.defaultValue!=null?null:a&&Le.call(l.childNodes),!s&&a)for(v={},u=0;u<e.attributes.length;u++)v[(m=e.attributes[u]).name]=m.value;for(u in v)m=v[u],u==`dangerouslySetInnerHTML`?f=m:u==`children`||u in y||u==`value`&&`defaultValue`in y||u==`checked`&&`defaultChecked`in y||Qe(e,u,null,m,i);for(u in y)m=y[u],u==`children`?p=m:u==`dangerouslySetInnerHTML`?d=m:u==`value`?h=m:u==`checked`?g=m:s&&typeof m!=`function`||v[u]===m||Qe(e,u,m,v[u],i);d?(s||f&&(d.__html==f.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[]):(f&&(e.textContent=``),(b==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&Fe.test(b))&&(i=`http://www.w3.org/1999/xhtml`),qe(l,p,t,n,r,i,a,o,a?a[0]:n.__k&&We(n,0),s,c),a&&a.some(ze)),s&&b!=`textarea`||(u=`value`,b==`progress`&&h==null?e.removeAttribute(u):h==null||h===e[u]&&(b!=`progress`||h)||Qe(e,u,h,v[u],i),u=`checked`,g!=null&&g!=e[u]&&Qe(e,u,g,v[u],i))}else v===y||s&&e.data==y||(e.data=y);return e}function at(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){K.__e(e,n)}}function ot(e,t,n){var r,i,a,o;if(K.unmount&&K.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||at(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){K.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&ot(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=tt(r,a=[]))&&(r==e.__e&&a.some(ze),ze(i),ze(r)),ze(e.__e)),e.__e=e.__c=e.__=null}function st(e,t,n){return this.constructor(e,n)}function ct(e,t){var n,r,i,a;K.__&&K.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=Ve(He,{children:[e]}),i=[],a=[],et(t,t.__k,r||Ne,Ne,t.namespaceURI,r?null:t.firstChild?Le.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),rt(i,t.__k,a),t.__k.props.children=null}K={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&(t=i.__v)&&!(1&i.__g)){i.__g|=4;try{if((o=(a=i.constructor)&&a.getDerivedStateFromError)&&i.setState(a.getDerivedStateFromError(e)),i.componentDidCatch&&(i.componentDidCatch(e,r||{}),o=1),o&&8&i.__g)return void(i.__g|=2)}catch(t){e=t}}throw Ee=0,e}},we=0,Ue.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=Re({},this.state)),typeof e==`function`&&(e=e(Re({},n),this.props)),e&&(Re(n,e),this.__v&&(t&&this.__k.push(t),Ge(this)))},Ue.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),Ge(this))},Ue.prototype.render=He,q=[],Ee=0,De=function(e,t){return e.__v.__b-t.__v.__b},Oe=Symbol(),ke=/(PointerCapture)$|Capture$/i,Ae=0,je={};function lt(e){return`eng_calc_last_good:${e}`}function ut(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:t.toLocaleDateString(`ru-RU`,{day:`2-digit`,month:`2-digit`,year:`numeric`})}function dt(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}function ft(e){try{let t=window.localStorage.getItem(e);if(!t)return null;let n=JSON.parse(t),r=C(n.manifest),i=S(n.catalog);return!r.ok||!i.ok?null:{manifest:r.value,catalog:i.value,savedAt:n.savedAt}}catch{return null}}async function pt(e,t){let n=lt(t||e);try{let t=await fetch(e,{cache:`no-cache`});if(!t.ok)throw Error(`HTTP ${t.status} при загрузке manifest.json`);let r=C(await t.json());if(!r.ok)throw Error(`Некорректный manifest.json: ${r.errors[0]}`);let i=r.value,a=new URL(i.catalog_url,new URL(e,window.location.href)).toString(),o=await fetch(a);if(!o.ok)throw Error(`HTTP ${o.status} при загрузке ${i.catalog_url}`);let s=S(await o.json());if(!s.ok)throw Error(`Некорректный catalog_core.json: ${s.errors[0]}`);let c=s.value;return dt(n,{manifest:i,catalog:c,savedAt:new Date().toISOString()}),{catalog:c,manifest:i,isFallback:!1,fallbackReason:null,priceDateFormatted:ut(c.meta.updated_at)}}catch(e){let t=ft(n),r=e instanceof Error?e.message:String(e);if(t)return{catalog:t.catalog,manifest:t.manifest,isFallback:!0,fallbackReason:r,priceDateFormatted:ut(t.catalog.meta.updated_at)};throw e}}var mt,J,ht,gt=Object.is,_t=0,vt=[],yt=[],Y=K,bt=Y.__r,xt=Y.diffed,St=Y.__c,Ct=Y.unmount;function wt(e){var t=mt++;Y.__h&&Y.__h(J,t,_t||e),_t=0;var n=J.__H||(J.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function X(e){return _t=1,Tt(Ft,e)}function Tt(e,t,n){var r,i=wt(2);return i.t=e,i.__c||(i.__=[n?n(t):Ft(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);gt(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=J,J.__f||(J.__f=!0,J.shouldComponentUpdate=(r=J.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,gt(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}function Z(e,t){var n=wt(3);!Y.__s&&Pt(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,J.__H.__h.push(n))}function Et(e){return _t=5,Q(function(){return{current:e}},[])}function Q(e,t){var n=wt(7);return Pt(n.__H,t)&&(n.__=e(),n.__H=t),n.__}function Dt(e){for(var t,n=[],r=function(){try{Mt(t)}catch(r){e?Y.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=yt.shift();)r();yt=n}function Ot(){var e;do for(Dt(1);e=vt.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(Mt),t.__h.some(Nt),t.__h=[]}catch(n){t.__h=[],Y.__e(n,e.__v)}}while(yt.length)}Y.__k=Dt,Y.__r=function(e){bt&&bt(e);var t=e.__c,n=t.__H;n&&(J==t?t.__h=[]:(n.__h.some(Mt),n.__h.some(Nt)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),J=t,mt=0},Y.diffed=function(e){xt&&xt(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&jt(vt.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),J=null},Y.__c=function(e,t){t.some(function(e){try{e.__h.some(Mt),e.__h=e.__h.filter(function(e){return!e.__||Nt(e)})}catch(t){e.__h=[function(){throw t}]}}),St&&St(e,t)},Y.unmount=function(e){Ct&&Ct(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,jt(yt.push(r))}else Mt(r)}catch(e){t=e}}),r.__H=void 0,t&&Y.__e(t,r.__v))};var kt=typeof requestAnimationFrame==`function`;function At(e){var t=function(){clearTimeout(n),kt&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=kt&&requestAnimationFrame(t)}function jt(e){e!=1&&ht==Y.requestAnimationFrame||((ht=Y.requestAnimationFrame)||At)(Ot)}function Mt(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function Nt(e){e.__c=e.__()}function Pt(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!gt(t,e[n])})}function Ft(e,t){return typeof t==`function`?t(e):t}var It=Symbol.for(`pv`),Lt=0;Array.isArray;function $(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:It,__v:--Lt,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),K.vnode&&K.vnode(l),l}function Rt(e){let{catalog:t,assetsBaseUrl:n}=e,r=Q(()=>e.dealerId?t.dealers.find(t=>t.id===e.dealerId)??null:null,[t,e.dealerId]),i=r?.id??null,a=Q(()=>Object.keys(t.meta.exchange_rates),[t]),o=Q(()=>Array.from(new Set(t.materials.map(e=>e.category))),[t]),s=Q(()=>{let e=new Set;return t.geometry.hinge_cups&&e.add(t.geometry.hinge_cups.option_id),t.geometry.facade_cutout&&e.add(t.geometry.facade_cutout.option_id),t.options.filter(t=>!e.has(t.id))},[t]),c=Q(()=>{if(e.initialSku){let n=e.initialSku.trim().toUpperCase(),r=t.materials.find(e=>e.sku.toUpperCase()===n);if(r)return r}return t.materials[0]??null},[t,e.initialSku]),[l,u]=X(e.initialCurrency&&a.includes(e.initialCurrency)?e.initialCurrency:r&&a.includes(r.currency)?r.currency:t.meta.currency_base),[d,f]=X(c?.category??o[0]??``),[p,m]=X(c?.sku??``),[h,g]=X(396),[_,v]=X(716),[y,b]=X(1),[x,S]=X(!1),[C,w]=X(!0),[T,E]=X([]),[D,O]=X([]),[k,j]=X(0),[M,N]=X({status:`idle`,loadTimeMs:null,errorMessage:null}),[P,ee]=X(!1),[te,ne]=X(null),[re,ie]=X(null),[F,ce]=X(null),[le,ue]=X(null),[de,I]=X(null),L=Q(()=>ge(),[]),R=Et(null),z=Et(null);Z(()=>fe(N),[]),Z(()=>{e.initialCurrency&&a.includes(e.initialCurrency)?u(e.initialCurrency):r&&a.includes(r.currency)&&u(r.currency)},[e.initialCurrency,r,a]),Z(()=>{if(e.initialSku){let n=e.initialSku.trim().toUpperCase(),r=t.materials.find(e=>e.sku.toUpperCase()===n);r&&(f(r.category),m(r.sku))}},[e.initialSku,t]);let B=Q(()=>t.materials.filter(e=>e.category===d),[t,d]),V=Q(()=>({sku:p,width_mm:h,height_mm:_,quantity:y,has_cutout:x,has_hinges:C,extra_option_ids:T,dealer_id:i,currency:l}),[p,h,_,y,x,C,T,i,l]),H=Q(()=>oe(V,t),[V,t]),ve=Q(()=>D.length>0?D.map(e=>e.input):[V],[D,V]),U=Q(()=>se(ve,t,{dealerId:i,currency:l}),[ve,t,i,l]),be=Q(()=>ye(V,t),[V,t]),xe=Q(()=>Se(be),[be]),W=Q(()=>JSON.stringify({currency:l,dealerId:i,items:ve}),[l,i,ve]);Z(()=>{z.current&&=(URL.revokeObjectURL(z.current),null),ce(null)},[W]),Z(()=>()=>{z.current&&=(URL.revokeObjectURL(z.current),null)},[]);let G=()=>{j(e=>{let t=e+1;return t>=2&&me(n),t})};Z(()=>{E(e=>{let n=e.filter(e=>{let n=t.options.find(t=>t.id===e);return!(n?.min_height_mm!=null&&_<n.min_height_mm)});return n.length===e.length?e:n})},[_,t.options]),Z(()=>{let n=D.length>0?`cart`:`draft`,a=U.items.map((e,t)=>{let n=e.optionsBreakdown.length>0?` | Опции: ${e.optionsBreakdown.map(e=>e.unit===`pcs`?`${e.name} (${e.count})`:e.name).join(`, `)}`:``;return`${t+1}. ${e.materialName} (${e.sku}) ${e.width_mm}×${e.height_mm} мм × ${e.quantity} шт${n} = ${e.lineTotalFormatted}`}),o=r?`Дилер: ${r.name} (${r.id})\n`:``,s={source:`eng-calc-widget`,schema_version:`2.4`,company:t.meta.company,dealer_id:i,currency:l,updated_at:t.meta.updated_at,mode:n,items:U.items.map(e=>({sku:e.sku,name:e.materialName,width_mm:e.width_mm,height_mm:e.height_mm,quantity:e.quantity,has_cutout:e.hasCutout,hinges:e.hingeCount,options:e.optionsBreakdown.map(e=>({id:e.id,name:e.name,unit:e.unit,count:e.count,subtotal_minor:e.subtotalMinor})),area_m2:Number((e.chargeableAreaM2*e.quantity).toFixed(4)),unit_price_minor:e.unitPriceMinor,line_total_minor:e.lineTotalMinor})),total_minor:U.totalMinor,total_formatted:U.totalFormatted,total_area_m2:U.totalChargeableAreaM2,total_weight_kg:U.totalWeightKg,lead_time_days:U.maxLeadTimeDays,summary_text:`${o}${a.join(`
`)}\nИТОГО: ${U.totalFormatted} (${U.totalChargeableAreaM2.toFixed(2)} м², ~${U.totalWeightKg.toFixed(1)} кг)`};e.onSpecChange(s)},[U,D.length,t,l,i,r]),Z(()=>{e.onDiagnosticsChange({pdfEngineStatus:M.status,pdfLoadTimeMs:M.loadTimeMs,lastPdfGenerateMs:le,lastPdfSizeBytes:de,deliveryMode:L,interactionCount:k,isFallback:e.isFallback,priceDate:e.priceDateFormatted})},[M,le,de,L,k,e.isFallback,e.priceDateFormatted]);let K=async()=>{let e=typeof performance<`u`?performance.now():Date.now(),i=await pe(n),a=await Ce(ye(ve[0]??V,t)),o=new Date().toISOString(),s=`KP-${o.slice(2,10).replace(/-/g,``)}-${String(U.items.length).padStart(2,`0`)}`,c=await i.generateQuotePdfBlob({company:t.meta.company,branding:t.meta.branding,currency:l,spec:U,drawingPngDataUrl:a,drawingCaption:U.items.length>1?`Эскиз позиции №1 из спецификации`:null,generatedAtIso:o,quoteNumber:s,catalogUpdatedAt:t.meta.updated_at,dealer:r?{id:r.id,name:r.name,price_mode:r.price_mode,contact:r.contact}:null}),u=Math.round((typeof performance<`u`?performance.now():Date.now())-e);return ue(u),I(c.size),c};Z(()=>{e.registerPdfGenerator(K)}),Z(()=>{if(L===`anchor-download`||M.status!==`ready`)return;let e=window.setTimeout(()=>{K().then(e=>{R.current={signature:W,blob:e,filename:`kp-fasad.pdf`}}).catch(()=>{R.current=null})},600);return()=>window.clearTimeout(e)},[W,L,M.status]);let we=e=>{f(e);let n=t.materials.find(t=>t.category===e);n&&m(n.sku),G()},q=()=>{H.hasBlockingError||(me(n),O(e=>[...e,{id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,input:{...V}}]))},Te=e=>{e.width_mm!==void 0&&g(e.width_mm),e.height_mm!==void 0&&v(e.height_mm),e.has_cutout!==void 0&&S(e.has_cutout),G()},Ee=(e,t)=>{z.current&&URL.revokeObjectURL(z.current);let n=URL.createObjectURL(e);z.current=n,ce({blob:e,url:n,filename:t})},De=()=>{if(!F)return;let e=`КП — ${t.meta.company}`;if(typeof navigator<`u`&&typeof navigator.share==`function`&&typeof File<`u`){let t=new File([F.blob],F.filename,{type:`application/pdf`});navigator.share({files:[t],title:e}).catch(()=>{ne(he)});return}let n=document.createElement(`a`);n.href=F.url,n.download=F.filename,n.style.display=`none`,document.body.appendChild(n),n.click(),n.remove()},Oe=async()=>{ie(null),ne(null);let e=R.current;if(L!==`anchor-download`&&e&&e.signature===W){let n=await _e({blob:e.blob,filename:e.filename,title:`КП — ${t.meta.company}`,mode:L});n.needsManualAction&&Ee(e.blob,e.filename),n.showSafariHint&&ne(n.hintText)}else{ee(!0);try{let e=await K(),n=await _e({blob:e,filename:`kp-fasad.pdf`,title:`КП — ${t.meta.company}`,mode:L});n.needsManualAction&&Ee(e,`kp-fasad.pdf`),n.showSafariHint&&ne(n.hintText)}catch(e){ie(e instanceof Error?e.message:`Ошибка генерации PDF`)}finally{ee(!1)}}},ke=e=>{if(e.unit===`pct_material`)return`+${e.price}%`;let n=ae(e.price,t,i,l),r=e.unit===`m2`?`/м²`:e.unit===`lm_perimeter`||e.unit===`lm_width`?`/пог.м`:e.unit===`item`?`/изд.`:`/шт`;return`${A(n,l)}${r}`},Ae=e=>{e.min_height_mm!=null&&_<e.min_height_mm||(E(n=>{if(n.includes(e.id))return n.filter(t=>t!==e.id);let r=e.exclusive_group?.trim()||null;return[...r?n.filter(e=>(t.options.find(t=>t.id===e)?.exclusive_group?.trim()||null)!==r):n,e.id]}),G())},je=t.geometry.hinge_cups?t.options.find(e=>e.id===t.geometry.hinge_cups.option_id):void 0,Me=t.geometry.facade_cutout?t.options.find(e=>e.id===t.geometry.facade_cutout.option_id):void 0;return $(`div`,{class:`ec-root`,style:{"--eng-calc-accent":t.meta.branding.accent_color,"--eng-calc-accent-text":t.meta.branding.accent_text_color,"--eng-calc-surface":t.meta.branding.surface_color},children:[$(`header`,{class:`ec-header`,children:[$(`div`,{class:`ec-title-wrap`,children:[$(`h2`,{class:`ec-company`,children:t.meta.company}),$(`p`,{class:`ec-subtitle`,children:[`Онлайн-калькулятор мебельных фасадов МДФ · Прайс от `,e.priceDateFormatted,r?` · Дилер: ${r.name}`:``]})]}),$(`div`,{class:`ec-header-controls`,children:[$(`label`,{class:`ec-label`,for:`ec-currency`,children:`Валюта:`}),$(`select`,{id:`ec-currency`,class:`ec-select-sm`,value:l,onChange:e=>{u(e.currentTarget.value),G()},children:a.map(e=>$(`option`,{value:e,children:e},e))})]})]}),e.isFallback&&$(`div`,{class:`ec-banner ec-banner-warn`,role:`status`,"data-fallback-banner":`true`,children:$(`span`,{children:[`Офлайн-режим: сервер прайса временно недоступен, загружена сохраненная копия прайса от`,` `,$(`strong`,{children:e.priceDateFormatted}),`.`]})}),$(`div`,{class:`ec-grid`,children:[$(`section`,{class:`ec-preview-col`,"aria-label":`2D-чертеж изделия`,children:[$(`div`,{class:`ec-svg-box`,dangerouslySetInnerHTML:{__html:xe}}),$(`div`,{class:`ec-chips`,children:[$(`span`,{class:`ec-chip`,children:[$(`span`,{class:`ec-swatch`,style:{backgroundColor:H.hex}}),H.sku]}),$(`span`,{class:`ec-chip`,"data-chip":`area`,children:[`Площадь: `,H.chargeableAreaM2.toFixed(3),` м²`,H.quantity>1?` (×${H.quantity} = ${(H.chargeableAreaM2*H.quantity).toFixed(3)})`:``]}),$(`span`,{class:`ec-chip`,"data-chip":`weight`,children:[`Вес: ~`,H.unitWeightKg.toFixed(2),` кг`,H.quantity>1?` (×${H.quantity} = ${H.totalWeightKg.toFixed(2)})`:``]}),$(`span`,{class:`ec-chip`,children:[`Срок: `,H.leadTimeDays,` раб. дн.`]})]})]}),$(`section`,{class:`ec-controls-col`,"aria-label":`Параметры фасада`,children:[$(`div`,{class:`ec-row-2 ec-row-selects`,children:[$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-category`,children:`Категория`}),$(`select`,{id:`ec-category`,class:`ec-select`,value:d,onChange:e=>we(e.currentTarget.value),children:o.map(e=>$(`option`,{value:e,children:e},e))})]}),$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-material`,children:`Модель / Декор`}),$(`select`,{id:`ec-material`,class:`ec-select`,value:p,onChange:e=>{m(e.currentTarget.value),G()},children:B.map(e=>{let n=ae(e.price_m2,t,i,l);return $(`option`,{value:e.sku,children:[e.name,` (`,A(n,l),`/м²)`]},e.sku)})})]})]}),$(`div`,{class:`ec-row-2`,children:[$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-width`,children:[`Ширина, мм (`,t.rules.width_mm.min,`–`,t.rules.width_mm.max,`)`]}),$(`input`,{id:`ec-width`,class:`ec-input`,type:`number`,inputMode:`numeric`,min:t.rules.width_mm.min,max:t.rules.width_mm.max,step:t.rules.width_mm.step,value:h,onInput:e=>{let t=e.currentTarget.value.trim();if(!t)return;let n=Number(t);Number.isNaN(n)||(g(n),G())},onChange:e=>{let t=e.currentTarget.value.trim();if(!t)return;let n=Number(t);Number.isNaN(n)||(g(n),G())}}),$(`input`,{"aria-label":`Ползунок ширины`,class:`ec-range`,type:`range`,min:t.rules.width_mm.min,max:t.rules.width_mm.max,value:Math.min(t.rules.width_mm.max,Math.max(t.rules.width_mm.min,h)),onInput:e=>{g(Number(e.currentTarget.value)),G()}})]}),$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-height`,children:[`Высота, мм (`,t.rules.height_mm.min,`–`,t.rules.height_mm.max,`)`]}),$(`input`,{id:`ec-height`,class:`ec-input`,type:`number`,inputMode:`numeric`,min:t.rules.height_mm.min,max:t.rules.height_mm.max,step:t.rules.height_mm.step,value:_,onInput:e=>{let t=e.currentTarget.value.trim();if(!t)return;let n=Number(t);Number.isNaN(n)||(v(n),G())},onChange:e=>{let t=e.currentTarget.value.trim();if(!t)return;let n=Number(t);Number.isNaN(n)||(v(n),G())}}),$(`input`,{"aria-label":`Ползунок высоты`,class:`ec-range`,type:`range`,min:t.rules.height_mm.min,max:t.rules.height_mm.max,value:Math.min(t.rules.height_mm.max,Math.max(t.rules.height_mm.min,_)),onInput:e=>{v(Number(e.currentTarget.value)),G()}})]})]}),$(`div`,{class:`ec-field`,children:[$(`label`,{class:`ec-label`,for:`ec-qty`,children:`Количество, шт.`}),$(`input`,{id:`ec-qty`,class:`ec-input`,type:`number`,inputMode:`numeric`,min:1,max:500,value:y,onInput:e=>{let t=Math.max(1,Number.parseInt(e.currentTarget.value,10)||1);b(t),G()}})]}),$(`fieldset`,{class:`ec-fieldset`,children:[$(`legend`,{class:`ec-legend`,children:`Дополнительные работы и присадка`}),je&&$(`label`,{class:`ec-check-row`,for:`ec-opt-hinges`,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-hinges`,class:`ec-checkbox`,type:`checkbox`,checked:C,onChange:e=>{w(e.currentTarget.checked),G()}}),$(`span`,{children:[je.name,` (`,H.hingeCount||`авто`,` шт.)`]})]}),$(`span`,{class:`ec-opt-price`,children:ke(je)})]}),Me&&$(`label`,{class:`ec-check-row`,for:`ec-opt-cutout`,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-cutout`,class:`ec-checkbox`,type:`checkbox`,checked:x,onChange:e=>{S(e.currentTarget.checked),G()}}),$(`span`,{children:Me.name})]}),$(`span`,{class:`ec-opt-price`,children:ke(Me)})]}),s.map(e=>{let t=e.min_height_mm??null,n=t!==null&&_<t,r=!n&&T.includes(e.id);return $(`label`,{class:`ec-check-row${n?` ec-check-row-disabled`:``}`,for:`ec-opt-${e.id}`,"data-option-disabled":n?`true`:void 0,title:n?`Доступно при высоте от ${t} мм`:void 0,children:[$(`span`,{class:`ec-check-left`,children:[$(`input`,{id:`ec-opt-${e.id}`,class:`ec-checkbox`,type:`checkbox`,checked:r,disabled:n,onChange:()=>Ae(e)}),$(`span`,{children:[e.name,t!==null&&!e.name.toLowerCase().includes(`от ${t}`)&&$(`span`,{class:`ec-opt-hint`,children:[` (от `,t,` мм)`]})]})]}),$(`span`,{class:`ec-opt-price`,children:ke(e)})]},e.id)})]}),H.warnings.length>0&&$(`div`,{"aria-live":`polite`,"data-warnings-box":`true`,children:H.warnings.map(e=>$(`div`,{class:`ec-banner ${e.severity===`error`?`ec-banner-error`:`ec-banner-warn`}`,"data-warning-code":e.code,children:[$(`span`,{children:e.message}),e.autoFix&&$(`button`,{type:`button`,class:`ec-btn ec-btn-secondary ec-btn-sm`,"data-autofix-btn":e.code,onClick:()=>Te(e.autoFix),children:`Исправить`})]},e.code))}),$(`div`,{class:`ec-price-card`,"aria-live":`polite`,children:[$(`div`,{class:`ec-price-row`,children:[$(`span`,{class:`ec-price-sub`,children:[`За 1 шт.: `,H.unitPriceFormatted]}),$(`span`,{class:`ec-price-main`,"data-active-total":`true`,children:H.lineTotalFormatted})]}),$(`div`,{class:`ec-actions`,children:[$(`button`,{type:`button`,class:`ec-btn ec-btn-primary`,disabled:H.hasBlockingError,"data-add-cart-btn":`true`,onClick:q,children:`Добавить в спецификацию`}),$(`button`,{type:`button`,class:`ec-btn ec-btn-secondary`,disabled:P||U.hasBlockingErrors,"data-download-pdf-btn":`true`,onClick:Oe,children:P?`Генерация PDF…`:`Скачать PDF-КП`})]}),F&&$(`div`,{class:`ec-pdf-ready`,role:`region`,"aria-label":`PDF-КП готов`,"data-pdf-ready-panel":`true`,children:[$(`div`,{class:`ec-pdf-ready-title`,children:`PDF-КП готов`}),$(`div`,{class:`ec-pdf-ready-actions`,children:[$(`button`,{type:`button`,class:`ec-btn ec-btn-primary ec-btn-sm`,"data-pdf-share-btn":`true`,onClick:De,children:`Поделиться / Сохранить PDF`}),$(`a`,{class:`ec-btn ec-btn-secondary ec-btn-sm ec-link-btn`,href:F.url,target:`_blank`,rel:`noopener`,"data-pdf-open-link":`true`,children:`Открыть PDF в новой вкладке`})]}),$(`p`,{class:`ec-pdf-ready-hint`,children:`Если файл открылся во встроенном браузере, нажмите ⋯ → «Открыть в Safari», чтобы сохранить PDF.`})]}),te&&!F&&$(`div`,{class:`ec-banner ec-banner-info`,role:`status`,"data-safari-hint":`true`,children:te}),re&&$(`div`,{class:`ec-banner ec-banner-error`,role:`alert`,children:re})]})]})]}),$(`section`,{class:`ec-cart-section`,"aria-label":`Спецификация заказа`,children:[$(`div`,{class:`ec-cart-head`,children:[$(`h3`,{class:`ec-cart-title`,children:[`Спецификация (`,D.length>0?`${D.length} поз.`:`текущий расчет`,`)`]}),D.length>0&&$(`button`,{type:`button`,class:`ec-btn ec-btn-danger ec-btn-sm`,onClick:()=>O([]),children:`Очистить`})]}),$(`div`,{class:`ec-table-wrap`,tabIndex:0,role:`region`,"aria-label":`Таблица позиций спецификации`,children:$(`table`,{class:`ec-table`,children:[$(`thead`,{children:$(`tr`,{children:[$(`th`,{children:`Материал`}),$(`th`,{children:`Размер, мм`}),$(`th`,{children:`Опции`}),$(`th`,{children:`Кол-во`}),$(`th`,{children:`Сумма`}),D.length>0&&$(`th`,{children:`Действие`})]})}),$(`tbody`,{children:U.items.map((e,t)=>$(`tr`,{children:[$(`td`,{"data-label":`Материал`,children:$(`span`,{children:[$(`strong`,{children:e.materialName}),` (`,e.sku,`)`]})}),$(`td`,{"data-label":`Размер`,children:[e.width_mm,`×`,e.height_mm,` мм`]}),$(`td`,{"data-label":`Опции`,children:e.optionsBreakdown.length>0?e.optionsBreakdown.map(e=>e.unit===`pcs`?`${e.name} (${e.count})`:e.name).join(`, `):`—`}),$(`td`,{"data-label":`Кол-во`,children:[e.quantity,` шт.`]}),$(`td`,{"data-label":`Сумма`,children:$(`strong`,{children:e.lineTotalFormatted})}),D.length>0&&$(`td`,{"data-label":`Действие`,children:$(`button`,{type:`button`,class:`ec-btn ec-btn-danger ec-btn-sm`,onClick:()=>O(e=>e.filter((e,n)=>n!==t)),children:`Удалить`})})]},D[t]?.id??`draft-${t}`))})]})}),U.orderWarnings.length>0&&$(`div`,{"aria-live":`polite`,"data-order-warnings-box":`true`,style:`margin-top:10px`,children:U.orderWarnings.map(e=>$(`div`,{class:`ec-banner ec-banner-warn`,style:`border-radius:10px;border:1px solid #fde68a;margin-bottom:6px`,"data-order-warning-code":e.code,children:$(`span`,{children:e.message})},e.code))}),$(`div`,{class:`ec-totals-bar`,children:[$(`div`,{children:[$(`span`,{children:[`Площадь: `,$(`strong`,{children:[U.totalChargeableAreaM2.toFixed(3),` м²`]})]}),` `,`·`,` `,$(`span`,{children:[`Вес: `,$(`strong`,{children:[`~`,U.totalWeightKg.toFixed(2),` кг`]})]}),` `,`·`,` `,$(`span`,{children:[`Срок: `,$(`strong`,{children:[`от `,U.maxLeadTimeDays,` раб. дн.`]})]}),U.volumeDiscountMinor>0&&$(`span`,{children:[` `,`· Скидка `,U.volumeDiscountPct,`%:`,` `,$(`strong`,{children:[`−`,A(U.volumeDiscountMinor,l)]})]}),U.smallOrderSurchargeMinor>0&&$(`span`,{children:[` `,`· Малый заказ:`,` `,$(`strong`,{children:[`+`,A(U.smallOrderSurchargeMinor,l)]})]}),U.minOrderApplied&&U.minOrderDeltaMinor>0&&$(`span`,{children:[` `,`· Доплата до мин. заказа:`,` `,$(`strong`,{children:[`+`,A(U.minOrderDeltaMinor,l)]})]})]}),$(`div`,{class:`ec-price-main`,"data-spec-total":`true`,children:U.totalFormatted})]}),$(`p`,{class:`ec-disclaimer`,children:t.meta.branding.disclaimer})]})]})}var zt=`
:host {
  all: initial;
  display: block;
  container-type: inline-size;
  font-family: 'EngCalcInter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 16px;
  font-size-adjust: from-font;
  line-height: 1.45;
  color: #0f172a;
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

button, input, select {
  font: inherit;
  font-size: max(1rem, 1em);
  color: inherit;
  margin: 0;
}

.ec-root {
  --_accent: var(--eng-calc-accent, #1E40AF);
  --_accent-text: var(--eng-calc-accent-text, #FFFFFF);
  --_surface: var(--eng-calc-surface, #F8FAFC);
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
  width: 100%;
  max-width: 100%;
}

.ec-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  background: var(--_surface);
  border-bottom: 1px solid #e2e8f0;
}

.ec-title-wrap {
  min-width: 0;
}

.ec-company {
  font-size: 1.125rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.ec-subtitle {
  font-size: 0.85rem;
  color: #475569;
  margin: 2px 0 0;
}

.ec-header-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ec-select-sm {
  min-height: 40px;
  padding: 6px 10px;
  border: 1px solid #94a3b8;
  border-radius: 8px;
  background: #ffffff;
  font-size: 0.9rem;
  cursor: pointer;
}

.ec-banner {
  padding: 10px 16px;
  font-size: 0.875rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ec-banner-warn {
  background: #fffbeb;
  color: #92400e;
  border-bottom: 1px solid #fde68a;
}

.ec-banner-error {
  background: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
  border-radius: 10px;
  margin-top: 10px;
}

.ec-banner-info {
  background: #eff6ff;
  color: #1e3a8a;
  border: 1px solid #bfdbfe;
  border-radius: 10px;
  margin-top: 10px;
}

.ec-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  padding: 18px 20px;
}

@container (min-width: 760px) {
  .ec-grid {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    align-items: start;
  }
}

.ec-preview-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.ec-svg-box {
  width: 100%;
  background: #f8fafc;
  border-radius: 10px;
  overflow: hidden;
}

.ec-svg-box svg {
  display: block;
  width: 100%;
  height: auto;
}

.ec-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ec-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #334155;
  font-size: 0.8125rem;
  font-weight: 600;
}

.ec-swatch {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  border: 1px solid rgba(15, 23, 42, 0.25);
  flex-shrink: 0;
}

.ec-controls-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.ec-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ec-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1e293b;
}

.ec-input, .ec-select {
  width: 100%;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid #94a3b8;
  border-radius: 8px;
  background: #ffffff;
  color: #0f172a;
}

.ec-input:focus-visible, .ec-select:focus-visible, .ec-btn:focus-visible, .ec-checkbox:focus-visible {
  outline: 3px solid var(--_accent);
  outline-offset: 2px;
}

.ec-row-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@container (max-width: 520px) {
  .ec-row-selects {
    grid-template-columns: 1fr;
  }
}

@container (max-width: 440px) {
  .ec-header {
    padding: 14px;
  }
  .ec-grid {
    padding: 14px;
    gap: 14px;
  }
  .ec-cart-section {
    padding: 14px;
  }
}

.ec-range {
  width: 100%;
  accent-color: var(--_accent);
  margin-top: 4px;
  min-height: 28px;
}

.ec-fieldset {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 12px;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ec-legend {
  font-size: 0.85rem;
  font-weight: 700;
  color: #334155;
  padding: 0 6px;
}

.ec-check-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 36px;
  cursor: pointer;
}

.ec-check-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ec-checkbox {
  width: 18px;
  height: 18px;
  accent-color: var(--_accent);
  cursor: pointer;
  flex-shrink: 0;
}

.ec-opt-price {
  font-size: 0.8125rem;
  color: #475569;
  white-space: nowrap;
}

.ec-check-row-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.ec-check-row-disabled .ec-checkbox {
  cursor: not-allowed;
}

.ec-opt-hint {
  font-size: 0.8em;
  color: #64748b;
  font-weight: 500;
}

.ec-price-card {
  background: var(--_surface);
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ec-price-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.ec-price-main {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--_accent);
}

.ec-price-sub {
  font-size: 0.85rem;
  color: #475569;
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
  min-height: 46px;
  padding: 10px 16px;
  border-radius: 9px;
  border: 1px solid transparent;
  font-weight: 700;
  cursor: pointer;
  flex: 1 1 180px;
  transition: opacity 0.15s ease;
}

.ec-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.ec-btn-primary {
  background: var(--_accent);
  color: var(--_accent-text);
}

.ec-btn-secondary {
  background: #ffffff;
  color: var(--_accent);
  border-color: var(--_accent);
}

.ec-btn-sm {
  min-height: 36px;
  padding: 6px 12px;
  font-size: 0.85rem;
  flex: 0 0 auto;
}

.ec-btn-danger {
  background: #fff1f2;
  color: #be123c;
  border-color: #fecdd3;
}

.ec-link-btn {
  text-decoration: none;
}

.ec-pdf-ready {
  background: #f0fdf4;
  border: 1px solid #86efac;
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ec-pdf-ready-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: #166534;
}

.ec-pdf-ready-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ec-pdf-ready-hint {
  margin: 0;
  font-size: 0.8rem;
  color: #1e3a8a;
}

.ec-cart-section {
  border-top: 1px solid #e2e8f0;
  padding: 16px 20px 20px;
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
  font-size: 1rem;
  font-weight: 700;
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
  font-size: 0.875rem;
}

.ec-table th {
  text-align: left;
  padding: 8px 10px;
  background: #f1f5f9;
  color: #334155;
  font-weight: 700;
  white-space: nowrap;
  border-bottom: 1px solid #cbd5e1;
}

.ec-table td {
  padding: 8px 10px;
  border-bottom: 1px solid #e2e8f0;
  vertical-align: middle;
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
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    padding: 8px 10px;
    margin-bottom: 10px;
    background: #ffffff;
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
    font-weight: 600;
    color: #475569;
    text-align: left;
    flex-shrink: 0;
  }
}

.ec-totals-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
  padding: 12px 14px;
  background: var(--_surface);
  border-radius: 10px;
  border: 1px solid #e2e8f0;
}

.ec-disclaimer {
  margin: 12px 0 0;
  font-size: 0.78rem;
  color: #64748b;
}

@media (pointer: coarse) {
  .ec-input, .ec-select, .ec-btn {
    min-height: 48px;
  }
}
`,Bt=`eng-calc-inter-font-face`,Vt=null;function Ht(){if(typeof CSSStyleSheet>`u`)return null;if(!Vt)try{let e=new CSSStyleSheet;e.replaceSync(zt),Vt=e}catch{return null}return Vt}function Ut(e){if(typeof document>`u`||!document.head||document.getElementById(Bt))return;let t=ue(e),n=document.createElement(`style`);n.id=Bt,n.textContent=`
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
`.trim(),document.head.appendChild(n)}function Wt(e,t){if(typeof document>`u`||!e.trim())return;let n=JSON.stringify(t),r=e.replace(/"/g,`\\"`);document.querySelectorAll(`input[name="${r}"], textarea[name="${r}"]`).forEach(e=>{e.value!==n&&(e.value=n,e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0})))})}var Gt=typeof HTMLElement<`u`?HTMLElement:class{},Kt=class extends Gt{static observedAttributes=[`manifest-url`,`assets-base-url`,`target-form-field`,`dealer-id`,`currency`,`initial-sku`];#e;#t=null;#n=null;#r=null;#i=null;#a=!1;constructor(){super();let e=this.attachShadow({mode:`open`}),t=Ht();if(t&&`adoptedStyleSheets`in e)e.adoptedStyleSheets=[t];else{let t=document.createElement(`style`);t.textContent=zt,e.appendChild(t)}this.#e=document.createElement(`div`),e.appendChild(this.#e)}get manifestUrl(){return this.getAttribute(`manifest-url`)||`./manifest.json`}get assetsBaseUrl(){return ue(this.getAttribute(`assets-base-url`))}get targetFormField(){return this.getAttribute(`target-form-field`)||`calc_spec`}get dealerId(){return this.getAttribute(`dealer-id`)||null}get currency(){return this.getAttribute(`currency`)||null}get initialSku(){return this.getAttribute(`initial-sku`)||null}connectedCallback(){Ut(this.assetsBaseUrl),this.#a||(this.#a=!0,this.reloadCatalog())}disconnectedCallback(){ct(null,this.#e)}attributeChangedCallback(e,t,n){t!==n&&this.#a&&(e===`assets-base-url`&&Ut(this.assetsBaseUrl),e===`manifest-url`?this.reloadCatalog():this.#t&&this.#s())}async reloadCatalog(e,t){let n=e||this.manifestUrl;this.#o(`Загрузка прайс-листа и инженерных правил…`);try{this.#t=await pt(n,t||this.manifestUrl),this.#s()}catch(e){let t=e instanceof Error?e.message:String(e);this.#o(`Не удалось загрузить каталог: ${t}`,!0)}}async generateQuotePdfBlob(){if(!this.#i)throw Error(`Калькулятор еще не инициализирован`);return this.#i()}getLastSpec(){return this.#n}getDiagnostics(){return this.#r}#o(e,t=!1){ct(Be(`div`,{class:`ec-root`,style:`padding:20px`},Be(`div`,{class:t?`ec-banner ec-banner-error`:`ec-banner ec-banner-info`,role:t?`alert`:`status`},e)),this.#e)}#s(){if(!this.#t)return;let e=this.#t;ct(Be(Rt,{catalog:e.catalog,isFallback:e.isFallback,fallbackReason:e.fallbackReason,priceDateFormatted:e.priceDateFormatted,assetsBaseUrl:this.assetsBaseUrl,dealerId:this.dealerId,initialCurrency:this.currency,initialSku:this.initialSku,onSpecChange:e=>{this.#n=e,Wt(this.targetFormField,e),this.dispatchEvent(new CustomEvent(`eng-calc:spec-change`,{bubbles:!0,composed:!0,detail:e}))},onDiagnosticsChange:e=>{this.#r=e,this.dispatchEvent(new CustomEvent(`eng-calc:diagnostics`,{bubbles:!0,composed:!0,detail:e}))},registerPdfGenerator:e=>{this.#i=e}}),this.#e)}};function qt(e=`eng-calc-widget`){typeof customElements<`u`&&!customElements.get(e)&&customElements.define(e,Kt)}qt();var Jt={packageName:`@eng-pipeline/calc-widget`,schemaVersion:`2.4`,engineStage:ce,svgStage:G,pdfStage:ve};return e.ENGINE_STAGE=ce,e.EngCalcWidgetElement=Kt,e.IOS_SAFARI_HINT_TEXT=he,e.PDF_STAGE=ve,e.SCHEMA_VERSION=t,e.SVG_STAGE=G,e.WIDGET_BOOTSTRAP_INFO=Jt,e.addRationals=D,e.arrowTrianglePoints=be,e.buildFacadeDrawingModel=ye,e.calculateDisplayUnitPriceMinor=ae,e.calculateItem=oe,e.calculateSpecification=se,e.decimalToRational=T,e.decimalToScaledBigInt=E,e.deliverPdfBlob=_e,e.detectPdfDeliveryMode=ge,e.formatMinorCurrency=A,e.getDefaultAssetsBaseUrl=function(){return le},e.getPdfLoaderTelemetry=function(){return R},e.isIosDevice=V,e.loadPdfEngine=pe,e.mulRationals=O,e.normalizeBaseUrl=ue,e.parseReferenceCsv=function(e){let t=e.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(`#`));if(t.length<2)return[];let n=t[0].includes(`;`)?`;`:`,`,r=t[0].split(n).map(e=>e.trim().toLowerCase()),i=e=>r.indexOf(e),a=[];for(let e=1;e<t.length;e++){let r=t[e].split(n).map(e=>e.trim()),o=e=>{let t=i(e);return t>=0&&t<r.length?r[t]:``},s=o(`extra_option_ids`),c=s?s.split(`|`).map(e=>e.trim()).filter(Boolean):[],l=o(`dealer_id`)||null,u=o(`currency`)||null,d=o(`expected_hinges`);a.push({id:o(`id`)||`ROW-${e}`,description:o(`description`)||`Case ${e}`,input:{sku:o(`sku`),width_mm:Number.parseInt(o(`width_mm`),10),height_mm:Number.parseInt(o(`height_mm`),10),quantity:Number.parseInt(o(`quantity`)||`1`,10),has_cutout:o(`has_cutout`).toLowerCase()===`true`||o(`has_cutout`)===`1`,has_hinges:o(`has_hinges`).toLowerCase()===`true`||o(`has_hinges`)===`1`,extra_option_ids:c,dealer_id:l,currency:u},expected_unit_minor:Number.parseInt(o(`expected_unit_minor`),10),expected_line_total_minor:Number.parseInt(o(`expected_line_total_minor`),10),expected_hinges:d?Number.parseInt(d,10):void 0})}return a},e.prefetchPdfEngine=me,e.registerEngCalcWidget=qt,e.renderFacadeDrawingToPngDataUrl=Ce,e.renderFacadeSvgMarkup=Se,e.resolveHingeCount=P,e.roundRationalToMinor=k,e.runReferenceCases=function(e,t){let n=[];for(let r of t){let t=oe(r.input,e),i=t.unitPriceMinor!==r.expected_unit_minor,a=t.lineTotalMinor!==r.expected_line_total_minor,o=r.expected_hinges!==void 0&&t.hingeCount!==r.expected_hinges;(i||a||o)&&n.push({id:r.id,description:r.description,expectedUnitMinor:r.expected_unit_minor,actualUnitMinor:t.unitPriceMinor,expectedLineTotalMinor:r.expected_line_total_minor,actualLineTotalMinor:t.lineTotalMinor})}return n},e.scheduleIdle=de,e.subscribePdfLoaderTelemetry=fe,e.validateItemConstraints=ee,e})({});