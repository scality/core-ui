"use strict";(globalThis.webpackChunk_scality_core_ui||=[]).push([[37848,71595],{"./stories/guideline/selection-controls-overview.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__);var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),react__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/index.js"),_src_lib_components_checkbox_Checkbox_component__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./src/lib/components/checkbox/Checkbox.component.tsx"),_src_lib_components_toggle_Toggle_component__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/components/toggle/Toggle.component.tsx"),_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/components/radio/RadioGroup.component.tsx"),_src_lib_components_selectv2_Selectv2_component__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/components/selectv2/Selectv2.component.tsx");const Overview={render:()=>{const[checked,setChecked]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(!0),[toggle,setToggle]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(!1),[radio,setRadio]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("governance"),[select,setSelect]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(void 0),labelStyle={fontSize:"0.75rem",opacity:.5,marginBottom:"0.75rem"};return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div",{style:{display:"flex",gap:"3rem",alignItems:"flex-start",paddingTop:"1.5rem",minHeight:"220px"},children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div",{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div",{style:labelStyle,children:"Checkbox"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span",{children:"Enable versioning"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_checkbox_Checkbox_component__WEBPACK_IMPORTED_MODULE_2__.S,{checked,onChange:e=>setChecked(e.target.checked)})]})]}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div",{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div",{style:labelStyle,children:"Toggle"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_toggle_Toggle_component__WEBPACK_IMPORTED_MODULE_3__.l,{name:"overview-toggle",toggle,label:"List versions",onChange:()=>setToggle(!toggle)})]}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div",{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div",{style:labelStyle,children:"Radio"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_4__.z,{name:"overview-radio","aria-label":"Radio",value:radio,onChange:setRadio,options:[{value:"governance",label:"Governance"},{value:"compliance",label:"Compliance"}]})]}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div",{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div",{style:labelStyle,children:"Select"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_src_lib_components_selectv2_Selectv2_component__WEBPACK_IMPORTED_MODULE_5__.l6,{id:"overview-select",placeholder:"Select an option",value:select,onChange:v=>setSelect(v),children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_selectv2_Selectv2_component__WEBPACK_IMPORTED_MODULE_5__.l6.Option,{value:"a",children:"Option A"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_selectv2_Selectv2_component__WEBPACK_IMPORTED_MODULE_5__.l6.Option,{value:"b",children:"Option B"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_selectv2_Selectv2_component__WEBPACK_IMPORTED_MODULE_5__.l6.Option,{value:"c",children:"Option C"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_selectv2_Selectv2_component__WEBPACK_IMPORTED_MODULE_5__.l6.Option,{value:"d",children:"Option D"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_selectv2_Selectv2_component__WEBPACK_IMPORTED_MODULE_5__.l6.Option,{value:"e",children:"Option E"})]})]})]})}};Overview.parameters={...Overview.parameters,docs:{...Overview.parameters?.docs,source:{originalSource:"{\n  render: () => {\n    const [checked, setChecked] = useState(true);\n    const [toggle, setToggle] = useState(false);\n    const [radio, setRadio] = useState('governance');\n    const [select, setSelect] = useState<string | undefined>(undefined);\n    const labelStyle: React.CSSProperties = {\n      fontSize: '0.75rem',\n      opacity: 0.5,\n      marginBottom: '0.75rem'\n    };\n    return <div style={{\n      display: 'flex',\n      gap: '3rem',\n      alignItems: 'flex-start',\n      paddingTop: '1.5rem',\n      minHeight: '220px'\n    }}>\n        <div>\n          <div style={labelStyle}>Checkbox</div>\n          <div style={{\n          display: 'flex',\n          alignItems: 'center',\n          gap: '0.5rem'\n        }}>\n            <span>Enable versioning</span>\n            <Checkbox checked={checked} onChange={e => setChecked(e.target.checked)} />\n          </div>\n        </div>\n        <div>\n          <div style={labelStyle}>Toggle</div>\n          <Toggle name=\"overview-toggle\" toggle={toggle} label=\"List versions\" onChange={() => setToggle(!toggle)} />\n        </div>\n        <div>\n          <div style={labelStyle}>Radio</div>\n          <RadioGroup name=\"overview-radio\" aria-label=\"Radio\" value={radio} onChange={setRadio} options={[{\n          value: 'governance',\n          label: 'Governance'\n        }, {\n          value: 'compliance',\n          label: 'Compliance'\n        }]} />\n        </div>\n        <div>\n          <div style={labelStyle}>Select</div>\n          <Select id=\"overview-select\" placeholder=\"Select an option\" value={select} onChange={v => setSelect(v as string)}>\n            <Select.Option value=\"a\">Option A</Select.Option>\n            <Select.Option value=\"b\">Option B</Select.Option>\n            <Select.Option value=\"c\">Option C</Select.Option>\n            <Select.Option value=\"d\">Option D</Select.Option>\n            <Select.Option value=\"e\">Option E</Select.Option>\n          </Select>\n        </div>\n      </div>;\n  }\n}",...Overview.parameters?.docs?.source}}},__webpack_require__.d(__webpack_exports__,["Overview",0,Overview,"__namedExportsOrder",0,["Overview"],"default",0,{title:"Guidelines/SelectionControlsOverview",tags:["!dev","!autodocs"]}])},"./src/lib/components/checkbox/Checkbox.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),react__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/index.js"),styled_components__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_spacing__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/spacing.tsx"),_iconhelper_IconHelper__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/components/iconhelper/IconHelper.tsx"),_text_Text_component__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/components/text/Text.component.tsx"),_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__("./src/lib/components/buttonv2/Buttonv2.component.tsx");const CheckboxInput=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.input`
  transform: scale(1.5);
