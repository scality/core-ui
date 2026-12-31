"use strict";(globalThis.webpackChunk_scality_core_ui||=[]).push([[4162],{"./stories/Dropdown/dropdown.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__);var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),storybook_actions__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("storybook/actions"),react__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/react/index.js"),_src_lib__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/components/icon/Icon.component.tsx"),_src_lib_components_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/components/buttonv2/Buttonv2.component.tsx"),_src_lib_components_dropdown_Dropdown_component__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/components/dropdown/Dropdown.component.tsx"),_src_lib_components_drawer_Drawer_component__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__("./src/lib/components/drawer/Drawer.component.tsx"),_src_lib_components_modal_Modal_component__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__("./src/lib/components/modal/Modal.component.tsx"),_common__WEBPACK_IMPORTED_MODULE_8__=__webpack_require__("./stories/common.tsx"),_controls__WEBPACK_IMPORTED_MODULE_9__=__webpack_require__("./stories/controls.ts");const items=[{label:"About",onClick:(0,storybook_actions__WEBPACK_IMPORTED_MODULE_1__.action)("About clicked"),"data-cy":"About"},{label:"Documentation",onClick:(0,storybook_actions__WEBPACK_IMPORTED_MODULE_1__.action)("Documentation clicked"),"data-cy":"Documentation"},{label:"Onboarding",onClick:(0,storybook_actions__WEBPACK_IMPORTED_MODULE_1__.action)("Onboarding clicked"),"data-cy":"Onboarding"}],__WEBPACK_DEFAULT_EXPORT__={title:"Components/Navigation/Dropdown",component:_src_lib_components_dropdown_Dropdown_component__WEBPACK_IMPORTED_MODULE_5__.m,decorators:[story=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_common__WEBPACK_IMPORTED_MODULE_8__.mO,{style:{minHeight:"40vh",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0"},className:"storybook-dropdown",children:story()})],args:{items},argTypes:{icon:_controls__WEBPACK_IMPORTED_MODULE_9__.Yp,size:{options:_controls__WEBPACK_IMPORTED_MODULE_9__.bP,control:{type:"radio"}},variant:{options:_controls__WEBPACK_IMPORTED_MODULE_9__.vI,control:{type:"radio"}}},render:({icon,items,...args})=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_dropdown_Dropdown_component__WEBPACK_IMPORTED_MODULE_5__.m,{items,icon:icon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib__WEBPACK_IMPORTED_MODULE_3__.In,{name:icon}),...args})},Playground={args:{text:"Playground"}},DropdownWithText={args:{text:"Help"}},DropdownWithIcon={args:{icon:"Info-circle","aria-label":"Help",caret:!1}},DropdownWithTextAndIcon={args:{text:"Help",icon:"Info-circle"}},DropdownVariant={render:({icon,...args})=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment,{children:_controls__WEBPACK_IMPORTED_MODULE_9__.vI.map((variant,i)=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_dropdown_Dropdown_component__WEBPACK_IMPORTED_MODULE_5__.m,{items,icon:icon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib__WEBPACK_IMPORTED_MODULE_3__.In,{name:icon}),text:"Help",variant,...args},i))})},DifferentSizes={render:({icon,...args})=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment,{children:_controls__WEBPACK_IMPORTED_MODULE_9__.bP.map((size,i)=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_dropdown_Dropdown_component__WEBPACK_IMPORTED_MODULE_5__.m,{items,icon:icon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib__WEBPACK_IMPORTED_MODULE_3__.In,{name:icon}),text:"Help",size,...args},i))}),args:{text:"Help",icon:"Info-circle"}},DropdownInModal={render:({icon,items,...args})=>{const[isOpen,setIsOpen]=(0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(!1),close=()=>setIsOpen(!1);return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment,{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_4__.$n,{label:"Open modal",variant:"primary",onClick:()=>setIsOpen(!0)}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_modal_Modal_component__WEBPACK_IMPORTED_MODULE_7__.a,{title:"Choose a section",isOpen,close,actions:{cancel:{onClick:close},confirm:{label:"Done",onClick:close}},children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_dropdown_Dropdown_component__WEBPACK_IMPORTED_MODULE_5__.m,{items,icon:icon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib__WEBPACK_IMPORTED_MODULE_3__.In,{name:icon}),...args})})]})},args:{text:"Help"}},DropdownInDrawer={render:({icon,items,...args})=>{const[isOpen,setIsOpen]=(0,react__WEBPACK_IMPORTED_MODULE_2__.useState)(!1);return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment,{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_4__.$n,{label:"Open drawer",variant:"primary",onClick:()=>setIsOpen(!0)}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_drawer_Drawer_component__WEBPACK_IMPORTED_MODULE_6__._,{isOpen,close:()=>setIsOpen(!1),title:"Settings",overlay:!1,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_dropdown_Dropdown_component__WEBPACK_IMPORTED_MODULE_5__.m,{items,icon:icon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib__WEBPACK_IMPORTED_MODULE_3__.In,{name:icon}),...args})})]})},args:{text:"Help"}},NavigationMenu={args:{text:"Views",items:[{label:"Overview",selected:!0,onClick:(0,storybook_actions__WEBPACK_IMPORTED_MODULE_1__.action)("Overview clicked")},{label:"Settings",onClick:(0,storybook_actions__WEBPACK_IMPORTED_MODULE_1__.action)("Settings clicked")},{label:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment,{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib__WEBPACK_IMPORTED_MODULE_3__.In,{name:"Log-out"})," Sign out"]}),onClick:(0,storybook_actions__WEBPACK_IMPORTED_MODULE_1__.action)("Sign out clicked")}]}},timespans=["Last 1 hour","Last 24 hours","Last 7 days"],ValueChoice={render:()=>{const[timespan,setTimespan]=(0,react__WEBPACK_IMPORTED_MODULE_2__.useState)("Last 24 hours");return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib_components_dropdown_Dropdown_component__WEBPACK_IMPORTED_MODULE_5__.m,{icon:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_src_lib__WEBPACK_IMPORTED_MODULE_3__.In,{name:"History"}),text:timespan,"aria-label":`Time span: ${timespan}`,items:timespans.map(label=>({label,checked:label===timespan,onClick:()=>setTimespan(label)}))})}};Playground.parameters={...Playground.parameters,docs:{...Playground.parameters?.docs,source:{originalSource:"{\n  args: {\n    text: 'Playground'\n  }\n}",...Playground.parameters?.docs?.source}}},DropdownWithText.parameters={...DropdownWithText.parameters,docs:{...DropdownWithText.parameters?.docs,source:{originalSource:"{\n  args: {\n    text: 'Help'\n  }\n}",...DropdownWithText.parameters?.docs?.source}}},DropdownWithIcon.parameters={...DropdownWithIcon.parameters,docs:{...DropdownWithIcon.parameters?.docs,source:{originalSource:"{\n  args: {\n    icon: 'Info-circle',\n    'aria-label': 'Help',\n    caret: false\n  }\n}",...DropdownWithIcon.parameters?.docs?.source}}},DropdownWithTextAndIcon.parameters={...DropdownWithTextAndIcon.parameters,docs:{...DropdownWithTextAndIcon.parameters?.docs,source:{originalSource:"{\n  args: {\n    text: 'Help',\n    icon: 'Info-circle'\n  }\n}",...DropdownWithTextAndIcon.parameters?.docs?.source}}},DropdownVariant.parameters={...DropdownVariant.parameters,docs:{...DropdownVariant.parameters?.docs,source:{originalSource:'{\n  render: ({\n    icon,\n    ...args\n  }) => {\n    return <>\n        {variants.map((variant, i) => {\n        return <Dropdown key={i} items={items} icon={icon && <Icon name={icon}></Icon>} text="Help" variant={variant} {...args} />;\n      })}\n      </>;\n  }\n}',...DropdownVariant.parameters?.docs?.source}}},DifferentSizes.parameters={...DifferentSizes.parameters,docs:{...DifferentSizes.parameters?.docs,source:{originalSource:"{\n  render: ({\n    icon,\n    ...args\n  }) => {\n    return <>\n        {sizes.map((size, i) => {\n        return <Dropdown key={i} items={items} icon={icon && <Icon name={icon}></Icon>} text=\"Help\" size={size} {...args} />;\n      })}\n      </>;\n  },\n  args: {\n    text: 'Help',\n    icon: 'Info-circle'\n  }\n}",...DifferentSizes.parameters?.docs?.source}}},DropdownInModal.parameters={...DropdownInModal.parameters,docs:{...DropdownInModal.parameters?.docs,source:{originalSource:'{\n  render: ({\n    icon,\n    items,\n    ...args\n  }) => {\n    const [isOpen, setIsOpen] = useState(false);\n    const close = () => setIsOpen(false);\n    return <>\n        <Button label="Open modal" variant="primary" onClick={() => setIsOpen(true)} />\n        <Modal title="Choose a section" isOpen={isOpen} close={close} actions={{\n        cancel: {\n          onClick: close\n        },\n        confirm: {\n          label: \'Done\',\n          onClick: close\n        }\n      }}>\n          <Dropdown items={items} icon={icon && <Icon name={icon}></Icon>} {...args} />\n        </Modal>\n      </>;\n  },\n  args: {\n    text: \'Help\'\n  }\n}',...DropdownInModal.parameters?.docs?.source}}},DropdownInDrawer.parameters={...DropdownInDrawer.parameters,docs:{...DropdownInDrawer.parameters?.docs,source:{originalSource:'{\n  render: ({\n    icon,\n    items,\n    ...args\n  }) => {\n    const [isOpen, setIsOpen] = useState(false);\n    const close = () => setIsOpen(false);\n    return <>\n        <Button label="Open drawer" variant="primary" onClick={() => setIsOpen(true)} />\n        <Drawer isOpen={isOpen} close={close} title="Settings" overlay={false}>\n          <Dropdown items={items} icon={icon && <Icon name={icon}></Icon>} {...args} />\n        </Drawer>\n      </>;\n  },\n  args: {\n    text: \'Help\'\n  }\n}',...DropdownInDrawer.parameters?.docs?.source}}},NavigationMenu.parameters={...NavigationMenu.parameters,docs:{...NavigationMenu.parameters?.docs,source:{originalSource:"{\n  args: {\n    text: 'Views',\n    items: [{\n      label: 'Overview',\n      selected: true,\n      onClick: action('Overview clicked')\n    }, {\n      label: 'Settings',\n      onClick: action('Settings clicked')\n    }, {\n      label: <>\n            <Icon name=\"Log-out\" /> Sign out\n          </>,\n      onClick: action('Sign out clicked')\n    }]\n  }\n}",...NavigationMenu.parameters?.docs?.source}}},ValueChoice.parameters={...ValueChoice.parameters,docs:{...ValueChoice.parameters?.docs,source:{originalSource:"{\n  render: () => {\n    const [timespan, setTimespan] = useState('Last 24 hours');\n    return <Dropdown icon={<Icon name=\"History\" />} text={timespan} aria-label={`Time span: ${timespan}`} items={timespans.map(label => ({\n      label,\n      checked: label === timespan,\n      onClick: () => setTimespan(label)\n    }))} />;\n  }\n}",...ValueChoice.parameters?.docs?.source}}};try{Dropdown.displayName="Dropdown",Dropdown.__docgenInfo={description:"A trigger that opens a short menu of actions or links, each item carrying its\nown `onClick`. Items can also be value choices (`checked`) for a toolbar or\nheader choice that applies at once; a value submitted with a form is a `Select`.",displayName:"Dropdown",props:{text:{defaultValue:null,description:"",name:"text",required:!1,type:{name:"string"}},size:{defaultValue:{value:"base"},description:"",name:"size",required:!1,type:{name:"string"}},variant:{defaultValue:{value:"buttonSecondary"},description:"",name:"variant",required:!1,type:{name:"string"}},title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},items:{defaultValue:null,description:"",name:"items",required:!0,type:{name:"Items"}},icon:{defaultValue:null,description:"",name:"icon",required:!1,type:{name:"Element"}},caret:{defaultValue:{value:"true"},description:"",name:"caret",required:!1,type:{name:"boolean"}},placement:{defaultValue:{value:"bottom"},description:"",name:"placement",required:!1,type:{name:"enum",value:[{value:'"top"'},{value:'"bottom"'},{value:'"left"'},{value:'"top-start"'},{value:'"top-end"'},{value:'"right"'},{value:'"right-start"'},{value:'"right-end"'},{value:'"bottom-end"'},{value:'"bottom-start"'},{value:'"left-start"'},{value:'"left-end"'}]}},"aria-label":{defaultValue:null,description:"Accessible name for the trigger. Set this when the trigger is icon-only\n(no visible `text`) so it still has a name; falls back to `title` in that\ncase.",name:"aria-label",required:!1,type:{name:"string"}},menuMaxHeight:{defaultValue:{value:"200px"},description:"Height past which the menu scrolls, `200px` by default. The menu renders\nin a portal, so a style on an ancestor of the Dropdown cannot reach it.",name:"menuMaxHeight",required:!1,type:{name:"MaxHeight<string | number>"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["stories/Dropdown/dropdown.stories.tsx#Dropdown"]={docgenInfo:Dropdown.__docgenInfo,name:"Dropdown",path:"stories/Dropdown/dropdown.stories.tsx#Dropdown"})}catch(__react_docgen_typescript_loader_error){}try{render.displayName="render",render.__docgenInfo={description:"",displayName:"render",props:{icon:{defaultValue:null,description:"",name:"icon",required:!0,type:{name:"any"}},items:{defaultValue:null,description:"",name:"items",required:!0,type:{name:"any"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["stories/Dropdown/dropdown.stories.tsx#render"]={docgenInfo:render.__docgenInfo,name:"render",path:"stories/Dropdown/dropdown.stories.tsx#render"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["DifferentSizes",0,DifferentSizes,"DropdownInDrawer",0,DropdownInDrawer,"DropdownInModal",0,DropdownInModal,"DropdownVariant",0,DropdownVariant,"DropdownWithIcon",0,DropdownWithIcon,"DropdownWithText",0,DropdownWithText,"DropdownWithTextAndIcon",0,DropdownWithTextAndIcon,"NavigationMenu",0,NavigationMenu,"Playground",0,Playground,"ValueChoice",0,ValueChoice,"__namedExportsOrder",0,["Playground","DropdownWithText","DropdownWithIcon","DropdownWithTextAndIcon","DropdownVariant","DifferentSizes","DropdownInModal","DropdownInDrawer","NavigationMenu","ValueChoice"],"default",0,__WEBPACK_DEFAULT_EXPORT__])},"./src/lib/components/drawer/Drawer.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),react__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/index.js"),react_dom__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/react-dom/index.js"),styled_components__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_spacing__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/spacing.tsx"),_style_theme__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/style/theme.ts"),_utils__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__("./src/lib/utils.ts"),_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__("./src/lib/components/buttonv2/Buttonv2.component.tsx"),_icon_Icon_component__WEBPACK_IMPORTED_MODULE_8__=__webpack_require__("./src/lib/components/icon/Icon.component.tsx"),_text_Text_component__WEBPACK_IMPORTED_MODULE_9__=__webpack_require__("./src/lib/components/text/Text.component.tsx");const DrawerBackdrop=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  position: fixed;
  inset: 0;
  z-index: ${_style_theme__WEBPACK_IMPORTED_MODULE_5__.fE.overlay};
  background: ${({$overlay})=>$overlay?"rgba(0, 0, 0, 0.3)":"transparent"};
`;const DrawerPanel=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  position: fixed;
  z-index: ${_style_theme__WEBPACK_IMPORTED_MODULE_5__.fE.drawer};
  background-color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_6__.sP)("backgroundLevel2")};
  color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_6__.sP)("textPrimary")};
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.3);
  transition: transform ${"250ms"} ease-in-out;
  transform: ${({$position,$isOpen})=>function getTransform(position,isOpen){if(isOpen)return"translate3d(0, 0, 0)";switch(position){case"left":return"translate3d(-100%, 0, 0)";case"right":return"translate3d(100%, 0, 0)";case"top":return"translate3d(0, -100%, 0)";case"bottom":return"translate3d(0, 100%, 0)"}}($position,$isOpen)};

  ${({$position,$size,theme})=>{const border=`border-${"left"===$position?"right":"right"===$position?"left":"top"===$position?"bottom":"top"}: 1px solid ${theme.border};`;switch($position){case"left":return`top: 0; left: 0; bottom: 0; width: ${$size}; ${border}`;case"right":return`top: 0; right: 0; bottom: 0; width: ${$size}; ${border}`;case"top":return`top: 0; left: 0; right: 0; height: ${$size}; ${border}`;case"bottom":return`bottom: 0; left: 0; right: 0; height: ${$size}; ${border}`}}}
`,DrawerHeader=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16};
  background-color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_6__.sP)("backgroundLevel3")};
`,DrawerBody=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  flex: 1;
  overflow-y: auto;
  padding: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16};
  background-color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_6__.sP)("backgroundLevel4")};
`,DrawerFooter=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  padding: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16};
  background-color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_6__.sP)("backgroundLevel3")};
  display: flex;
  gap: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r8};
  justify-content: flex-end;
