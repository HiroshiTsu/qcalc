# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,291、ページの関数の一番上の関数 1,547、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21962 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29561 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28670 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23335 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21706 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4890 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26530 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24752 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15562 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32951 | 202 | settings | 0520-settings.js |
| liquidPaint | 20792 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23972 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8463 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31229 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19786 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12805 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18125 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15785 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18882 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20584 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30261 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28276 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25057 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30987 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16348 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10669 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15309 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15065 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13441 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20258 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10817 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1365 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2355 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26760 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1263 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10196 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1372 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1861 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2096 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25229 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7620 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2320 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25357 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28549 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1369 | 45 | 2 | keepLine, releaseKept |
| histSel | 1345 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1374 | 7 | 2 | liveCell, liveCellOff |
| page | 1656 | 7 | 2 | setPage, settingsChanged |
| sugData | 11694 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34919 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1345 | 4 | 2 | closeNews, showNews |
| fromBand | 1375 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4867 | 3 | 2 | commit, commitWork |
| stopping | 4867 | 3 | 2 | commit, commitWork |
| skinTip | 34984 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1345 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1374 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1445 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1345 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1373 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4867 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11156 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11694 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11694 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33736 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 45 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2922 | 11 | 1 | startEngine |
| ansNos | 1280 | 8 | 1 | setAnsNos |
| PRO | 856 | 6 | 1 | proChanged |
| keysFolded | 1905 | 6 | 1 | foldKeys |
| dualKeys | 1861 | 5 | 1 | applyDualKeys |
| histTouching | 1388 | 4 | 1 | histTouchEnd |
| rpnKeys | 1814 | 4 | 1 | buildKeypad |
| digitsSeen | 25977 | 4 | 1 | digitsMark |
| histReveal | 1378 | 3 | 1 | revealHistLine |
| pinch | 1505 | 3 | 1 | bindPinch |
| olderJob | 7620 | 3 | 1 | renderHistory |
| engineName | 33252 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1347 | 2 | 1 | memOp |
| liveRes | 1373 | 2 | 1 | showPreview |
| progEl | 2033 | 2 | 1 | progBand |
| previewTimer | 2922 | 2 | 1 | exprChanged |
| busyTimer | 4867 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 547 | 1 | — | 0040-settings.js |
| clampText | 548 | 1 | — | 0040-settings.js |
| textFactor | 549 | 1 | — | 0040-settings.js |
| textScale | 550 | 1 | — | 0040-settings.js |
| histScale | 551 | 1 | — | 0040-settings.js |
| wrapMode | 559 | 1 | — | 0040-settings.js |
| wrapChars | 560 | 1 | — | 0040-settings.js |
| applyWrap | 561 | 5 | — | 0040-settings.js |
| applyTextSize | 570 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 586 | 5 | refitT | 0040-settings.js |
| setTextFactor | 593 | 8 | — | 0040-settings.js |
| saveSettings | 634 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 654 | 4 | — | 0050-number-format.js |
| localeFormat | 661 | 11 | — | 0050-number-format.js |
| groupLike | 679 | 14 | — | 0050-number-format.js |
| applyNumFmt | 694 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 713 | 13 | — | 0050-number-format.js |
| isDigit | 726 | 1 | — | 0050-number-format.js |
| ungroupDots | 732 | 4 | — | 0050-number-format.js |
| toInternal | 736 | 10 | — | 0050-number-format.js |
| toDisplay | 747 | 8 | — | 0050-number-format.js |
| mathSource | 758 | 13 | — | 0050-number-format.js |
| commaMath | 772 | 17 | — | 0050-number-format.js |
| decSign | 790 | 1 | — | 0050-number-format.js |
| digitSpaces | 798 | 19 | — | 0050-number-format.js |
| formatProblem | 818 | 26 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 857 | 8 | — | 0060-pro.js |
| proOffered | 865 | 1 | — | 0060-pro.js |
| hasPro | 866 | 1 | — | 0060-pro.js |
| proGate | 937 | 6 | — | 0060-pro.js |
| maxPrecision | 943 | 1 | — | 0060-pro.js |
| try3dLeft | 953 | 4 | — | 0060-pro.js |
| can3d | 957 | 1 | — | 0060-pro.js |
| may3d | 959 | 1 | — | 0060-pro.js |
| open3dOk | 961 | 6 | — | 0060-pro.js |
| startTry3d | 967 | 6 | — | 0060-pro.js |
| endTry3d | 974 | 7 | — | 0060-pro.js |
| showTry3d | 981 | 1 | — | 0060-pro.js |
| trycadLeft | 986 | 1 | — | 0060-pro.js |
| trycadMark | 990 | 1 | — | 0060-pro.js |
| trycadWasOn | 991 | 1 | — | 0060-pro.js |
| cadOk | 992 | 12 | — | 0060-pro.js |
| endTrycad | 1004 | 6 | — | 0060-pro.js |
| left3d | 1012 | 6 | — | 0060-pro.js |
| reviewApi | 1042 | 4 | — | 0060-pro.js |
| reviewRec | 1046 | 1 | — | 0060-pro.js |
| installTime | 1054 | 6 | — | 0060-pro.js |
| reviewWhy | 1061 | 17 | — | 0060-pro.js |
| reviewMoment | 1079 | 6 | — | 0060-pro.js |
| askReview | 1085 | 6 | — | 0060-pro.js |
| reviewNote | 1091 | 1 | — | 0060-pro.js |
| noteUse | 1097 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1102 | 8 | — | 0060-pro.js |
| reviewDone | 1111 | 7 | — | 0060-pro.js |
| decimalsOnly | 1125 | 1 | — | 0060-pro.js |
| optsFor | 1126 | 4 | — | 0060-pro.js |
| addNotes | 1133 | 4 | — | 0060-pro.js |
| exactBeside | 1140 | 4 | — | 0060-pro.js |
| plainerForms | 1144 | 16 | — | 0060-pro.js |
| engineOpts | 1160 | 7 | — | 0060-pro.js |
| timeLimit | 1170 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1188 | 14 | — | 0070-history.js |
| histLineCheck | 1228 | 16 | — | 0070-history.js |
| validAnsNo | 1244 | 1 | — | 0070-history.js |
| histNoOf | 1262 | 1 | — | 0070-history.js |
| numberLines | 1265 | 6 | histNo | 0070-history.js |
| ansSkip | 1279 | 1 | — | 0070-history.js |
| setAnsNos | 1288 | 4 | ansNos | 0070-history.js |
| ansOf | 1294 | 13 | — | 0070-history.js |
| ansFollowHistory | 1309 | 12 | — | 0070-history.js |
| ansNowIndex | 1322 | 6 | — | 0070-history.js |
| saveHistoryNow | 1335 | 1 | — | 0070-history.js |
| trimHistory | 1338 | 6 | — | 0070-history.js |
| clip | 1350 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1399 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1405 | 1 | — | 0080-elements-1.js |
| histUser | 1406 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1407 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1433 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1448 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1459 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1481 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1487 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1506 | 1 | — | 0080-elements-1.js |
| pinchApply | 1509 | 9 | — | 0080-elements-1.js |
| freezeLong | 1522 | 9 | — | 0080-elements-1.js |
| thawLong | 1531 | 1 | — | 0080-elements-1.js |
| bindPinch | 1532 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1642 | 1 | — | 0080-elements-1.js |
| makeKey | 1681 | 44 | — | 0080-elements-1.js |
| bindPress | 1728 | 26 | — | 0080-elements-1.js |
| openVarPop | 1757 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1771 | 1 | — | 0080-elements-1.js |
| symPage | 1775 | 22 | — | 0080-elements-1.js |
| symFields | 1798 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1815 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1863 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1886 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1887 | 12 | — | 0080-elements-1.js |
| foldKeys | 1906 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1922 | 35 | — | 0080-elements-1.js |
| setPage | 1957 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1970 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1983 | 9 | — | 0080-elements-1.js |
| progOn | 2003 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2004 | 4 | — | 0080-elements-1.js |
| progType | 2009 | 7 | — | 0080-elements-1.js |
| progInt | 2017 | 5 | — | 0080-elements-1.js |
| progParts | 2022 | 11 | — | 0080-elements-1.js |
| progBand | 2034 | 10 | progEl | 0080-elements-1.js |
| progSave | 2044 | 1 | — | 0080-elements-1.js |
| rpnClean | 2060 | 9 | — | 0080-elements-1.js |
| rpnItem | 2070 | 8 | — | 0080-elements-1.js |
| rpnLine | 2079 | 1 | — | 0080-elements-1.js |
| rpnFill | 2081 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2088 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2095 | 1 | — | 0080-elements-1.js |
| rpnSave | 2097 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2098 | 1 | — | 0080-elements-1.js |
| rpnKey | 2102 | 7 | — | 0080-elements-1.js |
| rpnArg | 2112 | 14 | — | 0080-elements-1.js |
| rpnWork | 2129 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2139 | 1 | — | 0080-elements-1.js |
| rpnTake | 2140 | 15 | — | 0080-elements-1.js |
| rpnOp | 2155 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2180 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2191 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2202 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2208 | 7 | — | 0080-elements-1.js |
| rpnShown | 2219 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2232 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2263 | 6 | — | 0080-elements-1.js |
| progRefresh | 2270 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2275 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2321 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2326 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2344 | 8 | — | 0080-elements-1.js |
| tgt | 2356 | 1 | — | 0080-elements-1.js |
| targetChanged | 2357 | 1 | — | 0080-elements-1.js |
| boxSelected | 2359 | 1 | — | 0080-elements-1.js |
| insert | 2360 | 32 | — | 0080-elements-1.js |
| naturalKey | 2397 | 17 | — | 0080-elements-1.js |
| naturalMove | 2416 | 11 | — | 0080-elements-1.js |
| mlOn | 2434 | 1 | — | 0080-elements-1.js |
| mlLoad | 2435 | 10 | — | 0080-elements-1.js |
| mlSetup | 2446 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2475 | 1 | — | 0080-elements-1.js |
| mlFromField | 2478 | 12 | — | 0080-elements-1.js |
| mlChanged | 2491 | 12 | — | 0080-elements-1.js |
| mlTidy | 2506 | 5 | — | 0080-elements-1.js |
| mlWords | 2512 | 5 | — | 0080-elements-1.js |
| mlTeX | 2522 | 15 | — | 0080-elements-1.js |
| mlInsert | 2538 | 11 | — | 0080-elements-1.js |
| mlAction | 2550 | 9 | — | 0080-elements-1.js |
| action | 2559 | 88 | — | 0080-elements-1.js |
| toggleKeyboard | 2648 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2766 | 14 | — | 0080-elements-1.js |
| autosize | 2780 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2802 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2809 | 15 | — | 0080-elements-1.js |
| revealX | 2824 | 15 | — | 0080-elements-1.js |
| focusExpr | 2839 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2857 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2889 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2905 | 7 | — | 0090-elements-2.js |
| normalizeField | 2912 | 7 | — | 0090-elements-2.js |
| noteField | 2929 | 9 | — | 0090-elements-2.js |
| stepField | 2938 | 13 | — | 0090-elements-2.js |
| syncTyping | 2953 | 1 | — | 0090-elements-2.js |
| exprChanged | 2954 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2975 | 1 | — | 0090-elements-2.js |
| updateMathView | 2979 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3009 | 8 | — | 0090-elements-2.js |
| mathMarks | 3020 | 9 | — | 0090-elements-2.js |
| naturalSource | 3032 | 8 | — | 0090-elements-2.js |
| revealAt | 3040 | 10 | — | 0090-elements-2.js |
| revealIn | 3051 | 5 | — | 0090-elements-2.js |
| inputNotes | 3085 | 72 | — | 0090-elements-2.js |
| withNotes | 3158 | 10 | — | 0090-elements-2.js |
| previewFor | 3170 | 25 | — | 0090-elements-2.js |
| runPreview | 3195 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3232 | 16 | — | 0090-elements-2.js |
| shownText | 3249 | 6 | — | 0090-elements-2.js |
| displayResult | 3255 | 6 | — | 0090-elements-2.js |
| copyResultText | 3263 | 5 | — | 0090-elements-2.js |
| latexOf | 3271 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3305 | 20 | — | 0090-elements-2.js |
| ungroupText | 3327 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3333 | 4 | — | 0090-elements-2.js |
| resultText | 3337 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3348 | 40 | — | 0090-elements-2.js |
| supText | 3401 | 1 | — | 0090-elements-2.js |
| topApprox | 3403 | 13 | — | 0090-elements-2.js |
| resultLines | 3417 | 7 | — | 0090-elements-2.js |
| hasUnits | 3425 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3430 | 7 | — | 0090-elements-2.js |
| numberNodes | 3440 | 41 | — | 0090-elements-2.js |
| plainInto | 3482 | 13 | — | 0090-elements-2.js |
| groupText | 3501 | 14 | — | 0090-elements-2.js |
| mathWords | 3519 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3583 | 8 | — | 0090-elements-2.js |
| mjLoad | 3597 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3617 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3654 | 7 | — | 0090-elements-2.js |
| showResult | 3661 | 20 | — | 0090-elements-2.js |
| fitLines | 3683 | 27 | — | 0090-elements-2.js |
| mathResult | 3716 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3856 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3857 | 6 | — | 0090-elements-2.js |
| endsOpen | 3864 | 1 | — | 0090-elements-2.js |
| localMessage | 3865 | 13 | — | 0090-elements-2.js |
| sayable | 3886 | 1 | — | 0090-elements-2.js |
| POLE | 3887 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3888 | 1 | — | 0090-elements-2.js |
| typedCall | 3890 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3901 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3914 | 1 | — | 0100-giac-1.js |
| casKind | 3915 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3934 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3946 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3956 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3966 | 10 | — | 0100-giac-1.js |
| casHint | 3978 | 13 | — | 0100-giac-1.js |
| casLoad | 3994 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3998 | 9 | — | 0100-giac-1.js |
| casFailText | 4009 | 1 | — | 0100-giac-1.js |
| casPlain | 4016 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4017 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4022 | 6 | — | 0100-giac-1.js |
| casSame | 4029 | 5 | — | 0100-giac-1.js |
| casNum | 4050 | 6 | — | 0100-giac-1.js |
| casClose | 4058 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4063 | 1 | — | 0100-giac-1.js |
| listOf | 4064 | 1 | — | 0100-giac-1.js |
| casCheck | 4065 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4173 | 5 | — | 0100-giac-1.js |
| casDefinite | 4183 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4235 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4267 | 23 | — | 0100-giac-1.js |
| topSplit | 4291 | 9 | — | 0100-giac-1.js |
| casAngled | 4306 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4312 | 12 | — | 0100-giac-1.js |
| casTry | 4324 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4459 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4478 | 65 | — | 0100-giac-1.js |
| topArgs | 4544 | 10 | — | 0100-giac-1.js |
| engineForm | 4558 | 77 | — | 0100-giac-1.js |
| exactAgain | 4646 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4657 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4694 | 15 | — | 0100-giac-1.js |
| quantityName | 4709 | 1 | — | 0100-giac-1.js |
| dimText | 4711 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4723 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4728 | 25 | — | 0100-giac-1.js |
| showPreview | 4761 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4773 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4774 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4775 | 36 | — | 0100-giac-1.js |
| inchHint | 4814 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4825 | 1 | — | 0100-giac-1.js |
| symbolNote | 4828 | 20 | — | 0100-giac-1.js |
| inchNote | 4848 | 11 | — | 0100-giac-1.js |
| cutMessage | 4860 | 6 | — | 0100-giac-1.js |
| commit | 4878 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4890 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5155 | 1 | — | 0100-giac-1.js |
| keptStale | 5156 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5158 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5162 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5169 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5213 | 19 | — | 0100-giac-1.js |
| releaseKept | 5234 | 31 | kept | 0100-giac-1.js |
| keptCut | 5270 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5318 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5341 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5351 | 16 | — | 0100-giac-1.js |
| definitionMade | 5367 | 27 | — | 0100-giac-1.js |
| setInput | 5394 | 8 | — | 0100-giac-1.js |
| ansResolved | 5408 | 13 | — | 0110-giac-2.js |
| ansAgain | 5426 | 22 | ansLater | 0110-giac-2.js |
| announce | 5471 | 7 | — | 0110-giac-2.js |
| formBoxes | 5504 | 1 | — | 0110-giac-2.js |
| cfRow | 5506 | 1 | — | 0110-giac-2.js |
| cfCol | 5507 | 1 | — | 0110-giac-2.js |
| cfOp | 5508 | 1 | — | 0110-giac-2.js |
| cfBig | 5509 | 1 | — | 0110-giac-2.js |
| cfT | 5510 | 1 | — | 0110-giac-2.js |
| cfLbl | 5511 | 1 | — | 0110-giac-2.js |
| textWidth | 5611 | 1 | — | 0110-giac-2.js |
| cfTeX | 5613 | 1 | — | 0110-giac-2.js |
| renderTeX | 5614 | 4 | — | 0110-giac-2.js |
| scanBox | 5622 | 11 | — | 0110-giac-2.js |
| boxText | 5634 | 5 | — | 0110-giac-2.js |
| isName | 5639 | 1 | — | 0110-giac-2.js |
| asUnknown | 5642 | 5 | — | 0110-giac-2.js |
| formUnknown | 5650 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5652 | 9 | — | 0110-giac-2.js |
| formVar | 5662 | 5 | — | 0110-giac-2.js |
| formValue | 5667 | 10 | — | 0110-giac-2.js |
| eqNames | 5678 | 4 | — | 0110-giac-2.js |
| countEq | 5682 | 1 | — | 0110-giac-2.js |
| formProblems | 5684 | 36 | — | 0110-giac-2.js |
| formMissing | 5721 | 9 | — | 0110-giac-2.js |
| openForm | 5731 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5852 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5914 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5938 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5988 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5992 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6027 | 7 | — | 0110-giac-2.js |
| showCellPos | 6034 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6039 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6067 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6077 | 1 | — | 0110-giac-2.js |
| buildEquations | 6078 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6112 | 2 | — | 0110-giac-2.js |
| removeEquation | 6114 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6125 | 6 | — | 0110-giac-2.js |
| eqSide | 6132 | 5 | — | 0110-giac-2.js |
| solveExpr | 6137 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6151 | 4 | — | 0110-giac-2.js |
| closeForm | 6155 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6167 | 4 | — | 0110-giac-2.js |
| focusBox | 6174 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6183 | 11 | — | 0110-giac-2.js |
| formEnter | 6197 | 17 | — | 0110-giac-2.js |
| formChanged | 6214 | 63 | — | 0110-giac-2.js |
| revealResult | 6281 | 14 | — | 0110-giac-2.js |
| formInsert | 6296 | 17 | — | 0110-giac-2.js |
| formCalculate | 6313 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6338 | 8 | — | 0110-giac-2.js |
| formRestore | 6346 | 8 | — | 0110-giac-2.js |
| formRemember | 6355 | 19 | — | 0110-giac-2.js |
| keepDraft | 6377 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6382 | 5 | — | 0110-giac-2.js |
| formStep | 6388 | 14 | — | 0110-giac-2.js |
| formClear | 6402 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6413 | 23 | — | 0110-giac-2.js |
| matrixCells | 6437 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6447 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6460 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6477 | 7 | — | 0110-giac-2.js |
| pasteValue | 6486 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6494 | 10 | — | 0110-giac-2.js |
| pastedValues | 6505 | 11 | — | 0110-giac-2.js |
| pasteText | 6518 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6524 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6591 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6600 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6629 | 27 | — | 0110-giac-2.js |
| parseBlock | 6656 | 17 | — | 0110-giac-2.js |
| formPaste | 6673 | 42 | — | 0110-giac-2.js |
| splitTop | 6717 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6728 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6771 | 8 | — | 0110-giac-2.js |
| hasX | 6785 | 1 | — | 0110-giac-2.js |
| hasVar | 6786 | 1 | — | 0110-giac-2.js |
| r6 | 6787 | 1 | — | 0110-giac-2.js |
| eqVars | 6788 | 4 | — | 0110-giac-2.js |
| formGraphable | 6792 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6812 | 11 | — | 0110-giac-2.js |
| around | 6823 | 1 | — | 0110-giac-2.js |
| pairText | 6824 | 1 | — | 0110-giac-2.js |
| formGraph | 6825 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6909 | 11 | — | 0120-giac-3.js |
| plotSystem | 6921 | 15 | — | 0120-giac-3.js |
| matrixRows | 6947 | 15 | — | 0120-giac-3.js |
| graphRoute | 6962 | 32 | — | 0120-giac-3.js |
| graphOf | 6994 | 23 | — | 0120-giac-3.js |
| graphLabel | 7018 | 2 | — | 0120-giac-3.js |
| plottable | 7025 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7034 | 1 | — | 0120-giac-3.js |
| beforeClose | 7036 | 4 | — | 0120-giac-3.js |
| selectBox | 7042 | 17 | — | 0120-giac-3.js |
| firstPart | 7061 | 5 | — | 0120-giac-3.js |
| referenceParts | 7077 | 5 | — | 0120-giac-3.js |
| referenceText | 7082 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7083 | 1 | — | 0120-giac-3.js |
| lineRefs | 7084 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7085 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7107 | 18 | — | 0120-giac-3.js |
| insertText | 7128 | 7 | — | 0120-giac-3.js |
| wrapValue | 7135 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7149 | 7 | — | 0120-giac-3.js |
| roundHowText | 7157 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7163 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7188 | 4 | — | 0120-giac-3.js |
| halfUlp | 7193 | 5 | — | 0120-giac-3.js |
| applyUnc | 7200 | 10 | — | 0120-giac-3.js |
| settlePM | 7214 | 1 | — | 0120-giac-3.js |
| settleUnc | 7219 | 21 | — | 0120-giac-3.js |
| pmRight | 7258 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7259 | 1 | — | 0120-giac-3.js |
| lossKind | 7260 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7275 | 1 | — | 0120-giac-3.js |
| lossFound | 7278 | 17 | — | 0120-giac-3.js |
| settleLoss | 7297 | 31 | — | 0120-giac-3.js |
| lossPreview | 7330 | 6 | — | 0120-giac-3.js |
| decParts | 7338 | 6 | — | 0120-giac-3.js |
| sigDigits | 7345 | 1 | — | 0120-giac-3.js |
| roundSig | 7347 | 12 | — | 0120-giac-3.js |
| decAgree | 7360 | 7 | — | 0120-giac-3.js |
| curPrecision | 7368 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7372 | 1 | — | 0120-giac-3.js |
| ansBack | 7388 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7407 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7410 | 1 | — | 0120-giac-3.js |
| bigTried | 7411 | 1 | — | 0120-giac-3.js |
| hpGet | 7412 | 1 | — | 0120-giac-3.js |
| selUnc | 7416 | 5 | — | 0120-giac-3.js |
| lineUsable | 7422 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7424 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7428 | 5 | — | 0120-giac-3.js |
| refApprox | 7434 | 10 | — | 0120-giac-3.js |
| refineRefs | 7448 | 30 | — | 0120-giac-3.js |
| lineAgain | 7483 | 1 | — | 0120-giac-3.js |
| bigExact | 7484 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7526 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7538 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7544 | 4 | — | 0120-giac-3.js |
| insertResult | 7549 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7587 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7596 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7598 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7604 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7605 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7613 | 1 | — | 0120-giac-3.js |
| renderHistory | 7621 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7660 | 4 | — | 0120-giac-3.js |
| drawOlder | 7664 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7679 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7683 | 12 | — | 0120-giac-3.js |
| historyItem | 7696 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7759 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7785 | 16 | — | 0120-giac-3.js |
| oneItems | 7806 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7807 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7808 | 11 | — | 0120-giac-3.js |
| oneLines | 7819 | 14 | — | 0120-giac-3.js |
| edgeFade | 7835 | 6 | — | 0120-giac-3.js |
| fadeSel | 7845 | 1 | — | 0120-giac-3.js |
| fadesIn | 7846 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7859 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7868 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7894 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7945 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7946 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7954 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7988 | 89 | — | 0120-giac-3.js |
| functionOfX | 8080 | 8 | — | 0120-giac-3.js |
| outerParens | 8089 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8108 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8167 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8177 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8187 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8200 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8204 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8216 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8227 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8230 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8250 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8256 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8257 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8264 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8291 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8311 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8421 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8463 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8652 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8717 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8749 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8769 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9881 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9893 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9916 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9919 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9923 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9940 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9941 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9953 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9964 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10026 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10065 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10180 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10222 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10229 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10230 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10243 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10244 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10245 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10251 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10277 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10285 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10351 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10393 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10402 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10411 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10420 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10430 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10444 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10460 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10465 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10477 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10478 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10479 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10480 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10484 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10487 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10498 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10499 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10514 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10528 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10529 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10531 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10566 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10582 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10597 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10598 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10609 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10622 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10656 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10669 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10809 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10818 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10835 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10844 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10865 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10871 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10892 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10898 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10908 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10923 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10955 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10960 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10999 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11018 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11062 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11129 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11137 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11157 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11162 | 14 | — | 0160-examples.js |
| runStarter | 11176 | 6 | nextOpts | 0160-examples.js |
| useExample | 11324 | 5 | — | 0160-examples.js |
| openExamples | 11329 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11363 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11398 | 7 | — | 0170-catalogs.js |
| catName | 11442 | 1 | — | 0170-catalogs.js |
| openCatalog | 11561 | 73 | — | 0170-catalogs.js |
| catalogRow | 11634 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11667 | 11 | — | 0170-catalogs.js |
| useItem | 11678 | 5 | — | 0170-catalogs.js |
| unitText | 11720 | 5 | — | 0170-catalogs.js |
| loadSugData | 11725 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11732 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11760 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11771 | 15 | — | 0170-catalogs.js |
| unitsIn | 11788 | 14 | — | 0170-catalogs.js |
| unitNote | 11802 | 1 | — | 0170-catalogs.js |
| conversionChips | 11804 | 13 | — | 0170-catalogs.js |
| nameChips | 11819 | 40 | — | 0170-catalogs.js |
| unitCategory | 11860 | 4 | — | 0170-catalogs.js |
| showSuggest | 11864 | 11 | — | 0170-catalogs.js |
| applySuggest | 11876 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11897 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11937 | 62 | — | 0170-catalogs.js |
| argContext | 12004 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12022 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12057 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12085 | 1 | — | 0180-plot.js |
| topParts | 12087 | 12 | — | 0180-plot.js |
| topEquals | 12100 | 9 | — | 0180-plot.js |
| lineItems | 12112 | 28 | — | 0180-plot.js |
| equal2dKey | 12144 | 1 | — | 0180-plot.js |
| equal2dFor | 12145 | 9 | — | 0180-plot.js |
| plotItems | 12154 | 7 | — | 0180-plot.js |
| boxKind | 12162 | 1 | — | 0180-plot.js |
| tRange | 12164 | 1 | — | 0180-plot.js |
| sampleCurve | 12166 | 27 | — | 0180-plot.js |
| marchCells | 12195 | 48 | — | 0180-plot.js |
| gridAxis | 12243 | 1 | — | 0180-plot.js |
| computeImplicit | 12245 | 45 | — | 0180-plot.js |
| implicitWindow | 12291 | 8 | — | 0180-plot.js |
| shownExpr | 12302 | 1 | — | 0180-plot.js |
| setItems | 12303 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12340 | 1 | — | 0190-sliders.js |
| sliderLetters | 12342 | 13 | — | 0190-sliders.js |
| withSliders | 12356 | 4 | — | 0190-sliders.js |
| sliderOf | 12363 | 9 | — | 0190-sliders.js |
| sliderSet | 12372 | 5 | — | 0190-sliders.js |
| sliderNum | 12378 | 5 | — | 0190-sliders.js |
| sliderValues | 12383 | 5 | — | 0190-sliders.js |
| sliderShown | 12388 | 1 | — | 0190-sliders.js |
| sliderBox | 12391 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12517 | 22 | — | 0190-sliders.js |
| sliderGif | 12541 | 39 | — | 0190-sliders.js |
| frameWithBand | 12581 | 12 | — | 0190-sliders.js |
| closedCurve | 12595 | 6 | — | 0190-sliders.js |
| selfCrossings | 12607 | 35 | — | 0190-sliders.js |
| crossesItself | 12642 | 38 | — | 0190-sliders.js |
| overlapShare | 12683 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12719 | 1 | — | 0190-sliders.js |
| curveValue | 12720 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12734 | 23 | — | 0190-sliders.js |
| computeCurves | 12757 | 9 | — | 0190-sliders.js |
| curvesBox | 12767 | 8 | — | 0190-sliders.js |
| drawCurves | 12775 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12795 | 10 | — | 0190-sliders.js |
| openPlot | 12805 | 174 | — | 0190-sliders.js |
| openPlotWith | 12987 | 30 | — | 0190-sliders.js |
| askEngine | 13023 | 4 | — | 0190-sliders.js |
| numValue | 13031 | 4 | — | 0190-sliders.js |
| exactText | 13036 | 4 | — | 0190-sliders.js |
| applyPending | 13041 | 35 | — | 0190-sliders.js |
| compute | 13076 | 84 | — | 0190-sliders.js |
| autoView | 13160 | 50 | — | 0190-sliders.js |
| ctlRoom | 13211 | 4 | — | 0190-sliders.js |
| withoutRoom | 13216 | 5 | — | 0190-sliders.js |
| gifRoom | 13222 | 5 | — | 0190-sliders.js |
| niceStep | 13227 | 6 | — | 0190-sliders.js |
| engineNum | 13234 | 3 | — | 0190-sliders.js |
| fmt | 13238 | 7 | — | 0190-sliders.js |
| gridValues | 13247 | 8 | — | 0190-sliders.js |
| viewOk | 13256 | 4 | — | 0190-sliders.js |
| draw | 13260 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13371 | 27 | — | 0190-sliders.js |
| shortValue | 13400 | 10 | — | 0190-sliders.js |
| zoom | 13410 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13441 | 134 | — | 0190-sliders.js |
| showPoint | 13575 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13601 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13647 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13648 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13653 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13669 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13673 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13674 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13689 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13715 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13722 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13737 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13778 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13783 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13785 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13794 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13805 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13816 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13827 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13851 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13864 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13885 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13892 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13899 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13918 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13936 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13938 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13951 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13978 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13980 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13985 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13998 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14006 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14008 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14027 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14050 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14056 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14063 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14082 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14108 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14120 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14133 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14140 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14141 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14143 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14144 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14150 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14167 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14194 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14261 | 56 | — | 0230-area.js |
| syncAreaBox | 14318 | 8 | — | 0230-area.js |
| setAreaOpen | 14328 | 11 | — | 0230-area.js |
| revToggled | 14341 | 11 | — | 0230-area.js |
| revFailed | 14360 | 6 | — | 0230-area.js |
| revLit | 14366 | 1 | — | 0230-area.js |
| revTo3d | 14367 | 25 | — | 0230-area.js |
| revHint | 14394 | 5 | — | 0230-area.js |
| revReady | 14401 | 7 | — | 0230-area.js |
| buildShapes | 14412 | 27 | — | 0230-area.js |
| buildShapes2d | 14439 | 1 | — | 0230-area.js |
| drawShape2d | 14442 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14453 | 19 | — | 0230-area.js |
| areaG | 14472 | 1 | — | 0230-area.js |
| areaTyped | 14476 | 1 | — | 0230-area.js |
| areaPairChanged | 14477 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14544 | 16 | — | 0230-area.js |
| findCrossings | 14562 | 32 | — | 0230-area.js |
| niceNumber | 14596 | 14 | — | 0230-area.js |
| short | 14610 | 1 | — | 0230-area.js |
| numberPart | 14612 | 4 | — | 0230-area.js |
| splitRoots | 14617 | 8 | — | 0230-area.js |
| computeArea | 14628 | 9 | — | 0230-area.js |
| areaKey | 14638 | 4 | — | 0230-area.js |
| showAreaMode | 14642 | 7 | — | 0230-area.js |
| setAreaMode | 14649 | 11 | — | 0230-area.js |
| revealArea | 14661 | 9 | — | 0230-area.js |
| computeAreaOnly | 14671 | 72 | — | 0230-area.js |
| numberPartVec | 14743 | 1 | — | 0230-area.js |
| seriesY | 14746 | 11 | — | 0230-area.js |
| drawArea | 14757 | 88 | — | 0230-area.js |
| fmtK | 14846 | 5 | — | 0230-area.js |
| revState | 14852 | 4 | — | 0230-area.js |
| revUndoable | 14856 | 12 | — | 0230-area.js |
| revRestore | 14868 | 7 | — | 0230-area.js |
| revOpen | 14876 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14895 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14896 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14898 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14901 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14910 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14913 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14925 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14959 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14966 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14974 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14994 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15004 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15008 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15063 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15065 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15203 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15230 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15309 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15451 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15483 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15496 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15512 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15513 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15515 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15527 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15540 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15547 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15551 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15562 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15768 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15785 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15951 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15969 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15972 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15996 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16016 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16023 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16048 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16061 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16127 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16240 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16275 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16288 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16317 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16339 | 1 | — | 0260-volume.js |
| shapeTo3d | 16341 | 7 | — | 0260-volume.js |
| buildVolume3d | 16348 | 141 | — | 0260-volume.js |
| volumeAuto | 16491 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16503 | 5 | — | 0260-volume.js |
| drawSphere | 16510 | 25 | — | 0260-volume.js |
| clearVolume | 16536 | 8 | — | 0260-volume.js |
| setVolumeShade | 16546 | 14 | — | 0260-volume.js |
| solidNow | 16568 | 7 | — | 0260-volume.js |
| showSolidValues | 16575 | 17 | — | 0260-volume.js |
| solidRefresh | 16593 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16598 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16605 | 30 | — | 0260-volume.js |
| volumeSetup | 16636 | 10 | — | 0260-volume.js |
| realRegion | 16656 | 9 | — | 0260-volume.js |
| findRealRegion | 16665 | 58 | — | 0260-volume.js |
| signChanges | 16724 | 9 | — | 0260-volume.js |
| polar | 16733 | 1 | — | 0260-volume.js |
| regionExpr | 16736 | 6 | — | 0260-volume.js |
| regionNumeric | 16744 | 10 | — | 0260-volume.js |
| regionDigits | 16755 | 1 | — | 0260-volume.js |
| regionExact | 16761 | 1 | — | 0260-volume.js |
| regionIntegral | 16764 | 9 | — | 0260-volume.js |
| aboutValue | 16774 | 1 | — | 0260-volume.js |
| computeVolume | 16777 | 32 | — | 0260-volume.js |
| encOffer | 16812 | 9 | — | 0260-volume.js |
| computeSurface | 16823 | 64 | — | 0260-volume.js |
| encD | 16910 | 1 | — | 0260-volume.js |
| encGrid | 16912 | 5 | — | 0260-volume.js |
| encParts | 16918 | 22 | — | 0260-volume.js |
| encEdge | 16942 | 14 | — | 0260-volume.js |
| nearSimples | 16957 | 12 | — | 0260-volume.js |
| nearSimple | 16969 | 1 | — | 0260-volume.js |
| shiftSq | 16971 | 1 | — | 0260-volume.js |
| encValues | 16973 | 1 | — | 0260-volume.js |
| encRound | 16975 | 39 | — | 0260-volume.js |
| encRect | 17016 | 33 | — | 0260-volume.js |
| encSum | 17051 | 28 | — | 0260-volume.js |
| encNumeric | 17081 | 6 | — | 0260-volume.js |
| encText | 17088 | 12 | — | 0260-volume.js |
| encExpr | 17102 | 13 | — | 0260-volume.js |
| encIntegral | 17117 | 20 | — | 0260-volume.js |
| encRegion | 17140 | 34 | — | 0260-volume.js |
| computeEnclosed | 17175 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17264 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17265 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17279 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17296 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17298 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17397 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17469 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17486 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17486 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17488 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17495 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17510 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17518 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17524 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17558 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17568 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17579 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17663 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17669 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17687 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17760 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17762 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17771 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17796 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17827 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17893 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17913 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17926 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17937 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17938 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17944 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17994 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17995 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18001 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18025 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18034 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18065 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18072 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18075 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18082 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18100 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18104 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18119 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18124 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18125 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18300 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18313 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18363 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18371 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18387 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18421 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18439 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18440 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18447 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18453 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18465 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18470 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18485 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18504 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18525 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18575 | 10 | — | 0290-3d-plot-1.js |
| labText | 18586 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18589 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18590 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18601 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18616 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18621 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18640 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18655 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18684 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18686 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18688 | 1 | — | 0290-3d-plot-1.js |
| digits | 18690 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18700 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18704 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18711 | 29 | — | 0290-3d-plot-1.js |
| digText | 18741 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18750 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18752 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18754 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18758 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18770 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18850 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18859 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18875 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18882 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19046 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19073 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19102 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19123 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19135 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19148 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19161 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19221 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19224 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19253 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19331 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19362 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19404 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19450 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19457 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19463 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19472 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19477 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19483 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19484 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19485 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19489 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19490 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19491 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19499 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19551 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19575 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19632 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19662 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19693 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19717 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19724 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19779 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19786 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19997 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20016 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20059 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20062 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20063 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20065 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20069 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20075 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20190 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20238 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20258 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20393 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20406 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20463 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20584 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20749 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20792 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20992 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21013 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21015 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21026 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21045 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21076 | 1 | — | 0310-3d-plot-3.js |
| pp | 21078 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21081 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21088 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21098 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21105 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21143 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21183 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21191 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21198 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21228 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21230 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21237 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21254 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21268 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21343 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21458 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21528 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21557 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21610 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21635 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21694 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21706 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21958 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21962 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22745 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22758 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22779 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22810 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23030 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23031 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23033 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23042 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23043 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23045 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23048 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23049 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23055 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23066 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23067 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23080 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23113 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23125 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23145 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23168 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23192 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23213 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23228 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23248 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23273 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23283 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23306 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23335 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23857 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23863 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23865 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23884 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23942 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23946 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23952 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23960 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23972 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24172 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24175 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24178 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24179 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24180 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24206 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24213 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24225 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24234 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24254 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24277 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24283 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24287 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24306 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24344 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24388 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24422 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24424 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24425 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24431 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24433 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24445 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24458 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24470 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24481 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24500 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24513 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24535 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24542 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24554 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24559 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24604 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24632 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24647 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24684 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24752 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24961 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24986 | 14 | — | 0380-user-definitions.js |
| noteNames | 25001 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25017 | 26 | — | 0380-user-definitions.js |
| renameDef | 25047 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25056 | 1 | — | 0380-user-definitions.js |
| openDefs | 25057 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25204 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25212 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25230 | 9 | — | 0390-exchange-rates.js |
| openRates | 25239 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25273 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25283 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25284 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25293 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25304 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25314 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25358 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25378 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25389 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25402 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25415 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25416 | 47 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25466 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25479 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25486 | 12 | — | 0400-history-search-selection.js |
| selMore | 25498 | 61 | — | 0400-history-search-selection.js |
| numbersTo | 25560 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25565 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25576 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25581 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25598 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25603 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25628 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25653 | 12 | — | 0410-memory-keys.js |
| showMemory | 25665 | 4 | — | 0410-memory-keys.js |
| memOp | 25669 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25722 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25739 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25749 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25755 | 5 | — | 0420-what-is-new.js |
| closeNews | 25762 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25763 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25808 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25831 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25832 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25835 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25846 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25848 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25877 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25887 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25892 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25901 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25951 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25953 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25969 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25978 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25986 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26003 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26025 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26043 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26052 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26069 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26072 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26078 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26087 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26097 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26108 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26131 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26152 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26153 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26167 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26173 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26179 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26194 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26298 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26305 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26333 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26339 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26348 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26355 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26364 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26369 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26374 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26375 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26376 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26385 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26390 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26401 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26408 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26432 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26435 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26452 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26483 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26490 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26493 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26496 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26500 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26511 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26530 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26745 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26763 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26765 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26773 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26776 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26785 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26792 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26799 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26827 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26828 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26832 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26844 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26858 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26920 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26953 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27042 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27055 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27088 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27151 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27153 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27189 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27196 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27198 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27199 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27201 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27201 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27202 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27204 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27206 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27207 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27210 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27214 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27214 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27216 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27217 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27218 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27220 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27222 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27235 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27241 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27244 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27245 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27249 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27310 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27320 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27330 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27433 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27508 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27558 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27631 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27671 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27676 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27682 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27740 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27747 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27749 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27769 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27770 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27771 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27773 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27776 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27777 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27823 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27838 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27842 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27848 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27854 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27900 | 1 | — | 0450-conversion.js |
| fuelFrom | 27901 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27904 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27923 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27925 | 5 | — | 0460-statistics-1.js |
| statNum | 27931 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27946 | 5 | — | 0460-statistics-1.js |
| statVal | 27955 | 4 | — | 0460-statistics-1.js |
| statPlain | 27966 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27987 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27999 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28010 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28023 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28030 | 4 | — | 0460-statistics-1.js |
| statMedian | 28040 | 1 | — | 0460-statistics-1.js |
| statSum | 28044 | 5 | — | 0460-statistics-1.js |
| statOne | 28050 | 17 | — | 0460-statistics-1.js |
| allSame | 28070 | 1 | — | 0460-statistics-1.js |
| statLine | 28073 | 17 | — | 0460-statistics-1.js |
| statR2 | 28092 | 10 | — | 0460-statistics-1.js |
| statModels | 28103 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28222 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28232 | 14 | — | 0460-statistics-1.js |
| slipKey | 28274 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28276 | 155 | — | 0460-statistics-1.js |
| importDecode | 28446 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28463 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28484 | 7 | — | 0460-statistics-1.js |
| importParse | 28492 | 33 | — | 0460-statistics-1.js |
| importFailText | 28525 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28536 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28551 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28626 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28650 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28656 | 2 | — | 0460-statistics-1.js |
| noteWord | 28659 | 1 | — | 0460-statistics-1.js |
| noteUses | 28661 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28670 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29321 | 9 | — | 0460-statistics-1.js |
| DISTS | 29331 | 7 | — | 0460-statistics-1.js |
| distCheck | 29340 | 7 | — | 0460-statistics-1.js |
| distPdf | 29348 | 14 | — | 0460-statistics-1.js |
| distMoments | 29380 | 7 | — | 0470-statistics-2.js |
| distRange | 29387 | 8 | — | 0470-statistics-2.js |
| distExpr | 29401 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29418 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29461 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29489 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29505 | 8 | — | 0470-statistics-2.js |
| tickNum | 29513 | 1 | — | 0470-statistics-2.js |
| binStep | 29517 | 10 | — | 0470-statistics-2.js |
| statPoly | 29528 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29549 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29551 | 1 | — | 0470-statistics-2.js |
| statsWith | 29555 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29561 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30261 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30624 | 1 | — | 0480-tools-1.js |
| toolMatches | 30625 | 6 | — | 0480-tools-1.js |
| toolTexts | 30636 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30649 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30658 | 4 | — | 0480-tools-1.js |
| toolMoment | 30667 | 1 | — | 0480-tools-1.js |
| toolCopy | 30668 | 1 | — | 0480-tools-1.js |
| toolKeep | 30669 | 1 | — | 0480-tools-1.js |
| toolMemo | 30671 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30672 | 1 | — | 0480-tools-1.js |
| itApi | 30673 | 8 | — | 0480-tools-1.js |
| loadCAD | 30682 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30688 | 4 | — | 0480-tools-1.js |
| cadApi | 30692 | 12 | — | 0480-tools-1.js |
| openCAD | 30704 | 4 | — | 0480-tools-1.js |
| pickCad | 30710 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30735 | 8 | — | 0480-tools-1.js |
| cadArrived | 30743 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30770 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30773 | 4 | — | 0480-tools-1.js |
| arApi | 30779 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30786 | 3 | — | 0480-tools-1.js |
| loadTech | 30792 | 4 | — | 0480-tools-1.js |
| jsonOf | 30796 | 1 | — | 0480-tools-1.js |
| techApi | 30797 | 23 | — | 0480-tools-1.js |
| openTech | 30820 | 3 | — | 0480-tools-1.js |
| addToolLine | 30825 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30838 | 1 | — | 0480-tools-1.js |
| itKindOf | 30843 | 15 | — | 0480-tools-1.js |
| itWork | 30858 | 4 | — | 0480-tools-1.js |
| itPreview | 30863 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30872 | 6 | — | 0480-tools-1.js |
| updateItBand | 30881 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30897 | 3 | — | 0480-tools-1.js |
| useTool | 30900 | 11 | — | 0480-tools-1.js |
| toolRow | 30911 | 5 | — | 0480-tools-1.js |
| openTools | 30916 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30959 | 2 | — | 0480-tools-1.js |
| PV | 30962 | 23 | — | 0480-tools-1.js |
| PHYS | 30987 | 144 | — | 0480-tools-1.js |
| sigDigits | 31132 | 8 | — | 0480-tools-1.js |
| sigRound | 31142 | 13 | — | 0480-tools-1.js |
| unitShow | 31156 | 1 | — | 0480-tools-1.js |
| supNum | 31157 | 1 | — | 0480-tools-1.js |
| unitDim | 31160 | 8 | — | 0480-tools-1.js |
| physValue | 31170 | 11 | — | 0480-tools-1.js |
| physParse | 31182 | 6 | — | 0480-tools-1.js |
| physSolve | 31189 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31229 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31426 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31427 | 1 | — | 0480-tools-1.js |
| prRng | 31430 | 5 | — | 0480-tools-1.js |
| prGcd | 31435 | 1 | — | 0480-tools-1.js |
| prQ | 31436 | 1 | — | 0480-tools-1.js |
| prQtext | 31437 | 1 | — | 0480-tools-1.js |
| prPoly | 31440 | 9 | — | 0480-tools-1.js |
| prMake | 31450 | 75 | — | 0480-tools-1.js |
| prSteps | 31526 | 1 | — | 0480-tools-1.js |
| prAsk | 31527 | 6 | — | 0480-tools-1.js |
| prAnswer | 31534 | 8 | — | 0480-tools-1.js |
| prParts | 31543 | 7 | — | 0480-tools-1.js |
| prJudge | 31551 | 23 | — | 0480-tools-1.js |
| prHint | 31575 | 11 | — | 0480-tools-1.js |
| prRedo | 31586 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31587 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31588 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31592 | 2 | — | 0480-tools-1.js |
| prIsIT | 31594 | 1 | — | 0480-tools-1.js |
| prSub | 31595 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31596 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31597 | 76 | — | 0480-tools-1.js |
| prAskIT | 31673 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31699 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31711 | 18 | — | 0480-tools-1.js |
| prHintIT | 31730 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31758 | 32 | — | 0480-tools-1.js |
| itGoName | 31906 | 6 | — | 0490-tools-2.js |
| itGo | 31912 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31917 | 23 | — | 0490-tools-2.js |
| openITIndex | 31940 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31954 | 13 | — | 0490-tools-2.js |
| prPrint | 31967 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31977 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32087 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32171 | 1 | — | 0490-tools-2.js |
| cardOf | 32180 | 1 | — | 0490-tools-2.js |
| levelName | 32181 | 1 | — | 0490-tools-2.js |
| openLearn | 32182 | 30 | — | 0490-tools-2.js |
| cardGraph | 32213 | 34 | — | 0490-tools-2.js |
| cardExample | 32250 | 18 | — | 0490-tools-2.js |
| cardSection | 32268 | 1 | — | 0490-tools-2.js |
| symLearned | 32285 | 1 | — | 0490-tools-2.js |
| symDictInto | 32286 | 26 | — | 0490-tools-2.js |
| symExample | 32314 | 5 | — | 0490-tools-2.js |
| symSlider | 32320 | 25 | — | 0490-tools-2.js |
| openSymCard | 32346 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32373 | 33 | — | 0490-tools-2.js |
| openCard | 32407 | 34 | — | 0490-tools-2.js |
| autoArgs | 32442 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32452 | 27 | — | 0490-tools-2.js |
| keyWhere | 32483 | 8 | — | 0490-tools-2.js |
| howShown | 32491 | 1 | — | 0490-tools-2.js |
| howGo | 32492 | 1 | — | 0490-tools-2.js |
| howRow | 32493 | 9 | — | 0490-tools-2.js |
| cardForLine | 32503 | 24 | — | 0490-tools-2.js |
| cardKeys | 32528 | 1 | — | 0490-tools-2.js |
| cardHow | 32533 | 7 | — | 0490-tools-2.js |
| lsE | 32541 | 1 | — | 0490-tools-2.js |
| lsS | 32542 | 1 | — | 0490-tools-2.js |
| lessonFill | 32553 | 10 | — | 0490-tools-2.js |
| prHow | 32564 | 1 | — | 0490-tools-2.js |
| unitSheet | 32567 | 10 | — | 0490-tools-2.js |
| newestLine | 32580 | 1 | — | 0490-tools-2.js |
| openToolId | 32581 | 1 | — | 0490-tools-2.js |
| open3dTry | 32582 | 7 | — | 0490-tools-2.js |
| needLine | 32589 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32590 | 36 | — | 0490-tools-2.js |
| openAppCard | 32626 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32645 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32650 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32658 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32670 | 8 | — | 0500-lists.js |
| openLists | 32678 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32688 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32747 | 2 | — | 0510-result-actions.js |
| copyActs | 32749 | 1 | — | 0510-result-actions.js |
| valueSheet | 32750 | 6 | — | 0510-result-actions.js |
| resultSheet | 32758 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32772 | 7 | — | 0510-result-actions.js |
| keepResult | 32784 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32951 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33153 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33186 | 10 | — | 0520-settings.js |
| fitBar | 33200 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33211 | 10 | — | 0520-settings.js |
| precisionSheet | 33222 | 14 | — | 0520-settings.js |
| cycle | 33236 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33262 | 5 | — | 0530-about.js |
| shareApp | 33268 | 6 | — | 0530-about.js |
| sendFeedback | 33276 | 9 | — | 0530-about.js |
| openAbout | 33285 | 51 | — | 0530-about.js |
| loadLicenses | 33337 | 10 | — | 0530-about.js |
| openLicenses | 33347 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33377 | 1 | — | 0540-pro.js |
| proPrompt | 33383 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33420 | 5 | — | 0540-pro.js |
| openTerms | 33428 | 1 | — | 0540-pro.js |
| cautionLine | 33434 | 4 | — | 0540-pro.js |
| joinSentences | 33439 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33444 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33456 | 1 | — | 0540-pro.js |
| PRO_LINE | 33458 | 24 | — | 0540-pro.js |
| PRO_INFO | 33483 | 32 | — | 0540-pro.js |
| proFeatures | 33519 | 7 | — | 0540-pro.js |
| proIco | 33549 | 6 | — | 0540-pro.js |
| freeFeatures | 33556 | 6 | — | 0540-pro.js |
| openPro | 33562 | 7 | — | 0540-pro.js |
| proStrip | 33573 | 18 | — | 0540-pro.js |
| fillPro | 33591 | 78 | — | 0540-pro.js |
| buyPro | 33669 | 4 | — | 0540-pro.js |
| restorePro | 33673 | 5 | — | 0540-pro.js |
| proChanged | 33679 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33695 | 30 | — | 0550-export.js |
| plainNumber | 33726 | 5 | — | 0550-export.js |
| clearHistImport | 33739 | 4 | histImport | 0550-export.js |
| importHistory | 33743 | 6 | histImport | 0550-export.js |
| csvContext | 33764 | 6 | — | 0550-export.js |
| readContext | 33770 | 13 | — | 0550-export.js |
| mapSnapshot | 33783 | 1 | — | 0550-export.js |
| fitFormOk | 33788 | 1 | — | 0550-export.js |
| histArith | 33789 | 16 | — | 0550-export.js |
| histValueOk | 33805 | 1 | — | 0550-export.js |
| histDec | 33813 | 1 | — | 0550-export.js |
| histKindCell | 33819 | 1 | — | 0550-export.js |
| histSolFits | 33825 | 7 | — | 0550-export.js |
| histValueFits | 33835 | 14 | — | 0550-export.js |
| histToolFromFile | 33853 | 15 | — | 0550-export.js |
| histKeyExpr | 33869 | 1 | — | 0550-export.js |
| histFromComma | 33871 | 7 | — | 0550-export.js |
| histFromFile | 33882 | 6 | — | 0550-export.js |
| histExprFromFile | 33891 | 4 | — | 0550-export.js |
| histMinute | 33897 | 1 | — | 0550-export.js |
| histFileSame | 33910 | 24 | — | 0550-export.js |
| histAnswerKey | 33937 | 6 | — | 0550-export.js |
| histSameLine | 33943 | 7 | — | 0550-export.js |
| renumberRead | 33954 | 13 | histNo | 0550-export.js |
| histTimeFromFile | 33968 | 6 | — | 0550-export.js |
| parseHistoryFile | 33975 | 69 | — | 0550-export.js |
| histCsvKey | 34051 | 1 | — | 0550-export.js |
| readHistoryFile | 34060 | 69 | histPinned | 0550-export.js |
| historyFileText | 34133 | 1 | — | 0550-export.js |
| exportHistory | 34136 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34167 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34172 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34180 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34190 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34196 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34205 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34223 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34253 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34276 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34283 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34318 | 7 | — | 0570-back-pause.js |
| resetKeys | 34329 | 20 | — | 0570-back-pause.js |
| resetSheet | 34349 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34374 | 12 | — | 0570-back-pause.js |
| undoReady | 34388 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34392 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34394 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34397 | 7 | — | 0570-back-pause.js |
| resetAll | 34404 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34434 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34440 | 10 | — | 0570-back-pause.js |
| resetUndo | 34450 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34510 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34519 | 9 | — | 0570-back-pause.js |
| plainObj | 34528 | 1 | — | 0570-back-pause.js |
| nameOk | 34530 | 1 | — | 0570-back-pause.js |
| textOk | 34531 | 1 | — | 0570-back-pause.js |
| defVarOk | 34532 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34533 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34536 | 2 | — | 0570-back-pause.js |
| backupValue | 34539 | 51 | — | 0570-back-pause.js |
| backupCheck | 34593 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34642 | 4 | — | 0570-back-pause.js |
| utf8Size | 34667 | 10 | — | 0570-back-pause.js |
| megabytes | 34677 | 1 | — | 0570-back-pause.js |
| groupedInt | 34678 | 1 | — | 0570-back-pause.js |
| backupOver | 34680 | 35 | — | 0570-back-pause.js |
| backupData | 34716 | 23 | — | 0570-back-pause.js |
| backupExport | 34739 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34776 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34790 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34808 | 13 | — | 0570-back-pause.js |
| backupArrived | 34822 | 7 | — | 0570-back-pause.js |
| backupSheet | 34830 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34860 | 12 | — | 0570-back-pause.js |
| backupApply | 34872 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34920 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34921 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34954 | 3 | — | 0580-boot.js |
| activeSkin | 34957 | 1 | — | 0580-boot.js |
| skinFace | 34959 | 6 | — | 0580-boot.js |
| openSettingAt | 34966 | 8 | — | 0580-boot.js |
| openThemes | 34975 | 5 | — | 0580-boot.js |
| closeSkinTip | 34985 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34986 | 21 | skinTip | 0580-boot.js |
| tellBars | 35010 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35020 | 7 | — | 0580-boot.js |
| addKeyHint | 35028 | 4 | — | 0580-boot.js |
| syncKeyHints | 35032 | 6 | — | 0580-boot.js |
| fitKeyHints | 35040 | 13 | — | 0580-boot.js |
| applyTheme | 35054 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35085 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35109 | 20 | — | 0580-boot.js |
| chooseLanguage | 35132 | 5 | — | 0580-boot.js |
| langAutoLabel | 35138 | 5 | — | 0580-boot.js |
| langAutoNote | 35143 | 1 | — | 0580-boot.js |
| setLanguage | 35144 | 25 | — | 0580-boot.js |
| boot | 35193 | 28 | — | 0580-boot.js |
| startupMark | 35226 | 8 | — | 0580-boot.js |
| startEngine | 35234 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