`,CheckboxRow=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  display: flex;
  gap: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r8};
  font-size: 1rem;
  line-height: ${1.2};
  /* A wrapped label hangs under its own first line; centring would put the box
     in the gutter between two lines. */
  align-items: flex-start;
`,BoxSlot=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  display: flex;
  align-items: center;
  flex: none;
  ${({$hasLabel})=>$hasLabel&&styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
      height: ${1.2}em;
    `}
`,LabelBlock=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  display: block;
  min-width: 0;
`,LabelText=(0,styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay)(_text_Text_component__WEBPACK_IMPORTED_MODULE_5__.EY)`
  overflow-wrap: break-word;
  ${({$reserveHelpIcon})=>$reserveHelpIcon&&_iconhelper_IconHelper__WEBPACK_IMPORTED_MODULE_4__.FM}
`,Checkbox=(0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({disabled,checked,label,labelHelpTooltip,value,onChange,...rest},ref)=>{const hasLabel=!!label,hasHelpIcon=hasLabel&&!!labelHelpTooltip,labelTextId=(0,react__WEBPACK_IMPORTED_MODULE_1__.useId)(),callerNamesIt=void 0!==rest["aria-label"]||void 0!==rest["aria-labelledby"];return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(StyledCheckbox,{$disabled:disabled,className:"sc-checkbox",children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(CheckboxRow,{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(BoxSlot,{$hasLabel:hasLabel,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(CheckboxInput,{type:"checkbox",checked,disabled,value,onChange,ref,"aria-labelledby":hasHelpIcon&&!callerNamesIt?labelTextId:void 0,...rest})}),hasLabel&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(LabelBlock,{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(LabelText,{id:labelTextId,compact:!0,$reserveHelpIcon:hasHelpIcon,children:(0,_iconhelper_IconHelper__WEBPACK_IMPORTED_MODULE_4__.AC)(label)}),hasHelpIcon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_iconhelper_IconHelper__WEBPACK_IMPORTED_MODULE_4__.$m,{tooltipMessage:labelHelpTooltip})]})]})})}),StyledCheckbox=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.label`
  ${props=>props.$disabled?"opacity: 0.5;":""}
  /* Basic styling */

  [type='checkbox'] {
    width: 0.75rem;
    height: 0.75rem;
    color: ${props=>props.theme.textPrimary};
    vertical-align: middle;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background: none;
    border: 0;
    outline: 0;
    flex-grow: 0;
    border-radius: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r2};
    background-color: ${props=>props.theme.backgroundLevel1};
    transition: background 300ms;
    cursor: pointer;
  }

  /* Pseudo element for check styling */

  [type='checkbox']::before {
    content: '';
    color: transparent;
    display: block;
    width: inherit;
    height: inherit;
    border-radius: inherit;
    border: 0;
    background-color: transparent;
    background-size: contain;
    box-shadow: inset 0 0 0 ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r1}
      ${props=>props.theme.textSecondary};
  }

  /* Checked */

  [type='checkbox']:checked {
    background-color: ${props=>props.theme.selectedActive};
  }

  [type='checkbox']:checked::before {
    box-shadow: none;
    background-image: ${props=>`url('data:image/svg+xml,%3Csvg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg"%3E %3Cpath d="M3 6.68646L5.0671 9L9 3" stroke="${props.theme.textPrimary.replace("#","%23")}" stroke-width="1.5"/%3E %3C/svg%3E')`};
    background-repeat: no-repeat;
    background-position: center;
  }

  /* Indeterminate */

  [type='checkbox']:indeterminate::before {
    box-shadow: inset 0 0 0 ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r1}
      ${props=>props.theme.selectedActive};
    background-color: ${props=>props.theme.highlight};
    background-image: ${props=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E %3Cline x1='6' y1='12' x2='20' y2='12' style='stroke:${props.theme.textPrimary.replace("#","%23")};stroke-width:4'/%3E %3C/svg%3E")`};
  }

  /* Hover & focus */
  [type='checkbox']:hover {
    ${props=>!props.$disabled&&`background-color: ${props.theme.highlight};`}
  }

  [type='checkbox']:hover::before {
    ${props=>!props.$disabled&&`box-shadow: inset 0 0 0 ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r1} ${props.theme.selectedActive};`}
  }

  [type='checkbox']:focus-visible:enabled {
    ${_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_6__.kD}
  }

  /* Disabled */

  [type='checkbox']:checked:disabled {
    cursor: not-allowed;
    background-color: ${props=>props.theme.selectedActive};
  }

  [type='checkbox']:not(:checked):disabled {
    cursor: not-allowed;
    background-color: ${props=>props.theme.textSecondary};
  }