`,Drawer=({isOpen,close,title,position="left",size="400px",footer,overlay=!1,showCloseButton=!0,children})=>{const drawerContainer=(0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(document.createElement("div")),panelRef=(0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null),[mounted,setMounted]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(isOpen),[active,setActive]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(!1);(0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(()=>{if(!mounted)return;const container=drawerContainer.current;return document.body?.append(container),()=>{container.remove()}},[mounted]),(0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{isOpen?setMounted(!0):setActive(!1)},[isOpen]),(0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{if(mounted&&isOpen){const frame=requestAnimationFrame(()=>{setActive(!0),panelRef.current?.focus()});return()=>cancelAnimationFrame(frame)}},[mounted,isOpen]);const stableClose=(0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(close,[close]);(0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{if(isOpen){const handleEsc=event=>{"Escape"===event.key&&stableClose()};return document.addEventListener("keydown",handleEsc),()=>{document.removeEventListener("keydown",handleEsc)}}},[isOpen,stableClose]);return mounted?(0,react_dom__WEBPACK_IMPORTED_MODULE_2__.createPortal)((0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment,{children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(DrawerBackdrop,{$overlay:overlay,onClick:stableClose}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(DrawerPanel,{ref:panelRef,className:"sc-drawer",$position:position,$size:size,$isOpen:active,role:"dialog",tabIndex:-1,"aria-modal":overlay?"true":void 0,"aria-labelledby":"drawer_label",onTransitionEnd:()=>{isOpen||setMounted(!1)},children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(DrawerHeader,{className:"sc-drawer-header",children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_text_Text_component__WEBPACK_IMPORTED_MODULE_9__.EY,{variant:"Larger",id:"drawer_label",children:title}),showCloseButton&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_7__.$n,{icon:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_icon_Icon_component__WEBPACK_IMPORTED_MODULE_8__.In,{name:"Close"}),onClick:stableClose,tooltip:{overlay:"Close"},"aria-label":"Close"})]}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(DrawerBody,{className:"sc-drawer-body",children}),footer&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(DrawerFooter,{className:"sc-drawer-footer",children:footer})]})]}),drawerContainer.current):null};try{Drawer.displayName="Drawer",Drawer.__docgenInfo={description:"A panel that slides in from one edge of the screen and holds secondary work\n— details, filters, a form — alongside the page rather than centered over\nit. Clicking anywhere outside always closes it, so the page behind cannot be\nused while it is open. A decision the user must settle before going on\nbelongs in a Modal instead.",displayName:"Drawer",props:{isOpen:{defaultValue:null,description:"",name:"isOpen",required:!0,type:{name:"boolean"}},close:{defaultValue:null,description:"",name:"close",required:!0,type:{name:"() => void"}},title:{defaultValue:null,description:"",name:"title",required:!0,type:{name:"ReactNode"}},position:{defaultValue:{value:"left"},description:"",name:"position",required:!1,type:{name:"enum",value:[{value:'"top"'},{value:'"bottom"'},{value:'"left"'},{value:'"right"'}]}},size:{defaultValue:{value:"400px"},description:"",name:"size",required:!1,type:{name:"Width<string | number>"}},footer:{defaultValue:null,description:"",name:"footer",required:!1,type:{name:"ReactNode"}},overlay:{defaultValue:{value:"false"},description:"",name:"overlay",required:!1,type:{name:"boolean"}},showCloseButton:{defaultValue:{value:"true"},description:"",name:"showCloseButton",required:!1,type:{name:"boolean"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/drawer/Drawer.component.tsx#Drawer"]={docgenInfo:Drawer.__docgenInfo,name:"Drawer",path:"src/lib/components/drawer/Drawer.component.tsx#Drawer"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["_",0,Drawer])},"./src/lib/components/dropdown/Dropdown.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{m:()=>Dropdown});var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),react__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/index.js"),styled_components__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_style_theme__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/style/theme.ts"),_spacing__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/spacing.tsx"),_utils__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/utils.ts"),_icon_Icon_component__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__("./src/lib/components/icon/Icon.component.tsx"),_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__("./src/lib/components/buttonv2/Buttonv2.component.tsx"),_floating_ui_dom__WEBPACK_IMPORTED_MODULE_8__=__webpack_require__("./node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs"),_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__=__webpack_require__("./node_modules/@floating-ui/react/dist/floating-ui.react.mjs");const DropdownStyled=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.div.withConfig({componentId:"sc-dropdown"})`
  position: relative;
  user-select: none;
  cursor: pointer;
  .trigger {
    margin: 0;
    border-radius: 0;
  }
