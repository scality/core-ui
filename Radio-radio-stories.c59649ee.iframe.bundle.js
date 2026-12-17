"use strict";(globalThis.webpackChunk_scality_core_ui||=[]).push([[99106],{"./stories/Radio/radio.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__);var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),storybook_actions__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("storybook/actions"),react__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/react/index.js"),_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/components/radio/RadioGroup.component.tsx"),_src_lib_components_form_Form_component__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/components/form/Form.component.tsx");const retentionOptions=[{value:"governance",label:"Governance"},{value:"compliance",label:"Compliance"},{value:"none",label:"None"}],__WEBPACK_DEFAULT_EXPORT__={title:"Components/Inputs/RadioGroup",component:_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z},Playground={args:{name:"playground",label:"Retention mode",value:"governance",options:retentionOptions,onChange:(0,storybook_actions__WEBPACK_IMPORTED_MODULE_1__.action)("RadioGroup changed")}},RadioGroupExample={render:()=>{const[selected,setSelected]=(0,react__WEBPACK_IMPORTED_MODULE_2__.useState)("governance");return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"retention-mode",label:"Retention mode",value:selected,onChange:setSelected,options:retentionOptions})}},Horizontal={render:()=>{const[selected,setSelected]=(0,react__WEBPACK_IMPORTED_MODULE_2__.useState)("small");return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"size",label:"Size",direction:"horizontal",value:selected,onChange:setSelected,options:[{value:"small",label:"Small"},{value:"medium",label:"Medium"},{value:"large",label:"Large"}]})}},AllStates={render:()=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div",{style:{display:"flex",gap:"2rem",alignItems:"center"},children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"state-unchecked","aria-label":"Unchecked example",value:"",onChange:()=>{},options:[{value:"a",label:"Unchecked"}]}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"state-checked","aria-label":"Checked example",value:"a",onChange:()=>{},options:[{value:"a",label:"Checked"}]}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"state-disabled","aria-label":"Disabled example",value:"",onChange:()=>{},options:[{value:"a",label:"Disabled",disabled:!0}]}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"state-disabled-checked","aria-label":"Disabled checked example",value:"a",onChange:()=>{},options:[{value:"a",label:"Disabled checked",disabled:!0}]})]})},DisabledGroup={render:()=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"disabled-group",label:"Disabled group",value:"a",onChange:()=>{},disabled:!0,options:[{value:"a",label:"Option A"},{value:"b",label:"Option B"}]})},WithDisabledReason={render:()=>{const[selected,setSelected]=(0,react__WEBPACK_IMPORTED_MODULE_2__.useState)("governance");return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"retention-mode-locked",label:"Retention mode",value:selected,onChange:setSelected,options:[{value:"governance",label:"Governance"},{value:"compliance",label:"Compliance",disabled:!0,disabledReason:"Compliance mode requires an upgraded license."},{value:"none",label:"None"}]})}},WithoutVisibleLabel={render:()=>{const[selected,setSelected]=(0,react__WEBPACK_IMPORTED_MODULE_2__.useState)("a");return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"inline-row","aria-label":"Row selection",direction:"horizontal",value:selected,onChange:setSelected,options:[{value:"a",label:"Option A"},{value:"b",label:"Option B"}]})}},FormGroupExample={render:()=>{const[retention,setRetention]=(0,react__WEBPACK_IMPORTED_MODULE_2__.useState)("governance");return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_form_Form_component__WEBPACK_IMPORTED_MODULE_4__.lV,{layout:{kind:"tab"},children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_form_Form_component__WEBPACK_IMPORTED_MODULE_4__.y9,{children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_form_Form_component__WEBPACK_IMPORTED_MODULE_4__.gE,{id:"retention-mode",label:"Retention mode",direction:"vertical",help:"Choose how this bucket retains objects.",content:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_radio_RadioGroup_component__WEBPACK_IMPORTED_MODULE_3__.z,{name:"retention-mode","aria-labelledby":"label-retention-mode",value:retention,onChange:setRetention,options:retentionOptions})})})})}};Playground.parameters={...Playground.parameters,docs:{...Playground.parameters?.docs,source:{originalSource:"{\n  args: {\n    name: 'playground',\n    label: 'Retention mode',\n    value: 'governance',\n    options: retentionOptions,\n    onChange: action('RadioGroup changed')\n  }\n}",...Playground.parameters?.docs?.source}}},RadioGroupExample.parameters={...RadioGroupExample.parameters,docs:{...RadioGroupExample.parameters?.docs,source:{originalSource:'{\n  render: () => {\n    const [selected, setSelected] = useState(\'governance\');\n    return <RadioGroup name="retention-mode" label="Retention mode" value={selected} onChange={setSelected} options={retentionOptions} />;\n  }\n}',...RadioGroupExample.parameters?.docs?.source}}},Horizontal.parameters={...Horizontal.parameters,docs:{...Horizontal.parameters?.docs,source:{originalSource:"{\n  render: () => {\n    const [selected, setSelected] = useState('small');\n    return <RadioGroup name=\"size\" label=\"Size\" direction=\"horizontal\" value={selected} onChange={setSelected} options={[{\n      value: 'small',\n      label: 'Small'\n    }, {\n      value: 'medium',\n      label: 'Medium'\n    }, {\n      value: 'large',\n      label: 'Large'\n    }]} />;\n  }\n}",...Horizontal.parameters?.docs?.source}}},AllStates.parameters={...AllStates.parameters,docs:{...AllStates.parameters?.docs,source:{originalSource:'{\n  render: () => <div style={{\n    display: \'flex\',\n    gap: \'2rem\',\n    alignItems: \'center\'\n  }}>\n      <RadioGroup name="state-unchecked" aria-label="Unchecked example" value="" onChange={() => {}} options={[{\n      value: \'a\',\n      label: \'Unchecked\'\n    }]} />\n      <RadioGroup name="state-checked" aria-label="Checked example" value="a" onChange={() => {}} options={[{\n      value: \'a\',\n      label: \'Checked\'\n    }]} />\n      <RadioGroup name="state-disabled" aria-label="Disabled example" value="" onChange={() => {}} options={[{\n      value: \'a\',\n      label: \'Disabled\',\n      disabled: true\n    }]} />\n      <RadioGroup name="state-disabled-checked" aria-label="Disabled checked example" value="a" onChange={() => {}} options={[{\n      value: \'a\',\n      label: \'Disabled checked\',\n      disabled: true\n    }]} />\n    </div>\n}',...AllStates.parameters?.docs?.source}}},DisabledGroup.parameters={...DisabledGroup.parameters,docs:{...DisabledGroup.parameters?.docs,source:{originalSource:"{\n  render: () => <RadioGroup name=\"disabled-group\" label=\"Disabled group\" value=\"a\" onChange={() => {}} disabled options={[{\n    value: 'a',\n    label: 'Option A'\n  }, {\n    value: 'b',\n    label: 'Option B'\n  }]} />\n}",...DisabledGroup.parameters?.docs?.source}}},WithDisabledReason.parameters={...WithDisabledReason.parameters,docs:{...WithDisabledReason.parameters?.docs,source:{originalSource:"{\n  render: () => {\n    const [selected, setSelected] = useState('governance');\n    return <RadioGroup name=\"retention-mode-locked\" label=\"Retention mode\" value={selected} onChange={setSelected} options={[{\n      value: 'governance',\n      label: 'Governance'\n    }, {\n      value: 'compliance',\n      label: 'Compliance',\n      disabled: true,\n      disabledReason: 'Compliance mode requires an upgraded license.'\n    }, {\n      value: 'none',\n      label: 'None'\n    }]} />;\n  }\n}",...WithDisabledReason.parameters?.docs?.source}}},WithoutVisibleLabel.parameters={...WithoutVisibleLabel.parameters,docs:{...WithoutVisibleLabel.parameters?.docs,source:{originalSource:"{\n  render: () => {\n    const [selected, setSelected] = useState('a');\n    return <RadioGroup name=\"inline-row\" aria-label=\"Row selection\" direction=\"horizontal\" value={selected} onChange={setSelected} options={[{\n      value: 'a',\n      label: 'Option A'\n    }, {\n      value: 'b',\n      label: 'Option B'\n    }]} />;\n  }\n}",...WithoutVisibleLabel.parameters?.docs?.source}}},FormGroupExample.parameters={...FormGroupExample.parameters,docs:{...FormGroupExample.parameters?.docs,source:{originalSource:'{\n  render: () => {\n    const [retention, setRetention] = useState(\'governance\');\n    return <Form layout={{\n      kind: \'tab\'\n    }}>\n        <FormSection>\n          <FormGroup id="retention-mode" label="Retention mode" direction="vertical" help="Choose how this bucket retains objects." content={<RadioGroup name="retention-mode" aria-labelledby="label-retention-mode" value={retention} onChange={setRetention} options={retentionOptions} />} />\n        </FormSection>\n      </Form>;\n  }\n}',...FormGroupExample.parameters?.docs?.source}}},__webpack_require__.d(__webpack_exports__,["AllStates",0,AllStates,"DisabledGroup",0,DisabledGroup,"FormGroupExample",0,FormGroupExample,"Horizontal",0,Horizontal,"Playground",0,Playground,"RadioGroupExample",0,RadioGroupExample,"WithDisabledReason",0,WithDisabledReason,"WithoutVisibleLabel",0,WithoutVisibleLabel,"__namedExportsOrder",0,["Playground","RadioGroupExample","Horizontal","AllStates","DisabledGroup","WithDisabledReason","WithoutVisibleLabel","FormGroupExample"],"default",0,__WEBPACK_DEFAULT_EXPORT__])},"./src/lib/components/radio/RadioGroup.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),styled_components__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_spacing__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./src/lib/spacing.tsx"),_text_Text_component__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/components/text/Text.component.tsx"),_tooltip_Tooltip_component__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/components/tooltip/Tooltip.component.tsx"),_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/components/buttonv2/Buttonv2.component.tsx");const Fieldset=styled_components__WEBPACK_IMPORTED_MODULE_1__.Ay.fieldset`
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
`,RadioOptionItem=({name,option,checked,groupDisabled,onChange})=>{const isDisabled=groupDisabled||option.disabled,input=(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(RadioLabel,{$disabled:isDisabled,className:"sc-radio",children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(RadioRow,{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(RadioInput,{type:"radio",name,value:option.value,checked,disabled:isDisabled,onChange:e=>{e.target.checked&&onChange(option.value)}}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_text_Text_component__WEBPACK_IMPORTED_MODULE_3__.EY,{children:option.label})]})});return isDisabled&&option.disabledReason?(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tooltip_Tooltip_component__WEBPACK_IMPORTED_MODULE_4__.m_,{overlay:option.disabledReason,placement:"right",overlayStyle:{marginLeft:"0.5rem",maxWidth:"15rem"},children:input}):input},RadioGroup=props=>{const{name,value,onChange,options,disabled,direction="vertical"}=props,items=options.map(option=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(RadioOptionItem,{name,option,checked:value===option.value,groupDisabled:disabled,onChange},option.value));if("label"in props&&props.label)return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(Fieldset,{$direction:direction,role:"radiogroup",className:"sc-radiogroup",children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(Legend,{children:props.label}),items]});const ariaLabel=props["aria-label"],ariaLabelledBy=props["aria-labelledby"];return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(Group,{$direction:direction,role:"radiogroup","aria-label":ariaLabel,"aria-labelledby":ariaLabelledBy,className:"sc-radiogroup",children:items})};try{RadioGroup.displayName="RadioGroup",RadioGroup.__docgenInfo={description:"One choice among a short list of `options`, all of them visible at once. Reach\nfor a Select once showing every option costs more than it helps, and for\nCheckbox when the choices do not exclude each other.",displayName:"RadioGroup",props:{name:{defaultValue:null,description:"",name:"name",required:!0,type:{name:"string"}},value:{defaultValue:null,description:"",name:"value",required:!0,type:{name:"string"}},onChange:{defaultValue:null,description:"",name:"onChange",required:!0,type:{name:"(value: string) => void"}},options:{defaultValue:null,description:"",name:"options",required:!0,type:{name:"RadioOption[]"}},disabled:{defaultValue:null,description:"",name:"disabled",required:!1,type:{name:"boolean"}},direction:{defaultValue:null,description:"",name:"direction",required:!1,type:{name:"enum",value:[{value:'"horizontal"'},{value:'"vertical"'}]}},label:{defaultValue:null,description:"",name:"label",required:!1,type:{name:"string"}},"aria-label":{defaultValue:null,description:"",name:"aria-label",required:!1,type:{name:"string"}},"aria-labelledby":{defaultValue:null,description:"",name:"aria-labelledby",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/radio/RadioGroup.component.tsx#RadioGroup"]={docgenInfo:RadioGroup.__docgenInfo,name:"RadioGroup",path:"src/lib/components/radio/RadioGroup.component.tsx#RadioGroup"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["z",0,RadioGroup])}}]);
//# sourceMappingURL=Radio-radio-stories.c59649ee.iframe.bundle.js.map