`;try{Checkbox.displayName="Checkbox",Checkbox.__docgenInfo={description:"A box the user ticks for a choice that stands on its own, rather than one that\nrules the others out — RadioGroup is what offers a single choice among several.",displayName:"Checkbox",props:{label:{defaultValue:null,description:"Label displayed next to the checkbox.\nUse only for standalone checkboxes (not inside a FormGroup).\nWhen inside a FormGroup, set the label on FormGroup's `label` prop instead.",name:"label",required:!1,type:{name:"string"}},labelHelpTooltip:{defaultValue:null,description:"Help text for a `?` icon at the end of the label, mirroring `FormGroup`'s prop\nof the same name. Ignored without a `label`.",name:"labelHelpTooltip",required:!1,type:{name:"ReactNode"}},value:{defaultValue:null,description:"",name:"value",required:!1,type:{name:"string | (string & readonly string[])"}},checked:{defaultValue:null,description:"",name:"checked",required:!1,type:{name:"boolean"}},disabled:{defaultValue:null,description:"",name:"disabled",required:!1,type:{name:"boolean"}},onChange:{defaultValue:null,description:"",name:"onChange",required:!1,type:{name:"(((e: ChangeEvent<HTMLInputElement>) => void) & ChangeEventHandler<HTMLInputElement>)"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/checkbox/Checkbox.component.tsx#Checkbox"]={docgenInfo:Checkbox.__docgenInfo,name:"Checkbox",path:"src/lib/components/checkbox/Checkbox.component.tsx#Checkbox"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["S",0,Checkbox])},"./src/lib/components/constrainedtext/Constrainedtext.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{u:()=>ConstrainedText});var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),react__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/index.js"),styled_components__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_tooltip_Tooltip_component__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/components/tooltip/Tooltip.component.tsx"),_text_Text_component__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/components/text/Text.component.tsx");const ConstrainedTextContainer=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.div`
  overflow: hidden;
  text-overflow: ellipsis;
  /* inherit when no align is given: this is a rule on the element, so a
     hard-coded value silently outranks whatever alignment the container set --
     a table cell declaring textAlign: center kept left-aligned text with
     nothing to explain why. */
  text-align: ${props=>props.$align??"inherit"};

  ${props=>props.$lineClamp>1?`\n  display: -webkit-box;\n  -webkit-line-clamp: ${props.$lineClamp};\n  -webkit-box-orient: vertical;\n  overflow-wrap: break-word;\n  word-break: normal;\n  line-height: 1.2;\n  `:"overflow-wrap: break-word;\n      white-space: nowrap;\n      word-break: normal;\n      "};
`,BlockTooltip=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.div`
  width: stretch;
  & > .sc-tooltip {
    display: block;
  }