`,DropdownMenuStyled=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.ul`
  position: absolute;
  margin: 0;
  padding: 0;
  border: 1px solid ${(0,_utils__WEBPACK_IMPORTED_MODULE_5__.sP)("backgroundLevel1")};
  z-index: ${_style_theme__WEBPACK_IMPORTED_MODULE_3__.fE.dropdown};
  max-height: ${props=>props.$maxHeight};
  overflow: auto;
  list-style: none;
  &:focus {
    outline: none;
  }
`,DropdownMenuItemStyled=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.li`
  display: flex;
  align-items: center;
  white-space: nowrap;
  cursor: pointer;
  font-size: ${_style_theme__WEBPACK_IMPORTED_MODULE_3__.J.base};
  ${props=>props.$isActive?`background-color: ${props.theme.highlight};`:`background-color: ${props.theme.backgroundLevel1};`}

  color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_5__.sP)("textPrimary")};
  border-top: 0.3px solid ${(0,_utils__WEBPACK_IMPORTED_MODULE_5__.sP)("border")};
  border-left: 0.3px solid ${(0,_utils__WEBPACK_IMPORTED_MODULE_5__.sP)("border")};
  border-right: 0.3px solid ${(0,_utils__WEBPACK_IMPORTED_MODULE_5__.sP)("border")};

  &:hover {
    background-color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_5__.sP)("highlight")};
  }
  &:active {
    background-color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_5__.sP)("highlight")};
  }
  &:last-child {
    border-bottom: 0.3px solid ${(0,_utils__WEBPACK_IMPORTED_MODULE_5__.sP)("border")};
  }
