"use strict";(globalThis.webpackChunk_scality_core_ui||=[]).push([[56324],{"./stories/breadcrumb.stories.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.r(__webpack_exports__);var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),_src_lib_components_breadcrumb_Breadcrumb_component__WEBPACK_IMPORTED_MODULE_2__=(__webpack_require__("./node_modules/react/index.js"),__webpack_require__("./src/lib/components/breadcrumb/Breadcrumb.component.tsx")),_common__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./stories/common.tsx");const __WEBPACK_DEFAULT_EXPORT__={title:"Components/Navigation/Breadcrumb",component:_src_lib_components_breadcrumb_Breadcrumb_component__WEBPACK_IMPORTED_MODULE_2__.Q,decorators:[story=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_common__WEBPACK_IMPORTED_MODULE_3__.mO,{style:{minHeigth:"10vh"},children:story()})],argTypes:{paths:{control:!1}}},Default={args:{paths:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a",{href:"home",children:"home"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a",{href:"cluster",children:"cluster_1"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a",{href:"node",title:"node",children:"node"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label",{children:"volumes"})]}},longNameBreadCrumb={args:{paths:[(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a",{href:"home",children:"home"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a",{href:"cluster",children:"cluster_1"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("a",{href:"node",title:"node_longlonglonglonglonglonglonglonglonglonglong",children:"node_longlonglonglonglonglonglonglonglonglonglong"}),(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label",{children:"volumes"})]}};Default.parameters={...Default.parameters,docs:{...Default.parameters?.docs,source:{originalSource:'{\n  args: {\n    paths: [<a href="home">home</a>, <a href="cluster">cluster_1</a>, <a href="node" title={\'node\'}>\n        node\n      </a>, <label>volumes</label>]\n  }\n}',...Default.parameters?.docs?.source}}},longNameBreadCrumb.parameters={...longNameBreadCrumb.parameters,docs:{...longNameBreadCrumb.parameters?.docs,source:{originalSource:'{\n  args: {\n    paths: [<a href="home">home</a>, <a href="cluster">cluster_1</a>, <a href="node" title={\'node_longlonglonglonglonglonglonglonglonglonglong\'}>\n        node_longlonglonglonglonglonglonglonglonglonglong\n      </a>, <label>volumes</label>]\n  }\n}',...longNameBreadCrumb.parameters?.docs?.source}}};try{Breadcrumb.displayName="Breadcrumb",Breadcrumb.__docgenInfo={description:"The trail back up from where the user is, showing a position in a hierarchy\nrather than switching between peers — that is Tabs. Pass each level as an\nelement of `paths`; the last is styled as the current page, in the plain text\ncolour and without the hover underline the others carry. The last item is\nalso exposed to assistive technology as the current page.",displayName:"Breadcrumb",props:{paths:{defaultValue:{value:"[]"},description:"",name:"paths",required:!1,type:{name:"Element[]"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["stories/breadcrumb.stories.tsx#Breadcrumb"]={docgenInfo:Breadcrumb.__docgenInfo,name:"Breadcrumb",path:"stories/breadcrumb.stories.tsx#Breadcrumb"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["Default",0,Default,"__namedExportsOrder",0,["Default","longNameBreadCrumb"],"default",0,__WEBPACK_DEFAULT_EXPORT__,"longNameBreadCrumb",0,longNameBreadCrumb])},"./src/lib/components/breadcrumb/Breadcrumb.component.tsx"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/react/jsx-runtime.js"),polished__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/polished/dist/polished.esm.js"),styled_components__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__("./node_modules/styled-components/dist/styled-components.browser.esm.js"),_spacing__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__("./src/lib/spacing.tsx"),_style_theme__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__("./src/lib/style/theme.ts"),_icon_Icon_component__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__("./src/lib/components/icon/Icon.component.tsx");const BreadcrumbContainer=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.ol.withConfig({componentId:"sc-breadcrumb"})`
  display: flex;
  list-style-type: none;
  padding-left: 0;
  margin: 0;
  overflow-y: auto;
`,BreadcrumbItem=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.li`
  box-sizing: border-box;
  height: 100%;
  font-size: ${_style_theme__WEBPACK_IMPORTED_MODULE_4__.J.larger};
  ${(0,polished__WEBPACK_IMPORTED_MODULE_1__.gO)("250px")}
  min-width: 3rem;

  ${props=>{const{textPrimary,selectedActive,textLink}=props.theme;return props.$active?styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
        * {
          text-decoration: none;
          color: ${textPrimary};
        }
        color: ${textPrimary};
      `:styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
      * {
        text-decoration: none;
        color: ${textLink};
      }
      color: ${textLink};
      border-bottom: 2px solid transparent;
      &:hover {
        * {
          color: ${selectedActive};
        }
        color: ${selectedActive};
        border-bottom: 2px solid ${selectedActive};
      }
    `}}
`,BreadcrumbSeparator=styled_components__WEBPACK_IMPORTED_MODULE_2__.Ay.li`
  ${props=>styled_components__WEBPACK_IMPORTED_MODULE_2__.AH`
    color: ${props.theme.textPrimary};
    padding: ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r4} ${_spacing__WEBPACK_IMPORTED_MODULE_3__.YK.r8};
    display: flex;
    align-items: center;
    font-size: ${_style_theme__WEBPACK_IMPORTED_MODULE_4__.J.small};
  `}
`,Breadcrumb=({paths=[],...rest})=>{const lastIndex=paths.length-1,breadcrumbItems=paths.map((item,index)=>(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(BreadcrumbItem,{className:"sc-breadcrumb_item",$active:index===lastIndex,"aria-current":index===lastIndex?"page":void 0,children:item},`sc-breadcrumb_item_${index}`)).reduce((lastIndex=>(acc,item,index)=>index<lastIndex?[...acc,item,(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(BreadcrumbSeparator,{className:"sc-breadcrumb_separator",children:(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_icon_Icon_component__WEBPACK_IMPORTED_MODULE_5__.In,{name:"Chevron-right"})},`sc-breadcrumb_separator_${index}`)]:[...acc,item])(lastIndex),[]);return(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(BreadcrumbContainer,{...rest,children:breadcrumbItems})};try{Breadcrumb.displayName="Breadcrumb",Breadcrumb.__docgenInfo={description:"The trail back up from where the user is, showing a position in a hierarchy\nrather than switching between peers — that is Tabs. Pass each level as an\nelement of `paths`; the last is styled as the current page, in the plain text\ncolour and without the hover underline the others carry. The last item is\nalso exposed to assistive technology as the current page.",displayName:"Breadcrumb",props:{paths:{defaultValue:{value:"[]"},description:"",name:"paths",required:!1,type:{name:"Element[]"}},className:{defaultValue:null,description:"",name:"className",required:!1,type:{name:"string"}}}},"undefined"!=typeof STORYBOOK_REACT_CLASSES&&(STORYBOOK_REACT_CLASSES["src/lib/components/breadcrumb/Breadcrumb.component.tsx#Breadcrumb"]={docgenInfo:Breadcrumb.__docgenInfo,name:"Breadcrumb",path:"src/lib/components/breadcrumb/Breadcrumb.component.tsx#Breadcrumb"})}catch(__react_docgen_typescript_loader_error){}__webpack_require__.d(__webpack_exports__,["Q",0,Breadcrumb])}}]);
//# sourceMappingURL=breadcrumb-stories.67364012.iframe.bundle.js.map