`;function ConstrainedText({text,tooltipStyle,tooltipPlacement,lineClamp=1,align,centered=!1,...textProps}){const[displayToolTip,setDisplayToolTip]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(!1),constrainedTextRef=(0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(element=>{element&&text&&setDisplayToolTip(function isEllipsisActive(element){return element&&(element.offsetWidth<element.scrollWidth||element.offsetHeight<element.scrollHeight)}(element))},[text]),constrainedText=(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_text_Text_component__WEBPACK_IMPORTED_MODULE_4__.EY,{...textProps,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ConstrainedTextContainer,{ref:constrainedTextRef,className:"sc-constrainedtext",$lineClamp:lineClamp,$align:align??(centered?"center":void 0),children:text})});return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(BlockTooltip,{children:displayToolTip?(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tooltip_Tooltip_component__WEBPACK_IMPORTED_MODULE_3__.m_,{overlay:text,overlayStyle:tooltipStyle,placement:tooltipPlacement,children:constrainedText}):constrainedText})}try{ConstrainedText.displayName="ConstrainedText",ConstrainedText.__docgenInfo={description:"Text for a value whose length is the caller's and not yours — a table cell, a\nname in a list. It clamps to `lineClamp` lines and shows the whole value in a\ntooltip when it finds the text truncated.",displayName:"ConstrainedText",props:{text:{defaultValue:null,description:"",name:"text",required:!0,type:{name:"string | number | Element | Element[]"}},tooltipStyle:{defaultValue:null,description:"",name:"tooltipStyle",required:!1,type:{name:"CSSProperties"}},tooltipPlacement:{defaultValue:null,description:"",name:"tooltipPlacement",required:!1,type:{name:"enum",value:[{value:'"top"'},{value:'"bottom"'},{value:'"left"'},{value:'"top-start"'},{value:'"top-end"'},{value:'"right"'},{value:'"right-start"'},{value:'"right-end"'},{value:'"bottom-end"'},{value:'"bottom-start"'},{value:'"left-start"'},{value:'"left-end"'}]}},lineClamp:{defaultValue:{value:"1"},description:"",name:"lineClamp",required:!1,type:{name:"number"}},align:{defaultValue:null,description:"",name:"align",required:!1,type:{name:"enum",value:[{value:'"start"'},{value:'"end"'},{value:'"center"'}]}},centered:{defaultValue:{value:"false"},description:'@deprecated use `align="center"` instead.',name:"centered",required:!1,type:{name:"boolean"}},color:{defaultValue:null,description:"",name:"color",required:!1,type:{name:"enum",value:[{value:'"backgroundLevel1"'},{value:'"backgroundLevel2"'},{value:'"backgroundLevel3"'},{value:'"backgroundLevel4"'},{value:'"statusHealthy"'},{value:'"statusHealthyRGB"'},{value:'"statusWarning"'},{value:'"statusWarningRGB"'},{value:'"statusCritical"'},{value:'"statusCriticalRGB"'},{value:'"selectedActive"'},{value:'"highlight"'},{value:'"border"'},{value:'"buttonPrimary"'},{value:'"buttonSecondary"'},{value:'"buttonDelete"'},{value:'"infoPrimary"'},{value:'"infoSecondary"'},{value:'"navbarBackground"'},{value:'"textPrimary"'},{value:'"textSecondary"'},{value:'"textTertiary"'},{value:'"textReverse"'},{value:'"textLink"'}]}},variant:{defaultValue:null,description:"",name:"variant",required:!1,type:{name:"enum",value:[{value:'"ChartTitle"'},{value:'"Basic"'},{value:'"Smaller"'},{value:'"Larger"'},{value:'"Large"'},{value:'"Small"'}]}},isEmphazed:{defaultValue:null,description:"",name:"isEmphazed",required:!1,type:{name:"boolean"}},isGentleEmphazed:{defaultValue:null,description:"",name:"isGentleEmphazed",required:!1,type:{name:"boolean"}},compact:{defaultValue:null,description:"",name:"compact",required:!1,type:{name:"boolean"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/constrainedtext/Constrainedtext.component.tsx#ConstrainedText"]={docgenInfo:ConstrainedText.__docgenInfo,name:"ConstrainedText",path:"src/lib/components/constrainedtext/Constrainedtext.component.tsx#ConstrainedText"})}catch(__react_docgen_typescript_loader_error){}},"./src/lib/components/inputv2/inputv2.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),react__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/index.js"),styled_components__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_spacing__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/spacing.tsx"),_form_Form_component__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/components/form/Form.component.tsx"),_icon_Icon_component__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/components/icon/Icon.component.tsx"),_style_theme__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__("./src/lib/style/theme.ts");const convertSizeToRem=size=>"2/3"===size?"14rem":"1/3"===size?"6rem":"1/2"===size?"10rem":"20.5rem",StyledInput=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.input`
  max-width: ${props=>props.$hasIcon?`calc(100% - 1rem - ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.f8})`:"100%"};

  font-family: ${_style_theme__WEBPACK_IMPORTED_MODULE_6__.mw};
  ${props=>props.disabled&&"\n  cursor: not-allowed;\n  "}
  background: ${props=>props.theme.backgroundLevel1};
  font-size: 1rem;
  color: ${props=>props.theme.textPrimary};
  border: 0;
  flex: 1;
  border-radius: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r4};
  line-height: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r20};
  &:placeholder-shown {
    font-style: italic;
  }
  &::placeholder {
    color: ${props=>props.theme.textSecondary};
    opacity: 0.5;
  }
  &:focus {
    border: 0;
    outline: none;
  }
  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus,
  &:-webkit-autofill:active {
    -webkit-text-fill-color: ${props=>props.theme.textPrimary};
    -webkit-background-clip: text;
    caret-color: ${props=>props.theme.textPrimary};
  }