`,MenuItemButton=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.button`
  display: flex;
  align-items: center;
  width: 100%;
  margin: 0;
  padding: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16};
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  text-align: inherit;
  cursor: inherit;
  &:focus {
    outline: none;
  }
`,CheckSlot=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  display: inline-flex;
  width: 1em;
  margin-right: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r8};
`,Caret=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  margin-left: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16};
`,ButtonStyled=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.button`
  -webkit-appearance: none;
  -moz-appearance: none;
  position: relative;
  display: inline-flex;
  user-select: none;
  vertical-align: middle;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  text-decoration: none;
  border: none;
  font-family: inherit;
  text-align: start;
  font-weight: ${_style_theme__WEBPACK_IMPORTED_MODULE_3__.Wy.base};

  &:hover,
  &:focus,
  &:active {
    outline: none;
    cursor: pointer;
  }

  ${props=>{switch(props.$size){case"smaller":return styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
          padding: 7px 14px;
          font-size: ${_style_theme__WEBPACK_IMPORTED_MODULE_3__.J.smaller};
          border-radius: 4px;
          height: 27px;
        `;case"small":return styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
          padding: 8px 16px;
          font-size: ${_style_theme__WEBPACK_IMPORTED_MODULE_3__.J.small};
          border-radius: 5px;
          height: 30px;
        `;case"large":return styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
          padding: 10px 20px;
          font-size: ${_style_theme__WEBPACK_IMPORTED_MODULE_3__.J.large};
          border-radius: 7px;
          height: 40px;
        `;case"larger":return styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
          padding: 11px 22px;
          font-size: ${_style_theme__WEBPACK_IMPORTED_MODULE_3__.J.larger};
          border-radius: 8px;
          height: 48px;
        `;default:return styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
          padding: 12px 16px;
          font-size: ${_style_theme__WEBPACK_IMPORTED_MODULE_3__.J.base};
          border-radius: 6px;
          height: 32px;
        `}}}

  ${props=>"buttonPrimary"===props.$variant?styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
        background-color: ${props.theme.buttonPrimary};
        border: 1px solid ${props.theme.buttonPrimary};
        color: ${props.theme.textPrimary};
        &:hover {
          background-color: ${props.theme.highlight};
          outline: none;
          border: 1px solid ${props.theme.infoPrimary};
        }
      `:"buttonSecondary"===props.$variant?styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
        background-color: ${props.theme.buttonSecondary};
        border: 1px solid ${props.theme.buttonSecondary};
        color: ${props.theme.textPrimary};
        &:hover {
          background-color: ${props.theme.infoPrimary};
          border: 1px solid ${props.theme.infoPrimary};
        }
      `:"buttonDelete"===props.$variant?styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
        background-color: ${props.theme.buttonDelete};
        border: 1px solid ${props.theme.buttonDelete};
        color: ${props.theme.statusCritical};
        &:hover {
          background-color: ${props.theme.statusCritical};
          border: 1px solid ${props.theme.infoPrimary};
          color: ${props.theme.textPrimary};
        }
      `:"backgroundLevel1"===props.$variant?styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
        background-color: ${props.theme.backgroundLevel1};
        color: ${props.theme.textPrimary};
        &:hover {
          background-color: ${props.theme.highlight};
        }
      `:styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
        background-color: ${props.theme.backgroundLevel1};
        border: 1px solid ${props.theme.backgroundLevel1};
        color: ${props.theme.statusCritical};
        &:hover {
          background-color: ${props.theme.backgroundLevel1};
          border: 1px solid ${props.theme.infoPrimary};
          color: ${props.theme.textPrimary};
        }
      `}
`,ButtonIcon=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  ${props=>props.$text&&styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
      padding-right: 8px;
      display: inline-flex;
      justify-content: center;
      align-items: center;
    `}
`,ButtonText=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.span`
  display: inline-flex;
  justify-content: center;
  align-items: center;
`,TriggerStyled=(0,styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay)(ButtonStyled)`
  // :focus-visible is the keyboard-only version of :focus
  &:focus-visible {
    ${_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_7__.kD}
    color: ${props=>props.theme.textPrimary};
  }
`,ignoreHeldEnter=event=>{"Enter"===event.key&&event.repeat&&event.preventDefault()};function Dropdown({items,text,icon,size="base",variant="buttonSecondary",title,caret=!0,placement="bottom","aria-label":ariaLabel,menuMaxHeight="200px",...rest}){const triggerAriaLabel=ariaLabel??(icon&&!text?title:void 0),isChoiceMenu=items.some(item=>void 0!==item.checked),[isOpen,setIsOpen]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(!1),[activeIndex,setActiveIndex]=(0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),listRef=(0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)([]),labelsRef=(0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)([]),{refs,floatingStyles,elements,context}=(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.we)({open:isOpen,onOpenChange:setIsOpen,middleware:[(0,_floating_ui_dom__WEBPACK_IMPORTED_MODULE_8__.cY)(10),(0,_floating_ui_dom__WEBPACK_IMPORTED_MODULE_8__.UU)(),(0,_floating_ui_dom__WEBPACK_IMPORTED_MODULE_8__.BN)(),(0,_floating_ui_dom__WEBPACK_IMPORTED_MODULE_8__.Ej)({apply({rects,elements}){elements.floating.style.minWidth=`${rects.reference.width}px`}})],placement,whileElementsMounted:_floating_ui_dom__WEBPACK_IMPORTED_MODULE_8__.ll}),{getReferenceProps,getFloatingProps,getItemProps}=(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.bv)([(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.kp)(context),(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.s9)(context),(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.It)(context,{role:"menu"}),(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.C1)(context,{listRef,activeIndex,onNavigate:setActiveIndex,loop:!0}),(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.lY)(context,{listRef:labelsRef,activeIndex,onMatch:setActiveIndex})]);return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(DropdownStyled,{...rest,children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(TriggerStyled,{type:"button",$variant:variant,$size:size,className:"trigger",title,ref:refs.setReference,"aria-label":triggerAriaLabel,...getReferenceProps({onKeyDown:ignoreHeldEnter}),children:[icon&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ButtonIcon,{$text:text,$size:size,children:icon}),text&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ButtonText,{className:"sc-trigger-text",children:text}),caret&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(Caret,{children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_icon_Icon_component__WEBPACK_IMPORTED_MODULE_6__.In,{name:"Dropdown-down"})})]}),isOpen&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.XF,{root:(0,_utils__WEBPACK_IMPORTED_MODULE_5__.iH)(elements.domReference),children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_9__.s3,{context,modal:!1,initialFocus:-1,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(DropdownMenuStyled,{className:"menu-item",$maxHeight:menuMaxHeight,ref:refs.setFloating,style:floatingStyles,...getFloatingProps(),children:items.map((item,index)=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(DropdownMenuItemStyled,{role:"none",className:"menu-item-label",$isActive:index===activeIndex,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(MenuItemButton,{type:"button",role:isChoiceMenu?"menuitemradio":"menuitem","aria-checked":item.checked,tabIndex:index===activeIndex?0:-1,"aria-current":item.selected?"page":void 0,ref:node=>{listRef.current[index]=node,labelsRef.current[index]=node?.textContent?.trim()??null},...getItemProps({onKeyDown:ignoreHeldEnter,onClick(event){item.onClick(event),setIsOpen(!1)}}),children:[isChoiceMenu&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(CheckSlot,{children:item.checked&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_icon_Icon_component__WEBPACK_IMPORTED_MODULE_6__.In,{name:"Check"})}),item.label]})},item.name??index))})})})]})}try{Dropdown.displayName="Dropdown",Dropdown.__docgenInfo={description:"A trigger that opens a short menu of actions or links, each item carrying its\nown `onClick`. Items can also be value choices (`checked`) for a toolbar or\nheader choice that applies at once; a value submitted with a form is a `Select`.",displayName:"Dropdown",props:{text:{defaultValue:null,description:"",name:"text",required:!1,type:{name:"string"}},size:{defaultValue:{value:"base"},description:"",name:"size",required:!1,type:{name:"string"}},variant:{defaultValue:{value:"buttonSecondary"},description:"",name:"variant",required:!1,type:{name:"string"}},title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},items:{defaultValue:null,description:"",name:"items",required:!0,type:{name:"Items"}},icon:{defaultValue:null,description:"",name:"icon",required:!1,type:{name:"Element"}},caret:{defaultValue:{value:"true"},description:"",name:"caret",required:!1,type:{name:"boolean"}},placement:{defaultValue:{value:"bottom"},description:"",name:"placement",required:!1,type:{name:"enum",value:[{value:'"top"'},{value:'"bottom"'},{value:'"left"'},{value:'"top-start"'},{value:'"top-end"'},{value:'"right"'},{value:'"right-start"'},{value:'"right-end"'},{value:'"bottom-end"'},{value:'"bottom-start"'},{value:'"left-start"'},{value:'"left-end"'}]}},"aria-label":{defaultValue:null,description:"Accessible name for the trigger. Set this when the trigger is icon-only\n(no visible `text`) so it still has a name; falls back to `title` in that\ncase.",name:"aria-label",required:!1,type:{name:"string"}},menuMaxHeight:{defaultValue:{value:"200px"},description:"Height past which the menu scrolls, `200px` by default. The menu renders\nin a portal, so a style on an ancestor of the Dropdown cannot reach it.",name:"menuMaxHeight",required:!1,type:{name:"MaxHeight<string | number>"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/dropdown/Dropdown.component.tsx#Dropdown"]={docgenInfo:Dropdown.__docgenInfo,name:"Dropdown",path:"src/lib/components/dropdown/Dropdown.component.tsx#Dropdown"})}catch(__react_docgen_typescript_loader_error){}},"./src/lib/components/modal/Modal.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),react__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/react/index.js"),react_dom__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/react-dom/index.js"),styled_components__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_spacing__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/spacing.tsx"),_style_theme__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/style/theme.ts"),_utils__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__("./src/lib/utils.ts"),_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__("./src/lib/components/buttonv2/Buttonv2.component.tsx"),_icon_Icon_component__WEBPACK_IMPORTED_MODULE_8__=__webpack_require__("./src/lib/components/icon/Icon.component.tsx"),_text_Text_component__WEBPACK_IMPORTED_MODULE_9__=__webpack_require__("./src/lib/components/text/Text.component.tsx"),_routes_Routes_component__WEBPACK_IMPORTED_MODULE_10__=__webpack_require__("./src/lib/components/routes/Routes.component.tsx"),_telemetry__WEBPACK_IMPORTED_MODULE_11__=__webpack_require__("./src/lib/telemetry.ts");const ModalContainer=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div.withConfig({componentId:"sc-modal"})`
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  height: 100%;
  width: 100%;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: ${_style_theme__WEBPACK_IMPORTED_MODULE_5__.fE.modal};
`,ModalContent=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  display: flex;
  flex-direction: column;
  background-color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_6__.sP)("backgroundLevel1")};
  color: ${(0,_utils__WEBPACK_IMPORTED_MODULE_6__.sP)("textPrimary")};
  border-radius: 5px;
  overflow: hidden;
  min-height: 150px;
  box-shadow: 0 3px 7px rgba(0, 0, 0, 0.3);
  max-height: calc(100vh - ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r24} - ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r24});
  max-width: 90vw;
`,ModalHeader=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  display: flex;
  padding: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16} ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16} ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16} ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r32};
  background-color: ${props=>props.theme.backgroundLevel3};