`,InputContainer=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.div`
  height: 100%;
  display: flex;
  align-items: center;
  gap: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.f8};
  padding: 0 ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r8} 0 ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r8};
  background: ${props=>props.theme.backgroundLevel1};
  border-radius: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r4};
  ${props=>props.$disabled?styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
          opacity: 0.5;
          cursor: not-allowed;
        `:""}
`,InputBorder=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.div`
  box-sizing: border-box;
  width: ${props=>props.$width};
  ${props=>props.$fluid&&styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
      max-width: 100%;
      min-width: 0;
    `}
  height: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r32};
  border: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r1} solid
    ${props=>props.$hasError?props.theme.statusCritical:props.theme.border};
  border-radius: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r4};
  &:hover {
    ${props=>!props.$disabled&&`border: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r1} solid ${props.theme.infoPrimary};`}
  }
  &:focus-within {
    border: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r1} solid ${props=>props.theme.infoPrimary};
  }
`,SelfCenterredIcon=(0,styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay)(_icon_Icon_component__WEBPACK_IMPORTED_MODULE_5__.In)`
  align-self: center;
  color: ${props=>props.theme[props.color]};
`,Input=(0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(({error,disabled,id,leftIcon,leftIconColor="textSecondary",rightIcon,rightIconColor="textSecondary",placeholder,size,noPlaceholderPrefix,fluid,...inputProps},ref)=>{const{isContextAvailable,disabled:disabledFromFieldContext,error:errorFromFieldContext,responsive:responsiveFromFieldContext}=(0,_form_Form_component__WEBPACK_IMPORTED_MODULE_4__.fY)(),isFluid=!(!fluid&&!responsiveFromFieldContext);return placeholder=placeholder?noPlaceholderPrefix?placeholder:`Example: ${placeholder}`:void 0,(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(InputBorder,{$disabled:!(!disabled&&!disabledFromFieldContext),$hasError:!(!error&&!errorFromFieldContext),$width:convertSizeToRem(size),$fluid:isFluid,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(InputContainer,{$isContextAvailable:isContextAvailable,$disabled:!(!disabled&&!disabledFromFieldContext),$hasError:!(!error&&!errorFromFieldContext),children:[leftIcon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(SelfCenterredIcon,{name:leftIcon,color:leftIconColor}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(StyledInput,{ref,disabled:disabled||disabledFromFieldContext,"aria-invalid":!(!error&&!errorFromFieldContext),"aria-describedby":`${_form_Form_component__WEBPACK_IMPORTED_MODULE_4__._1}${id}`,$hasIcon:!(!leftIcon&&!rightIcon),id,...inputProps,placeholder}),rightIcon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(SelfCenterredIcon,{name:rightIcon,color:rightIconColor})]})})});try{convertSizeToRem.displayName="convertSizeToRem",convertSizeToRem.__docgenInfo={description:"",displayName:"convertSizeToRem",props:{}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/inputv2/inputv2.tsx#convertSizeToRem"]={docgenInfo:convertSizeToRem.__docgenInfo,name:"convertSizeToRem",path:"src/lib/components/inputv2/inputv2.tsx#convertSizeToRem"})}catch(__react_docgen_typescript_loader_error){}try{Input.displayName="Input",Input.__docgenInfo={description:"The library's single-line text field, for a value the surrounding form\nsubmits. A field that narrows what is already on screen is a `SearchInput`,\nand one edited in place with no form around it is an `InlineInput`.",displayName:"Input",props:{error:{defaultValue:null,description:"",name:"error",required:!1,type:{name:"string"}},id:{defaultValue:null,description:"",name:"id",required:!1,type:{name:"string"}},leftIcon:{defaultValue:null,description:"",name:"leftIcon",required:!1,type:{name:"string"}},leftIconColor:{defaultValue:{value:"textSecondary"},description:"",name:"leftIconColor",required:!1,type:{name:"enum",value:[{value:'"backgroundLevel1"'},{value:'"backgroundLevel2"'},{value:'"backgroundLevel3"'},{value:'"backgroundLevel4"'},{value:'"statusHealthy"'},{value:'"statusHealthyRGB"'},{value:'"statusWarning"'},{value:'"statusWarningRGB"'},{value:'"statusCritical"'},{value:'"statusCriticalRGB"'},{value:'"selectedActive"'},{value:'"highlight"'},{value:'"border"'},{value:'"buttonPrimary"'},{value:'"buttonSecondary"'},{value:'"buttonDelete"'},{value:'"infoPrimary"'},{value:'"infoSecondary"'},{value:'"navbarBackground"'},{value:'"textPrimary"'},{value:'"textSecondary"'},{value:'"textTertiary"'},{value:'"textReverse"'},{value:'"textLink"'}]}},rightIcon:{defaultValue:null,description:"",name:"rightIcon",required:!1,type:{name:"string"}},rightIconColor:{defaultValue:{value:"textSecondary"},description:"",name:"rightIconColor",required:!1,type:{name:"enum",value:[{value:'"backgroundLevel1"'},{value:'"backgroundLevel2"'},{value:'"backgroundLevel3"'},{value:'"backgroundLevel4"'},{value:'"statusHealthy"'},{value:'"statusHealthyRGB"'},{value:'"statusWarning"'},{value:'"statusWarningRGB"'},{value:'"statusCritical"'},{value:'"statusCriticalRGB"'},{value:'"selectedActive"'},{value:'"highlight"'},{value:'"border"'},{value:'"buttonPrimary"'},{value:'"buttonSecondary"'},{value:'"buttonDelete"'},{value:'"infoPrimary"'},{value:'"infoSecondary"'},{value:'"navbarBackground"'},{value:'"textPrimary"'},{value:'"textSecondary"'},{value:'"textTertiary"'},{value:'"textReverse"'},{value:'"textLink"'}]}},size:{defaultValue:null,description:"",name:"size",required:!1,type:{name:"enum",value:[{value:'"1"'},{value:'"2/3"'},{value:'"1/2"'},{value:'"1/3"'}]}},noPlaceholderPrefix:{defaultValue:null,description:"",name:"noPlaceholderPrefix",required:!1,type:{name:"boolean"}},fluid:{defaultValue:null,description:"",name:"fluid",required:!1,type:{name:"boolean"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/inputv2/inputv2.tsx#Input"]={docgenInfo:Input.__docgenInfo,name:"Input",path:"src/lib/components/inputv2/inputv2.tsx#Input"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["c",0,convertSizeToRem,"p",0,Input])},"./src/lib/components/radio/RadioGroup.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),styled_components__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_spacing__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./src/lib/spacing.tsx"),_text_Text_component__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/components/text/Text.component.tsx"),_tooltip_Tooltip_component__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/components/tooltip/Tooltip.component.tsx"),_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/components/buttonv2/Buttonv2.component.tsx");const Fieldset=styled_components__WEBPACK_IMPORTED_MODULE_1__.Ay.fieldset`
  border: 0;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: ${({$direction})=>"horizontal"===$direction?"row":"column"};
  gap: ${({$direction})=>"horizontal"===$direction?_spacing__WEBPACK_IMPORTED_MODULE_2__.YK.r16:_spacing__WEBPACK_IMPORTED_MODULE_2__.YK.r12};
`,Group=styled_components__WEBPACK_IMPORTED_MODULE_1__.Ay.div`
  display: flex;
  flex-direction: ${({$direction})=>"horizontal"===$direction?"row":"column"};
  gap: ${({$direction})=>"horizontal"===$direction?_spacing__WEBPACK_IMPORTED_MODULE_2__.YK.r16:_spacing__WEBPACK_IMPORTED_MODULE_2__.YK.r12};
`,Legend=styled_components__WEBPACK_IMPORTED_MODULE_1__.Ay.legend`
  padding: 0;
  margin-bottom: ${_spacing__WEBPACK_IMPORTED_MODULE_2__.YK.r8};
  color: ${({theme})=>theme.textPrimary};
`,RadioInput=styled_components__WEBPACK_IMPORTED_MODULE_1__.Ay.input`
  align-self: center;
`,RadioRow=styled_components__WEBPACK_IMPORTED_MODULE_1__.Ay.span`
  display: flex;
  align-items: baseline;
  gap: ${_spacing__WEBPACK_IMPORTED_MODULE_2__.YK.r8};
`,RadioLabel=styled_components__WEBPACK_IMPORTED_MODULE_1__.Ay.label`
  ${props=>props.$disabled?"opacity: 0.5;":""}

  [type='radio'] {
    margin: 0;
    width: 1.125rem;
    height: 1.125rem;
    flex: none;
    color: ${props=>props.theme.textPrimary};
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    background: none;
    border: 0;
    outline: 0;
    flex-grow: 0;
    border-radius: 50%;
    background-color: ${props=>props.theme.backgroundLevel1};
    transition: background 300ms;
    cursor: pointer;
  }

  [type='radio']::before {
    content: '';
    color: transparent;
    display: block;
    width: inherit;
    height: inherit;
    border-radius: inherit;
    border: 0;
    background-color: transparent;
    box-shadow: inset 0 0 0 ${_spacing__WEBPACK_IMPORTED_MODULE_2__.YK.r1} ${props=>props.theme.textSecondary};
  }

  [type='radio']:checked {
    background-color: ${props=>props.theme.selectedActive};
  }

  [type='radio']:checked::before {
    box-shadow: none;
    background-image: radial-gradient(
      circle,
      ${props=>props.theme.textPrimary} 35%,
      transparent 35%
    );
  }

  [type='radio']:hover {
    ${props=>!props.$disabled&&`background-color: ${props.theme.highlight};`}
  }

  [type='radio']:hover::before {
    ${props=>!props.$disabled&&`box-shadow: inset 0 0 0 ${_spacing__WEBPACK_IMPORTED_MODULE_2__.YK.r1} ${props.theme.selectedActive};`}
  }

  [type='radio']:focus-visible:enabled {
    ${_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_5__.kD}
  }

  [type='radio']:checked:disabled {
    cursor: not-allowed;
    background-color: ${props=>props.theme.selectedActive};
  }

  [type='radio']:not(:checked):disabled {
    cursor: not-allowed;
  }