`,ModalBody=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  padding: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r32};
  flex-grow: 1;
  box-sizing: border-box;
  background-color: ${props=>props.theme.backgroundLevel4};
  overflow-y: auto;
  ${({$wide})=>$wide?styled_components__WEBPACK_IMPORTED_MODULE_3__.AH`
          min-width: min(480px, 90vw);
          overflow-x: auto;
        `:styled_components__WEBPACK_IMPORTED_MODULE_3__.AH`
          width: min(480px, 90vw);
          max-width: 100%;
        `}
`,ModalFooter=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  padding: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r16};
  background-color: ${props=>props.theme.backgroundLevel3};
`,ActionsLayout=styled_components__WEBPACK_IMPORTED_MODULE_3__.Ay.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${_spacing__WEBPACK_IMPORTED_MODULE_4__.YK.r8};
`,ActionButton=({action,variant})=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_7__.$n,{label:action.label,variant,icon:action.icon?(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_icon_Icon_component__WEBPACK_IMPORTED_MODULE_8__.In,{name:action.icon}):void 0,disabled:action.disabled,isLoading:action.isLoading,tooltip:action.tooltip,onClick:action.onClick}),reportModalAction=(opening,context,outcome)=>(0,_telemetry__WEBPACK_IMPORTED_MODULE_11__.um)("ui.modal_action",{...context.urlTemplate?{"url.template":context.urlTemplate}:{},...void 0!==context.confirmLabel?{"modal.confirm_label":context.confirmLabel}:{},"modal.outcome":outcome,"modal.duration_ms":Date.now()-opening.openedAt}),Modal=({isOpen,close,title,children,footer,actions,subTitle,wide,role="dialog",...rest})=>{const modalContainer=(0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(document.createElement("div")),labelId=(0,react__WEBPACK_IMPORTED_MODULE_1__.useId)(),descId=(0,react__WEBPACK_IMPORTED_MODULE_1__.useId)(),opening=(0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null),routePattern=(0,_routes_Routes_component__WEBPACK_IMPORTED_MODULE_10__.W0)(),context=(0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)({urlTemplate:routePattern});(0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(()=>{context.current={urlTemplate:routePattern,confirmLabel:actions?.confirm.label}}),(0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{if(!isOpen)return;const current={openedAt:Date.now(),confirmsRunning:0,succeeded:!1};return opening.current=current,()=>{opening.current=null,current.succeeded||0!==current.confirmsRunning||reportModalAction(current,context.current,"closed")}},[isOpen]);const onConfirm=actions?.confirm.onClick,confirmAndReport=(0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(()=>{const confirmedOn=context.current,result=onConfirm?.(),current=opening.current;current&&(0,_telemetry__WEBPACK_IMPORTED_MODULE_11__.$X)(result)&&(current.confirmsRunning++,Promise.resolve(result).then(()=>{current.confirmsRunning--,current.succeeded||(current.succeeded=!0,reportModalAction(current,confirmedOn,"success"))},()=>{current.confirmsRunning--,reportModalAction(current,confirmedOn,"failure")}))},[onConfirm]);return(0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(()=>{if(!isOpen)return;const host=modalContainer.current;return document.body?.append(host),()=>{host.remove()}},[isOpen]),(0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{isOpen&&(modalContainer.current.setAttribute("tabindex","0"),modalContainer.current.focus())},[isOpen]),(0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{if(!isOpen)return;const handleEsc=event=>{"Escape"===event.key&&close?.()};return document.addEventListener("keydown",handleEsc),()=>{document.removeEventListener("keydown",handleEsc)}},[isOpen,close]),isOpen?(0,react_dom__WEBPACK_IMPORTED_MODULE_2__.createPortal)((0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ModalContainer,{role,"aria-modal":"true","aria-labelledby":labelId,"aria-describedby":descId,...rest,children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(ModalContent,{className:"sc-modal-content",children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ModalHeader,{className:"sc-modal-header",children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_spacing__WEBPACK_IMPORTED_MODULE_4__.B_,{style:{flex:1},children:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_text_Text_component__WEBPACK_IMPORTED_MODULE_9__.EY,{variant:"Larger",id:labelId,children:title}),close?(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_buttonv2_Buttonv2_component__WEBPACK_IMPORTED_MODULE_7__.$n,{icon:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_icon_Icon_component__WEBPACK_IMPORTED_MODULE_8__.In,{name:"Close"}),onClick:close,tooltip:{overlay:"Close modal"}}):(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment,{children:subTitle})]})}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ModalBody,{className:"sc-modal-body",id:descId,$wide:wide,children}),(actions||footer)&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ModalFooter,{className:"sc-modal-footer",children:actions?(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(ActionsLayout,{children:[actions.extra&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ActionButton,{action:actions.extra,variant:"secondary"}),actions.cancel&&(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ActionButton,{action:{...actions.cancel,label:actions.cancel.label??"Cancel"},variant:"outline"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ActionButton,{action:{...actions.confirm,onClick:confirmAndReport},variant:actions.confirm.variant??"primary"})]}):footer})]})}),modalContainer.current):null};try{Modal.displayName="Modal",Modal.__docgenInfo={description:"A dialog centered over the page that takes focus and blocks the content\nbehind it, for a decision the user has to settle before going on. Reserve it\nfor work that genuinely interrupts: secondary work that belongs alongside\nthe page is a Drawer, and a message needing no answer is a Toast.",displayName:"Modal",props:{isOpen:{defaultValue:null,description:"",name:"isOpen",required:!0,type:{name:"boolean"}},title:{defaultValue:null,description:'Modal title — always a short text string that mirrors the verb of the\naction that opened the modal (a "Delete node" button opens a modal\ntitled "Delete node?"). The string is used as the accessible name\n(`aria-labelledby`); non-string content breaks screen-reader\nannouncement.',name:"title",required:!0,type:{name:"string | number | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | null | undefined"}},subTitle:{defaultValue:null,description:"",name:"subTitle",required:!1,type:{name:"ReactNode"}},wide:{defaultValue:null,description:"When true, the modal sizes to its content (up to 90vw) instead of\ncapping body content at 480px. Use for tables, complex forms, or any\ncontent that needs more horizontal space.",name:"wide",required:!1,type:{name:"boolean"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}},footer:{defaultValue:null,description:"Free-form footer content. Required on this branch — a modal must expose a\nfooter, so callers not using `actions` have to provide one here.\n@deprecated Use `actions` instead. `footer` accepts arbitrary content\nand bypasses the documented stack/alignment guideline; it will be\nremoved in a future major release.",name:"footer",required:!1,type:{name:"ReactNode"}},actions:{defaultValue:null,description:"Structured footer actions (preferred over `footer`).",name:"actions",required:!1,type:{name:"ModalActions"}},role:{defaultValue:{value:"dialog"},description:"",name:"role",required:!1,type:{name:"enum",value:[{value:'"alertdialog"'},{value:'"dialog"'}]}},close:{defaultValue:null,description:"",name:"close",required:!1,type:{name:"(() => void)"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/modal/Modal.component.tsx#Modal"]={docgenInfo:Modal.__docgenInfo,name:"Modal",path:"src/lib/components/modal/Modal.component.tsx#Modal"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["a",0,Modal])},"./stories/controls.ts"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var _src_lib_components_icon_Icon_component__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./src/lib/components/icon/iconTable.ts");const placementOptions=["top","bottom","left","top-start","top-end","right","right-start","right-end","bottom-end","bottom-start","left-start","left-end"],iconArgType={control:{type:"select"},options:Object.keys(_src_lib_components_icon_Icon_component__WEBPACK_IMPORTED_MODULE_0__._),description:"Icon to display with the component",table:{type:{summary:"Element"}}};__webpack_require__.d(__webpack_exports__,["Yp",0,iconArgType,"bP",0,["smaller","small","base","large","larger"],"tg",0,{control:{type:"radio"},options:["en","fr"],description:"Set language for the component"},"vI",0,["buttonPrimary","buttonSecondary","buttonDelete","backgroundLevel1"],"wo",0,placementOptions])}}]);
//# sourceMappingURL=4162.3e6d2ee1.iframe.bundle.js.map