`,RadioOptionItem=({name,option,checked,groupDisabled,onChange})=>{const isDisabled=groupDisabled||option.disabled,input=(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(RadioLabel,{$disabled:isDisabled,className:"sc-radio",children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(RadioRow,{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(RadioInput,{type:"radio",name,value:option.value,checked,disabled:isDisabled,onChange:e=>{e.target.checked&&onChange(option.value)}}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_text_Text_component__WEBPACK_IMPORTED_MODULE_3__.EY,{children:option.label})]})});return isDisabled&&option.disabledReason?(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tooltip_Tooltip_component__WEBPACK_IMPORTED_MODULE_4__.m_,{overlay:option.disabledReason,placement:"right",overlayStyle:{marginLeft:"0.5rem",maxWidth:"15rem"},children:input}):input},RadioGroup=props=>{const{name,value,onChange,options,disabled,direction="vertical"}=props,items=options.map(option=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(RadioOptionItem,{name,option,checked:value===option.value,groupDisabled:disabled,onChange},option.value));if("label"in props&&props.label)return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(Fieldset,{$direction:direction,role:"radiogroup",className:"sc-radiogroup",children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(Legend,{children:props.label}),items]});const ariaLabel=props["aria-label"],ariaLabelledBy=props["aria-labelledby"];return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(Group,{$direction:direction,role:"radiogroup","aria-label":ariaLabel,"aria-labelledby":ariaLabelledBy,className:"sc-radiogroup",children:items})};try{RadioGroup.displayName="RadioGroup",RadioGroup.__docgenInfo={description:"One choice among a short list of `options`, all of them visible at once. Reach\nfor a Select once showing every option costs more than it helps, and for\nCheckbox when the choices do not exclude each other.",displayName:"RadioGroup",props:{name:{defaultValue:null,description:"",name:"name",required:!0,type:{name:"string"}},value:{defaultValue:null,description:"",name:"value",required:!0,type:{name:"string"}},onChange:{defaultValue:null,description:"",name:"onChange",required:!0,type:{name:"(value: string) => void"}},options:{defaultValue:null,description:"",name:"options",required:!0,type:{name:"RadioOption[]"}},disabled:{defaultValue:null,description:"",name:"disabled",required:!1,type:{name:"boolean"}},direction:{defaultValue:null,description:"",name:"direction",required:!1,type:{name:"enum",value:[{value:'"horizontal"'},{value:'"vertical"'}]}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"string"}},"aria-label":{defaultValue:null,description:"",name:"aria-label",required:!1,type:{name:"string"}},"aria-labelledby":{defaultValue:null,description:"",name:"aria-labelledby",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/radio/RadioGroup.component.tsx#RadioGroup"]={docgenInfo:RadioGroup.__docgenInfo,name:"RadioGroup",path:"src/lib/components/radio/RadioGroup.component.tsx#RadioGroup"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["z",0,RadioGroup])},"./src/lib/components/toggle/Toggle.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),react__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/index.js"),styled_components__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_form_Form_component__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/components/form/Form.component.tsx"),_spacing__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/spacing.tsx"),_text_Text_component__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/components/text/Text.component.tsx");const ToggleContainer=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  display: inline-flex;
  align-items: center;
  position: relative;
  opacity: ${props=>props.$disabled?.5:1};
`,Switch=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.label`
  position: relative;
  width: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r24};
  align-self: center;
  ${props=>styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
      ${props.$disabled?"\n          cursor: not-allowed;\n        ":"\n          cursor: pointer;\n        "}
    `}
`,Slider=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.div`
  width: 100%;
  height: 1rem;
  background-color: ${props=>props.theme.backgroundLevel1};
  border: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r1} solid
    ${props=>props.theme[props.$toggle?"selectedActive":"infoPrimary"]};
  border-radius: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r8};
  transition: 0.4s;

  &:before {
    border-radius: 100%;
    position: absolute;
    content: '';
    height: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r10};
    width: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r10};
    left: 3px;
    top: 3.5px;
    background-color: ${props=>props.theme[props.$toggle?"textSecondary":"textPrimary"]};
    transition: 0.4s;
  }
`,ToggleInput=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.input`
  &:checked + ${Slider} {
    background-color: ${props=>props.theme.selectedActive};
  }
  &:checked + ${Slider}:before {
    transform: translateX(${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r10});
  }
  display: none;
`,SwitchBaseline=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  display: inline-flex;
  align-items: center;
  font-size: 1rem;
  line-height: 1rem;

  &::before {
    content: '\\200B';
    content: '\\200B' / '';
  }
`,StyledSwitchLabel=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.label`
  color: ${props=>props.theme.textPrimary};
`;const Toggle=function ToggleSwitch({toggle,label,onChange,disabled,...rest}){const{isContextAvailable}=(0,_form_Form_component__WEBPACK_IMPORTED_MODULE_3__.fY)(),checkboxRef=(0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null),control=(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(Switch,{htmlFor:rest.id,role:"checkbox","aria-checked":toggle,tabIndex:disabled?-1:0,"aria-disabled":disabled,$disabled:disabled,onKeyDown:e=>{"Space"!==e.code&&"Enter"!==e.code||(e.preventDefault(),e.stopPropagation(),checkboxRef.current&&checkboxRef.current.click())},"aria-labelledby":label?`${rest.id}-label`:isContextAvailable?`label-${rest.id}`:void 0,children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ToggleInput,{type:"checkbox",checked:toggle,onChange,disabled,ref:checkboxRef,...rest}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(Slider,{className:"sc-slider",$toggle:toggle})]});return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(StyledSwitchLabel,{className:"text",id:`${rest.id}-label`,htmlFor:rest.id,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ToggleContainer,{className:"sc-toggle",$disabled:disabled,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_spacing__WEBPACK_IMPORTED_MODULE_4__.BJ,{gap:"r8",style:{alignItems:"baseline"},children:[label?control:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(SwitchBaseline,{children:control}),label&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_text_Text_component__WEBPACK_IMPORTED_MODULE_5__.EY,{children:label})]})})})};try{Toggle.displayName="Toggle",Toggle.__docgenInfo={description:"A switch for a setting that applies as it is flipped, with nothing to submit\nafterwards. A value that only takes effect when the surrounding form is\nsubmitted is a Checkbox.",displayName:"Toggle",props:{toggle:{defaultValue:null,description:"",name:"toggle",required:!0,type:{name:"boolean"}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/toggle/Toggle.component.tsx#Toggle"]={docgenInfo:Toggle.__docgenInfo,name:"Toggle",path:"src/lib/components/toggle/Toggle.component.tsx#Toggle"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["l",0,Toggle])}}]);
//# sourceMappingURL=guideline-selection-controls-overview-stories.9590261f.iframe.bundle.js.map