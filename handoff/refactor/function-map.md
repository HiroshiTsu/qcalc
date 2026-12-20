# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,268、ページの関数の一番上の関数 1,547、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21944 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29540 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28649 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23317 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21688 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4881 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26509 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24734 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15544 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32928 | 202 | settings | 0520-settings.js |
| liquidPaint | 20774 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23954 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8445 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31208 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19768 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12787 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18107 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15767 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18864 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20566 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30240 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28255 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25039 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30966 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16330 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10651 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15291 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15047 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13423 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20240 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10799 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1356 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2346 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26739 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1254 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10178 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1363 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1852 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2087 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25211 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7602 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2311 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25339 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28528 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1360 | 45 | 2 | keepLine, releaseKept |
| histSel | 1336 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1365 | 7 | 2 | liveCell, liveCellOff |
| page | 1647 | 7 | 2 | setPage, settingsChanged |
| sugData | 11676 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34896 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1336 | 4 | 2 | closeNews, showNews |
| fromBand | 1366 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4858 | 3 | 2 | commit, commitWork |
| stopping | 4858 | 3 | 2 | commit, commitWork |
| skinTip | 34961 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1336 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1365 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1436 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1336 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1364 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4858 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11138 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11676 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11676 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33713 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 672 | 45 | 1 | applyNumFmt |
| commaMode | 672 | 36 | 1 | applyNumFmt |
| engineReady | 2913 | 11 | 1 | startEngine |
| ansNos | 1271 | 8 | 1 | setAnsNos |
| PRO | 847 | 6 | 1 | proChanged |
| keysFolded | 1896 | 6 | 1 | foldKeys |
| dualKeys | 1852 | 5 | 1 | applyDualKeys |
| histTouching | 1379 | 4 | 1 | histTouchEnd |
| rpnKeys | 1805 | 4 | 1 | buildKeypad |
| digitsSeen | 25959 | 4 | 1 | digitsMark |
| histReveal | 1369 | 3 | 1 | revealHistLine |
| pinch | 1496 | 3 | 1 | bindPinch |
| olderJob | 7602 | 3 | 1 | renderHistory |
| engineName | 33229 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1338 | 2 | 1 | memOp |
| liveRes | 1364 | 2 | 1 | showPreview |
| progEl | 2024 | 2 | 1 | progBand |
| previewTimer | 2913 | 2 | 1 | exprChanged |
| busyTimer | 4858 | 2 | 1 | commitWork |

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
| digitSpaces | 794 | 14 | — | 0050-number-format.js |
| formatProblem | 809 | 26 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 848 | 8 | — | 0060-pro.js |
| proOffered | 856 | 1 | — | 0060-pro.js |
| hasPro | 857 | 1 | — | 0060-pro.js |
| proGate | 928 | 6 | — | 0060-pro.js |
| maxPrecision | 934 | 1 | — | 0060-pro.js |
| try3dLeft | 944 | 4 | — | 0060-pro.js |
| can3d | 948 | 1 | — | 0060-pro.js |
| may3d | 950 | 1 | — | 0060-pro.js |
| open3dOk | 952 | 6 | — | 0060-pro.js |
| startTry3d | 958 | 6 | — | 0060-pro.js |
| endTry3d | 965 | 7 | — | 0060-pro.js |
| showTry3d | 972 | 1 | — | 0060-pro.js |
| trycadLeft | 977 | 1 | — | 0060-pro.js |
| trycadMark | 981 | 1 | — | 0060-pro.js |
| trycadWasOn | 982 | 1 | — | 0060-pro.js |
| cadOk | 983 | 12 | — | 0060-pro.js |
| endTrycad | 995 | 6 | — | 0060-pro.js |
| left3d | 1003 | 6 | — | 0060-pro.js |
| reviewApi | 1033 | 4 | — | 0060-pro.js |
| reviewRec | 1037 | 1 | — | 0060-pro.js |
| installTime | 1045 | 6 | — | 0060-pro.js |
| reviewWhy | 1052 | 17 | — | 0060-pro.js |
| reviewMoment | 1070 | 6 | — | 0060-pro.js |
| askReview | 1076 | 6 | — | 0060-pro.js |
| reviewNote | 1082 | 1 | — | 0060-pro.js |
| noteUse | 1088 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1093 | 8 | — | 0060-pro.js |
| reviewDone | 1102 | 7 | — | 0060-pro.js |
| decimalsOnly | 1116 | 1 | — | 0060-pro.js |
| optsFor | 1117 | 4 | — | 0060-pro.js |
| addNotes | 1124 | 4 | — | 0060-pro.js |
| exactBeside | 1131 | 4 | — | 0060-pro.js |
| plainerForms | 1135 | 16 | — | 0060-pro.js |
| engineOpts | 1151 | 7 | — | 0060-pro.js |
| timeLimit | 1161 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1179 | 14 | — | 0070-history.js |
| histLineCheck | 1219 | 16 | — | 0070-history.js |
| validAnsNo | 1235 | 1 | — | 0070-history.js |
| histNoOf | 1253 | 1 | — | 0070-history.js |
| numberLines | 1256 | 6 | histNo | 0070-history.js |
| ansSkip | 1270 | 1 | — | 0070-history.js |
| setAnsNos | 1279 | 4 | ansNos | 0070-history.js |
| ansOf | 1285 | 13 | — | 0070-history.js |
| ansFollowHistory | 1300 | 12 | — | 0070-history.js |
| ansNowIndex | 1313 | 6 | — | 0070-history.js |
| saveHistoryNow | 1326 | 1 | — | 0070-history.js |
| trimHistory | 1329 | 6 | — | 0070-history.js |
| clip | 1341 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1390 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1396 | 1 | — | 0080-elements-1.js |
| histUser | 1397 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1398 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1424 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1439 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1450 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1472 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1478 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1497 | 1 | — | 0080-elements-1.js |
| pinchApply | 1500 | 9 | — | 0080-elements-1.js |
| freezeLong | 1513 | 9 | — | 0080-elements-1.js |
| thawLong | 1522 | 1 | — | 0080-elements-1.js |
| bindPinch | 1523 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1633 | 1 | — | 0080-elements-1.js |
| makeKey | 1672 | 44 | — | 0080-elements-1.js |
| bindPress | 1719 | 26 | — | 0080-elements-1.js |
| openVarPop | 1748 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1762 | 1 | — | 0080-elements-1.js |
| symPage | 1766 | 22 | — | 0080-elements-1.js |
| symFields | 1789 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1806 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1854 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1877 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1878 | 12 | — | 0080-elements-1.js |
| foldKeys | 1897 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1913 | 35 | — | 0080-elements-1.js |
| setPage | 1948 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1961 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1974 | 9 | — | 0080-elements-1.js |
| progOn | 1994 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1995 | 4 | — | 0080-elements-1.js |
| progType | 2000 | 7 | — | 0080-elements-1.js |
| progInt | 2008 | 5 | — | 0080-elements-1.js |
| progParts | 2013 | 11 | — | 0080-elements-1.js |
| progBand | 2025 | 10 | progEl | 0080-elements-1.js |
| progSave | 2035 | 1 | — | 0080-elements-1.js |
| rpnClean | 2051 | 9 | — | 0080-elements-1.js |
| rpnItem | 2061 | 8 | — | 0080-elements-1.js |
| rpnLine | 2070 | 1 | — | 0080-elements-1.js |
| rpnFill | 2072 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2079 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2086 | 1 | — | 0080-elements-1.js |
| rpnSave | 2088 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2089 | 1 | — | 0080-elements-1.js |
| rpnKey | 2093 | 7 | — | 0080-elements-1.js |
| rpnArg | 2103 | 14 | — | 0080-elements-1.js |
| rpnWork | 2120 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2130 | 1 | — | 0080-elements-1.js |
| rpnTake | 2131 | 15 | — | 0080-elements-1.js |
| rpnOp | 2146 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2171 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2182 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2193 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2199 | 7 | — | 0080-elements-1.js |
| rpnShown | 2210 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2223 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2254 | 6 | — | 0080-elements-1.js |
| progRefresh | 2261 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2266 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2312 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2317 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2335 | 8 | — | 0080-elements-1.js |
| tgt | 2347 | 1 | — | 0080-elements-1.js |
| targetChanged | 2348 | 1 | — | 0080-elements-1.js |
| boxSelected | 2350 | 1 | — | 0080-elements-1.js |
| insert | 2351 | 32 | — | 0080-elements-1.js |
| naturalKey | 2388 | 17 | — | 0080-elements-1.js |
| naturalMove | 2407 | 11 | — | 0080-elements-1.js |
| mlOn | 2425 | 1 | — | 0080-elements-1.js |
| mlLoad | 2426 | 10 | — | 0080-elements-1.js |
| mlSetup | 2437 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2466 | 1 | — | 0080-elements-1.js |
| mlFromField | 2469 | 12 | — | 0080-elements-1.js |
| mlChanged | 2482 | 12 | — | 0080-elements-1.js |
| mlTidy | 2497 | 5 | — | 0080-elements-1.js |
| mlWords | 2503 | 5 | — | 0080-elements-1.js |
| mlTeX | 2513 | 15 | — | 0080-elements-1.js |
| mlInsert | 2529 | 11 | — | 0080-elements-1.js |
| mlAction | 2541 | 9 | — | 0080-elements-1.js |
| action | 2550 | 88 | — | 0080-elements-1.js |
| toggleKeyboard | 2639 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2757 | 14 | — | 0080-elements-1.js |
| autosize | 2771 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2793 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2800 | 15 | — | 0080-elements-1.js |
| revealX | 2815 | 15 | — | 0080-elements-1.js |
| focusExpr | 2830 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2848 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2880 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2896 | 7 | — | 0090-elements-2.js |
| normalizeField | 2903 | 7 | — | 0090-elements-2.js |
| noteField | 2920 | 9 | — | 0090-elements-2.js |
| stepField | 2929 | 13 | — | 0090-elements-2.js |
| syncTyping | 2944 | 1 | — | 0090-elements-2.js |
| exprChanged | 2945 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2966 | 1 | — | 0090-elements-2.js |
| updateMathView | 2970 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3000 | 8 | — | 0090-elements-2.js |
| mathMarks | 3011 | 9 | — | 0090-elements-2.js |
| naturalSource | 3023 | 8 | — | 0090-elements-2.js |
| revealAt | 3031 | 10 | — | 0090-elements-2.js |
| revealIn | 3042 | 5 | — | 0090-elements-2.js |
| inputNotes | 3076 | 72 | — | 0090-elements-2.js |
| withNotes | 3149 | 10 | — | 0090-elements-2.js |
| previewFor | 3161 | 25 | — | 0090-elements-2.js |
| runPreview | 3186 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3223 | 16 | — | 0090-elements-2.js |
| shownText | 3240 | 6 | — | 0090-elements-2.js |
| displayResult | 3246 | 6 | — | 0090-elements-2.js |
| copyResultText | 3254 | 5 | — | 0090-elements-2.js |
| latexOf | 3262 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3296 | 20 | — | 0090-elements-2.js |
| ungroupText | 3318 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3324 | 4 | — | 0090-elements-2.js |
| resultText | 3328 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3339 | 40 | — | 0090-elements-2.js |
| supText | 3392 | 1 | — | 0090-elements-2.js |
| topApprox | 3394 | 13 | — | 0090-elements-2.js |
| resultLines | 3408 | 7 | — | 0090-elements-2.js |
| hasUnits | 3416 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3421 | 7 | — | 0090-elements-2.js |
| numberNodes | 3431 | 41 | — | 0090-elements-2.js |
| plainInto | 3473 | 13 | — | 0090-elements-2.js |
| groupText | 3492 | 14 | — | 0090-elements-2.js |
| mathWords | 3510 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3574 | 8 | — | 0090-elements-2.js |
| mjLoad | 3588 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3608 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3645 | 7 | — | 0090-elements-2.js |
| showResult | 3652 | 20 | — | 0090-elements-2.js |
| fitLines | 3674 | 27 | — | 0090-elements-2.js |
| mathResult | 3707 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3847 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3848 | 6 | — | 0090-elements-2.js |
| endsOpen | 3855 | 1 | — | 0090-elements-2.js |
| localMessage | 3856 | 13 | — | 0090-elements-2.js |
| sayable | 3877 | 1 | — | 0090-elements-2.js |
| POLE | 3878 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3879 | 1 | — | 0090-elements-2.js |
| typedCall | 3881 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3892 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3905 | 1 | — | 0100-giac-1.js |
| casKind | 3906 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3925 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3937 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3947 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3957 | 10 | — | 0100-giac-1.js |
| casHint | 3969 | 13 | — | 0100-giac-1.js |
| casLoad | 3985 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3989 | 9 | — | 0100-giac-1.js |
| casFailText | 4000 | 1 | — | 0100-giac-1.js |
| casPlain | 4007 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4008 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4013 | 6 | — | 0100-giac-1.js |
| casSame | 4020 | 5 | — | 0100-giac-1.js |
| casNum | 4041 | 6 | — | 0100-giac-1.js |
| casClose | 4049 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4054 | 1 | — | 0100-giac-1.js |
| listOf | 4055 | 1 | — | 0100-giac-1.js |
| casCheck | 4056 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4164 | 5 | — | 0100-giac-1.js |
| casDefinite | 4174 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4226 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4258 | 23 | — | 0100-giac-1.js |
| topSplit | 4282 | 9 | — | 0100-giac-1.js |
| casAngled | 4297 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4303 | 12 | — | 0100-giac-1.js |
| casTry | 4315 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4450 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4469 | 65 | — | 0100-giac-1.js |
| topArgs | 4535 | 10 | — | 0100-giac-1.js |
| engineForm | 4549 | 77 | — | 0100-giac-1.js |
| exactAgain | 4637 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4648 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4685 | 15 | — | 0100-giac-1.js |
| quantityName | 4700 | 1 | — | 0100-giac-1.js |
| dimText | 4702 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4714 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4719 | 25 | — | 0100-giac-1.js |
| showPreview | 4752 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4764 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4765 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4766 | 36 | — | 0100-giac-1.js |
| inchHint | 4805 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4816 | 1 | — | 0100-giac-1.js |
| symbolNote | 4819 | 20 | — | 0100-giac-1.js |
| inchNote | 4839 | 11 | — | 0100-giac-1.js |
| cutMessage | 4851 | 6 | — | 0100-giac-1.js |
| commit | 4869 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4881 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5146 | 1 | — | 0100-giac-1.js |
| keptStale | 5147 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5149 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5153 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5160 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5204 | 19 | — | 0100-giac-1.js |
| releaseKept | 5225 | 31 | kept | 0100-giac-1.js |
| keptCut | 5261 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5309 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5332 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5342 | 16 | — | 0100-giac-1.js |
| definitionMade | 5358 | 27 | — | 0100-giac-1.js |
| setInput | 5385 | 8 | — | 0100-giac-1.js |
| ansResolved | 5399 | 13 | — | 0110-giac-2.js |
| ansAgain | 5417 | 22 | ansLater | 0110-giac-2.js |
| announce | 5462 | 7 | — | 0110-giac-2.js |
| formBoxes | 5495 | 1 | — | 0110-giac-2.js |
| cfRow | 5497 | 1 | — | 0110-giac-2.js |
| cfCol | 5498 | 1 | — | 0110-giac-2.js |
| cfOp | 5499 | 1 | — | 0110-giac-2.js |
| cfBig | 5500 | 1 | — | 0110-giac-2.js |
| cfT | 5501 | 1 | — | 0110-giac-2.js |
| cfLbl | 5502 | 1 | — | 0110-giac-2.js |
| textWidth | 5602 | 1 | — | 0110-giac-2.js |
| cfTeX | 5604 | 1 | — | 0110-giac-2.js |
| renderTeX | 5605 | 4 | — | 0110-giac-2.js |
| scanBox | 5613 | 11 | — | 0110-giac-2.js |
| boxText | 5625 | 5 | — | 0110-giac-2.js |
| isName | 5630 | 1 | — | 0110-giac-2.js |
| asUnknown | 5633 | 5 | — | 0110-giac-2.js |
| formUnknown | 5641 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5643 | 9 | — | 0110-giac-2.js |
| formVar | 5653 | 5 | — | 0110-giac-2.js |
| formValue | 5658 | 10 | — | 0110-giac-2.js |
| eqNames | 5669 | 4 | — | 0110-giac-2.js |
| countEq | 5673 | 1 | — | 0110-giac-2.js |
| formProblems | 5675 | 36 | — | 0110-giac-2.js |
| formMissing | 5712 | 9 | — | 0110-giac-2.js |
| openForm | 5722 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5843 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5905 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5929 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5979 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5983 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6018 | 7 | — | 0110-giac-2.js |
| showCellPos | 6025 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6030 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6058 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6068 | 1 | — | 0110-giac-2.js |
| buildEquations | 6069 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6103 | 2 | — | 0110-giac-2.js |
| removeEquation | 6105 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6116 | 6 | — | 0110-giac-2.js |
| eqSide | 6123 | 5 | — | 0110-giac-2.js |
| solveExpr | 6128 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6142 | 4 | — | 0110-giac-2.js |
| closeForm | 6146 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6158 | 4 | — | 0110-giac-2.js |
| focusBox | 6165 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6174 | 11 | — | 0110-giac-2.js |
| formEnter | 6188 | 17 | — | 0110-giac-2.js |
| formChanged | 6205 | 63 | — | 0110-giac-2.js |
| revealResult | 6272 | 14 | — | 0110-giac-2.js |
| formInsert | 6287 | 17 | — | 0110-giac-2.js |
| formCalculate | 6304 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6329 | 8 | — | 0110-giac-2.js |
| formRestore | 6337 | 8 | — | 0110-giac-2.js |
| formRemember | 6346 | 19 | — | 0110-giac-2.js |
| keepDraft | 6368 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6373 | 5 | — | 0110-giac-2.js |
| formStep | 6379 | 14 | — | 0110-giac-2.js |
| formClear | 6393 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6404 | 23 | — | 0110-giac-2.js |
| matrixCells | 6428 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6438 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6451 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6468 | 7 | — | 0110-giac-2.js |
| pasteValue | 6477 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6485 | 10 | — | 0110-giac-2.js |
| pastedValues | 6496 | 11 | — | 0110-giac-2.js |
| pasteText | 6509 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6515 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6582 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6591 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6620 | 27 | — | 0110-giac-2.js |
| parseBlock | 6647 | 17 | — | 0110-giac-2.js |
| formPaste | 6664 | 42 | — | 0110-giac-2.js |
| splitTop | 6708 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6719 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6762 | 8 | — | 0110-giac-2.js |
| hasX | 6776 | 1 | — | 0110-giac-2.js |
| hasVar | 6777 | 1 | — | 0110-giac-2.js |
| r6 | 6778 | 1 | — | 0110-giac-2.js |
| eqVars | 6779 | 4 | — | 0110-giac-2.js |
| formGraphable | 6783 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6803 | 11 | — | 0110-giac-2.js |
| around | 6814 | 1 | — | 0110-giac-2.js |
| pairText | 6815 | 1 | — | 0110-giac-2.js |
| formGraph | 6816 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6900 | 11 | — | 0120-giac-3.js |
| plotSystem | 6912 | 15 | — | 0120-giac-3.js |
| matrixRows | 6938 | 15 | — | 0120-giac-3.js |
| graphRoute | 6953 | 32 | — | 0120-giac-3.js |
| graphOf | 6985 | 23 | — | 0120-giac-3.js |
| graphLabel | 7009 | 2 | — | 0120-giac-3.js |
| plottable | 7016 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7025 | 1 | — | 0120-giac-3.js |
| beforeClose | 7027 | 4 | — | 0120-giac-3.js |
| selectBox | 7033 | 17 | — | 0120-giac-3.js |
| firstPart | 7052 | 5 | — | 0120-giac-3.js |
| referenceParts | 7068 | 5 | — | 0120-giac-3.js |
| referenceText | 7073 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7074 | 1 | — | 0120-giac-3.js |
| lineRefs | 7075 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7076 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7098 | 18 | — | 0120-giac-3.js |
| insertText | 7119 | 7 | — | 0120-giac-3.js |
| wrapValue | 7126 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7140 | 7 | — | 0120-giac-3.js |
| roundHowText | 7148 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7154 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7179 | 4 | — | 0120-giac-3.js |
| halfUlp | 7184 | 5 | — | 0120-giac-3.js |
| applyUnc | 7191 | 10 | — | 0120-giac-3.js |
| settlePM | 7205 | 1 | — | 0120-giac-3.js |
| settleUnc | 7210 | 21 | — | 0120-giac-3.js |
| pmRight | 7249 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7250 | 1 | — | 0120-giac-3.js |
| lossKind | 7251 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7266 | 1 | — | 0120-giac-3.js |
| lossFound | 7269 | 17 | — | 0120-giac-3.js |
| settleLoss | 7288 | 31 | — | 0120-giac-3.js |
| lossPreview | 7321 | 6 | — | 0120-giac-3.js |
| decParts | 7329 | 6 | — | 0120-giac-3.js |
| sigDigits | 7336 | 1 | — | 0120-giac-3.js |
| roundSig | 7338 | 12 | — | 0120-giac-3.js |
| decAgree | 7351 | 7 | — | 0120-giac-3.js |
| curPrecision | 7359 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7363 | 1 | — | 0120-giac-3.js |
| ansBack | 7379 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7398 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7401 | 1 | — | 0120-giac-3.js |
| bigTried | 7402 | 1 | — | 0120-giac-3.js |
| hpGet | 7403 | 1 | — | 0120-giac-3.js |
| selUnc | 7407 | 5 | — | 0120-giac-3.js |
| lineUsable | 7413 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7415 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7419 | 5 | — | 0120-giac-3.js |
| refApprox | 7425 | 10 | — | 0120-giac-3.js |
| refineRefs | 7439 | 23 | — | 0120-giac-3.js |
| lineAgain | 7465 | 1 | — | 0120-giac-3.js |
| bigExact | 7466 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7508 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7520 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7526 | 4 | — | 0120-giac-3.js |
| insertResult | 7531 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7569 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7578 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7580 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7586 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7587 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7595 | 1 | — | 0120-giac-3.js |
| renderHistory | 7603 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7642 | 4 | — | 0120-giac-3.js |
| drawOlder | 7646 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7661 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7665 | 12 | — | 0120-giac-3.js |
| historyItem | 7678 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7741 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7767 | 16 | — | 0120-giac-3.js |
| oneItems | 7788 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7789 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7790 | 11 | — | 0120-giac-3.js |
| oneLines | 7801 | 14 | — | 0120-giac-3.js |
| edgeFade | 7817 | 6 | — | 0120-giac-3.js |
| fadeSel | 7827 | 1 | — | 0120-giac-3.js |
| fadesIn | 7828 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7841 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7850 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7876 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7927 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7928 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7936 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7970 | 89 | — | 0120-giac-3.js |
| functionOfX | 8062 | 8 | — | 0120-giac-3.js |
| outerParens | 8071 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8090 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8149 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8159 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8169 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8182 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8186 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8198 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8209 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8212 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8232 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8238 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8239 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8246 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8273 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8293 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8403 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8445 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8634 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8699 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8731 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8751 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9863 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9875 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9898 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9901 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9905 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9922 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9923 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9935 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9946 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10008 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10047 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10162 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10204 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10211 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10212 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10225 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10226 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10227 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10233 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10259 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10267 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10333 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10375 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10384 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10393 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10402 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10412 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10426 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10442 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10447 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10459 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10460 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10461 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10462 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10466 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10469 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10480 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10481 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10496 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10510 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10511 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10513 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10548 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10564 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10579 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10580 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10591 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10604 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10638 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10651 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10791 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10800 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10817 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10826 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10847 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10853 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10874 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10880 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10890 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10905 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10937 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10942 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10981 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11000 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11044 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11111 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11119 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11139 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11144 | 14 | — | 0160-examples.js |
| runStarter | 11158 | 6 | nextOpts | 0160-examples.js |
| useExample | 11306 | 5 | — | 0160-examples.js |
| openExamples | 11311 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11345 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11380 | 7 | — | 0170-catalogs.js |
| catName | 11424 | 1 | — | 0170-catalogs.js |
| openCatalog | 11543 | 73 | — | 0170-catalogs.js |
| catalogRow | 11616 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11649 | 11 | — | 0170-catalogs.js |
| useItem | 11660 | 5 | — | 0170-catalogs.js |
| unitText | 11702 | 5 | — | 0170-catalogs.js |
| loadSugData | 11707 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11714 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11742 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11753 | 15 | — | 0170-catalogs.js |
| unitsIn | 11770 | 14 | — | 0170-catalogs.js |
| unitNote | 11784 | 1 | — | 0170-catalogs.js |
| conversionChips | 11786 | 13 | — | 0170-catalogs.js |
| nameChips | 11801 | 40 | — | 0170-catalogs.js |
| unitCategory | 11842 | 4 | — | 0170-catalogs.js |
| showSuggest | 11846 | 11 | — | 0170-catalogs.js |
| applySuggest | 11858 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11879 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11919 | 62 | — | 0170-catalogs.js |
| argContext | 11986 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12004 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12039 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12067 | 1 | — | 0180-plot.js |
| topParts | 12069 | 12 | — | 0180-plot.js |
| topEquals | 12082 | 9 | — | 0180-plot.js |
| lineItems | 12094 | 28 | — | 0180-plot.js |
| equal2dKey | 12126 | 1 | — | 0180-plot.js |
| equal2dFor | 12127 | 9 | — | 0180-plot.js |
| plotItems | 12136 | 7 | — | 0180-plot.js |
| boxKind | 12144 | 1 | — | 0180-plot.js |
| tRange | 12146 | 1 | — | 0180-plot.js |
| sampleCurve | 12148 | 27 | — | 0180-plot.js |
| marchCells | 12177 | 48 | — | 0180-plot.js |
| gridAxis | 12225 | 1 | — | 0180-plot.js |
| computeImplicit | 12227 | 45 | — | 0180-plot.js |
| implicitWindow | 12273 | 8 | — | 0180-plot.js |
| shownExpr | 12284 | 1 | — | 0180-plot.js |
| setItems | 12285 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12322 | 1 | — | 0190-sliders.js |
| sliderLetters | 12324 | 13 | — | 0190-sliders.js |
| withSliders | 12338 | 4 | — | 0190-sliders.js |
| sliderOf | 12345 | 9 | — | 0190-sliders.js |
| sliderSet | 12354 | 5 | — | 0190-sliders.js |
| sliderNum | 12360 | 5 | — | 0190-sliders.js |
| sliderValues | 12365 | 5 | — | 0190-sliders.js |
| sliderShown | 12370 | 1 | — | 0190-sliders.js |
| sliderBox | 12373 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12499 | 22 | — | 0190-sliders.js |
| sliderGif | 12523 | 39 | — | 0190-sliders.js |
| frameWithBand | 12563 | 12 | — | 0190-sliders.js |
| closedCurve | 12577 | 6 | — | 0190-sliders.js |
| selfCrossings | 12589 | 35 | — | 0190-sliders.js |
| crossesItself | 12624 | 38 | — | 0190-sliders.js |
| overlapShare | 12665 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12701 | 1 | — | 0190-sliders.js |
| curveValue | 12702 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12716 | 23 | — | 0190-sliders.js |
| computeCurves | 12739 | 9 | — | 0190-sliders.js |
| curvesBox | 12749 | 8 | — | 0190-sliders.js |
| drawCurves | 12757 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12777 | 10 | — | 0190-sliders.js |
| openPlot | 12787 | 174 | — | 0190-sliders.js |
| openPlotWith | 12969 | 30 | — | 0190-sliders.js |
| askEngine | 13005 | 4 | — | 0190-sliders.js |
| numValue | 13013 | 4 | — | 0190-sliders.js |
| exactText | 13018 | 4 | — | 0190-sliders.js |
| applyPending | 13023 | 35 | — | 0190-sliders.js |
| compute | 13058 | 84 | — | 0190-sliders.js |
| autoView | 13142 | 50 | — | 0190-sliders.js |
| ctlRoom | 13193 | 4 | — | 0190-sliders.js |
| withoutRoom | 13198 | 5 | — | 0190-sliders.js |
| gifRoom | 13204 | 5 | — | 0190-sliders.js |
| niceStep | 13209 | 6 | — | 0190-sliders.js |
| engineNum | 13216 | 3 | — | 0190-sliders.js |
| fmt | 13220 | 7 | — | 0190-sliders.js |
| gridValues | 13229 | 8 | — | 0190-sliders.js |
| viewOk | 13238 | 4 | — | 0190-sliders.js |
| draw | 13242 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13353 | 27 | — | 0190-sliders.js |
| shortValue | 13382 | 10 | — | 0190-sliders.js |
| zoom | 13392 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13423 | 134 | — | 0190-sliders.js |
| showPoint | 13557 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13583 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13629 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13630 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13635 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13651 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13655 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13656 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13671 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13697 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13704 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13719 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13764 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13765 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13767 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13776 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13787 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13798 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13809 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13833 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13846 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13867 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13874 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13881 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13900 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13920 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13933 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13960 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13962 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13967 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13980 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13988 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13990 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14009 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14032 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14038 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14045 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14064 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14090 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14102 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14115 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14122 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14123 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14125 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14126 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14132 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14149 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14176 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14243 | 56 | — | 0230-area.js |
| syncAreaBox | 14300 | 8 | — | 0230-area.js |
| setAreaOpen | 14310 | 11 | — | 0230-area.js |
| revToggled | 14323 | 11 | — | 0230-area.js |
| revFailed | 14342 | 6 | — | 0230-area.js |
| revLit | 14348 | 1 | — | 0230-area.js |
| revTo3d | 14349 | 25 | — | 0230-area.js |
| revHint | 14376 | 5 | — | 0230-area.js |
| revReady | 14383 | 7 | — | 0230-area.js |
| buildShapes | 14394 | 27 | — | 0230-area.js |
| buildShapes2d | 14421 | 1 | — | 0230-area.js |
| drawShape2d | 14424 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14435 | 19 | — | 0230-area.js |
| areaG | 14454 | 1 | — | 0230-area.js |
| areaTyped | 14458 | 1 | — | 0230-area.js |
| areaPairChanged | 14459 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14526 | 16 | — | 0230-area.js |
| findCrossings | 14544 | 32 | — | 0230-area.js |
| niceNumber | 14578 | 14 | — | 0230-area.js |
| short | 14592 | 1 | — | 0230-area.js |
| numberPart | 14594 | 4 | — | 0230-area.js |
| splitRoots | 14599 | 8 | — | 0230-area.js |
| computeArea | 14610 | 9 | — | 0230-area.js |
| areaKey | 14620 | 4 | — | 0230-area.js |
| showAreaMode | 14624 | 7 | — | 0230-area.js |
| setAreaMode | 14631 | 11 | — | 0230-area.js |
| revealArea | 14643 | 9 | — | 0230-area.js |
| computeAreaOnly | 14653 | 72 | — | 0230-area.js |
| numberPartVec | 14725 | 1 | — | 0230-area.js |
| seriesY | 14728 | 11 | — | 0230-area.js |
| drawArea | 14739 | 88 | — | 0230-area.js |
| fmtK | 14828 | 5 | — | 0230-area.js |
| revState | 14834 | 4 | — | 0230-area.js |
| revUndoable | 14838 | 12 | — | 0230-area.js |
| revRestore | 14850 | 7 | — | 0230-area.js |
| revOpen | 14858 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14877 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14878 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14880 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14883 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14892 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14895 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14907 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14941 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14948 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14956 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14976 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14986 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14990 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15045 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15047 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15185 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15212 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15291 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15433 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15465 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15478 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15494 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15495 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15497 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15509 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15522 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15529 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15533 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15544 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15750 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15767 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15933 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15951 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15954 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15978 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15998 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16005 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16030 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16043 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16109 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16222 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16257 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16270 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16299 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16321 | 1 | — | 0260-volume.js |
| shapeTo3d | 16323 | 7 | — | 0260-volume.js |
| buildVolume3d | 16330 | 141 | — | 0260-volume.js |
| volumeAuto | 16473 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16485 | 5 | — | 0260-volume.js |
| drawSphere | 16492 | 25 | — | 0260-volume.js |
| clearVolume | 16518 | 8 | — | 0260-volume.js |
| setVolumeShade | 16528 | 14 | — | 0260-volume.js |
| solidNow | 16550 | 7 | — | 0260-volume.js |
| showSolidValues | 16557 | 17 | — | 0260-volume.js |
| solidRefresh | 16575 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16580 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16587 | 30 | — | 0260-volume.js |
| volumeSetup | 16618 | 10 | — | 0260-volume.js |
| realRegion | 16638 | 9 | — | 0260-volume.js |
| findRealRegion | 16647 | 58 | — | 0260-volume.js |
| signChanges | 16706 | 9 | — | 0260-volume.js |
| polar | 16715 | 1 | — | 0260-volume.js |
| regionExpr | 16718 | 6 | — | 0260-volume.js |
| regionNumeric | 16726 | 10 | — | 0260-volume.js |
| regionDigits | 16737 | 1 | — | 0260-volume.js |
| regionExact | 16743 | 1 | — | 0260-volume.js |
| regionIntegral | 16746 | 9 | — | 0260-volume.js |
| aboutValue | 16756 | 1 | — | 0260-volume.js |
| computeVolume | 16759 | 32 | — | 0260-volume.js |
| encOffer | 16794 | 9 | — | 0260-volume.js |
| computeSurface | 16805 | 64 | — | 0260-volume.js |
| encD | 16892 | 1 | — | 0260-volume.js |
| encGrid | 16894 | 5 | — | 0260-volume.js |
| encParts | 16900 | 22 | — | 0260-volume.js |
| encEdge | 16924 | 14 | — | 0260-volume.js |
| nearSimples | 16939 | 12 | — | 0260-volume.js |
| nearSimple | 16951 | 1 | — | 0260-volume.js |
| shiftSq | 16953 | 1 | — | 0260-volume.js |
| encValues | 16955 | 1 | — | 0260-volume.js |
| encRound | 16957 | 39 | — | 0260-volume.js |
| encRect | 16998 | 33 | — | 0260-volume.js |
| encSum | 17033 | 28 | — | 0260-volume.js |
| encNumeric | 17063 | 6 | — | 0260-volume.js |
| encText | 17070 | 12 | — | 0260-volume.js |
| encExpr | 17084 | 13 | — | 0260-volume.js |
| encIntegral | 17099 | 20 | — | 0260-volume.js |
| encRegion | 17122 | 34 | — | 0260-volume.js |
| computeEnclosed | 17157 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17246 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17247 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17261 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17278 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17280 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17379 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17451 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17468 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17468 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17470 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17477 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17492 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17500 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17506 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17540 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17550 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17561 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17645 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17651 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17669 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17742 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17744 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17753 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17778 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17809 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17875 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17895 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17908 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17919 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17920 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17926 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17976 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17977 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17983 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18007 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18016 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18047 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18054 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18057 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18064 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18082 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18086 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18101 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18106 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18107 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18282 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18295 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18345 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18353 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18369 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18403 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18421 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18422 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18429 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18435 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18447 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18452 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18467 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18486 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18507 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18557 | 10 | — | 0290-3d-plot-1.js |
| labText | 18568 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18571 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18572 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18583 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18598 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18603 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18622 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18637 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18666 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18668 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18670 | 1 | — | 0290-3d-plot-1.js |
| digits | 18672 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18682 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18686 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18693 | 29 | — | 0290-3d-plot-1.js |
| digText | 18723 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18732 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18734 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18736 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18740 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18752 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18832 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18841 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18857 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18864 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19028 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19055 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19084 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19105 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19117 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19130 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19143 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19203 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19206 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19235 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19313 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19344 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19386 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19432 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19439 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19445 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19454 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19459 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19465 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19466 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19467 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19471 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19472 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19473 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19481 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19533 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19557 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19614 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19644 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19675 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19699 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19706 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19761 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19768 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19979 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19998 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20041 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20044 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20045 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20047 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20051 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20057 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20172 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20220 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20240 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20375 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20388 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20445 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20566 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20731 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20774 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20974 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20995 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20997 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21008 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21027 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21058 | 1 | — | 0310-3d-plot-3.js |
| pp | 21060 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21063 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21070 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21080 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21087 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21125 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21165 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21173 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21180 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21210 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21212 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21219 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21236 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21250 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21325 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21440 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21510 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21539 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21592 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21617 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21676 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21688 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21940 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21944 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22727 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22740 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22761 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22792 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23012 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23013 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23015 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23024 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23025 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23027 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23030 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23031 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23037 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23048 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23049 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23062 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23095 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23107 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23127 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23150 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23174 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23195 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23210 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23230 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23255 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23265 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23288 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23317 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23839 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23845 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23847 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23866 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23924 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23928 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23934 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23942 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23954 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24154 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24157 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24160 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24161 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24162 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24188 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24195 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24207 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24216 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24236 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24259 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24265 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24269 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24288 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24326 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24370 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24404 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24406 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24407 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24413 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24415 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24427 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24440 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24452 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24463 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24482 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24495 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24517 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24524 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24536 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24541 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24586 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24614 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24629 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24666 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24734 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24943 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24968 | 14 | — | 0380-user-definitions.js |
| noteNames | 24983 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24999 | 26 | — | 0380-user-definitions.js |
| renameDef | 25029 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25038 | 1 | — | 0380-user-definitions.js |
| openDefs | 25039 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25186 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25194 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25212 | 9 | — | 0390-exchange-rates.js |
| openRates | 25221 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25255 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25265 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25266 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25275 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25286 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25296 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25340 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25360 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25371 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25384 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25397 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25398 | 47 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25448 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25461 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25468 | 12 | — | 0400-history-search-selection.js |
| selMore | 25480 | 61 | — | 0400-history-search-selection.js |
| numbersTo | 25542 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25547 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25558 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25563 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25580 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25585 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25610 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25635 | 12 | — | 0410-memory-keys.js |
| showMemory | 25647 | 4 | — | 0410-memory-keys.js |
| memOp | 25651 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25704 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25721 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25731 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25737 | 5 | — | 0420-what-is-new.js |
| closeNews | 25744 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25745 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25790 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25813 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25814 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25817 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25828 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25830 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25859 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25869 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25874 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25883 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25933 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25935 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25951 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25960 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25968 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25985 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26007 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26025 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26032 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 26048 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26051 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26057 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26066 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26076 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26087 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26110 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26131 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26132 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26146 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26152 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26158 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26173 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26277 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26284 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26312 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26318 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26327 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26334 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26343 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26348 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26353 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26354 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26355 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26364 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26369 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26380 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26387 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26411 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26414 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26431 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26462 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26469 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26472 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26475 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26479 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26490 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26509 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26724 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26742 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26744 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26752 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26755 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26764 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26771 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26778 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26806 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26807 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26811 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26823 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26837 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26899 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26932 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27021 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27034 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27067 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27130 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27132 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27168 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27175 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27177 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27178 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27180 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27180 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27181 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27183 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27185 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27186 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27189 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27193 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27193 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27195 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27196 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27197 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27199 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27201 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27214 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27220 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27223 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27224 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27228 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27289 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27299 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27309 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27412 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27487 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27537 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27610 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27650 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27655 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27661 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27719 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27726 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27728 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27748 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27749 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27750 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27752 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27755 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27756 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27802 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27817 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27821 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27827 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27833 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27879 | 1 | — | 0450-conversion.js |
| fuelFrom | 27880 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27883 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27902 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27904 | 5 | — | 0460-statistics-1.js |
| statNum | 27910 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27925 | 5 | — | 0460-statistics-1.js |
| statVal | 27934 | 4 | — | 0460-statistics-1.js |
| statPlain | 27945 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27966 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27978 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27989 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28002 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28009 | 4 | — | 0460-statistics-1.js |
| statMedian | 28019 | 1 | — | 0460-statistics-1.js |
| statSum | 28023 | 5 | — | 0460-statistics-1.js |
| statOne | 28029 | 17 | — | 0460-statistics-1.js |
| allSame | 28049 | 1 | — | 0460-statistics-1.js |
| statLine | 28052 | 17 | — | 0460-statistics-1.js |
| statR2 | 28071 | 10 | — | 0460-statistics-1.js |
| statModels | 28082 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28201 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28211 | 14 | — | 0460-statistics-1.js |
| slipKey | 28253 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28255 | 155 | — | 0460-statistics-1.js |
| importDecode | 28425 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28442 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28463 | 7 | — | 0460-statistics-1.js |
| importParse | 28471 | 33 | — | 0460-statistics-1.js |
| importFailText | 28504 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28515 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28530 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28605 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28629 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28635 | 2 | — | 0460-statistics-1.js |
| noteWord | 28638 | 1 | — | 0460-statistics-1.js |
| noteUses | 28640 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28649 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29300 | 9 | — | 0460-statistics-1.js |
| DISTS | 29310 | 7 | — | 0460-statistics-1.js |
| distCheck | 29319 | 7 | — | 0460-statistics-1.js |
| distPdf | 29327 | 14 | — | 0460-statistics-1.js |
| distMoments | 29359 | 7 | — | 0470-statistics-2.js |
| distRange | 29366 | 8 | — | 0470-statistics-2.js |
| distExpr | 29380 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29397 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29440 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29468 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29484 | 8 | — | 0470-statistics-2.js |
| tickNum | 29492 | 1 | — | 0470-statistics-2.js |
| binStep | 29496 | 10 | — | 0470-statistics-2.js |
| statPoly | 29507 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29528 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29530 | 1 | — | 0470-statistics-2.js |
| statsWith | 29534 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29540 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30240 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30603 | 1 | — | 0480-tools-1.js |
| toolMatches | 30604 | 6 | — | 0480-tools-1.js |
| toolTexts | 30615 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30628 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30637 | 4 | — | 0480-tools-1.js |
| toolMoment | 30646 | 1 | — | 0480-tools-1.js |
| toolCopy | 30647 | 1 | — | 0480-tools-1.js |
| toolKeep | 30648 | 1 | — | 0480-tools-1.js |
| toolMemo | 30650 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30651 | 1 | — | 0480-tools-1.js |
| itApi | 30652 | 8 | — | 0480-tools-1.js |
| loadCAD | 30661 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30667 | 4 | — | 0480-tools-1.js |
| cadApi | 30671 | 12 | — | 0480-tools-1.js |
| openCAD | 30683 | 4 | — | 0480-tools-1.js |
| pickCad | 30689 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30714 | 8 | — | 0480-tools-1.js |
| cadArrived | 30722 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30749 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30752 | 4 | — | 0480-tools-1.js |
| arApi | 30758 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30765 | 3 | — | 0480-tools-1.js |
| loadTech | 30771 | 4 | — | 0480-tools-1.js |
| jsonOf | 30775 | 1 | — | 0480-tools-1.js |
| techApi | 30776 | 23 | — | 0480-tools-1.js |
| openTech | 30799 | 3 | — | 0480-tools-1.js |
| addToolLine | 30804 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30817 | 1 | — | 0480-tools-1.js |
| itKindOf | 30822 | 15 | — | 0480-tools-1.js |
| itWork | 30837 | 4 | — | 0480-tools-1.js |
| itPreview | 30842 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30851 | 6 | — | 0480-tools-1.js |
| updateItBand | 30860 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30876 | 3 | — | 0480-tools-1.js |
| useTool | 30879 | 11 | — | 0480-tools-1.js |
| toolRow | 30890 | 5 | — | 0480-tools-1.js |
| openTools | 30895 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30938 | 2 | — | 0480-tools-1.js |
| PV | 30941 | 23 | — | 0480-tools-1.js |
| PHYS | 30966 | 144 | — | 0480-tools-1.js |
| sigDigits | 31111 | 8 | — | 0480-tools-1.js |
| sigRound | 31121 | 13 | — | 0480-tools-1.js |
| unitShow | 31135 | 1 | — | 0480-tools-1.js |
| supNum | 31136 | 1 | — | 0480-tools-1.js |
| unitDim | 31139 | 8 | — | 0480-tools-1.js |
| physValue | 31149 | 11 | — | 0480-tools-1.js |
| physParse | 31161 | 6 | — | 0480-tools-1.js |
| physSolve | 31168 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31208 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31405 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31406 | 1 | — | 0480-tools-1.js |
| prRng | 31409 | 5 | — | 0480-tools-1.js |
| prGcd | 31414 | 1 | — | 0480-tools-1.js |
| prQ | 31415 | 1 | — | 0480-tools-1.js |
| prQtext | 31416 | 1 | — | 0480-tools-1.js |
| prPoly | 31419 | 9 | — | 0480-tools-1.js |
| prMake | 31429 | 75 | — | 0480-tools-1.js |
| prSteps | 31505 | 1 | — | 0480-tools-1.js |
| prAsk | 31506 | 6 | — | 0480-tools-1.js |
| prAnswer | 31513 | 8 | — | 0480-tools-1.js |
| prParts | 31522 | 7 | — | 0480-tools-1.js |
| prJudge | 31530 | 23 | — | 0480-tools-1.js |
| prHint | 31554 | 11 | — | 0480-tools-1.js |
| prRedo | 31565 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31566 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31567 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31571 | 2 | — | 0480-tools-1.js |
| prIsIT | 31573 | 1 | — | 0480-tools-1.js |
| prSub | 31574 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31575 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31576 | 76 | — | 0480-tools-1.js |
| prAskIT | 31652 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31678 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31690 | 18 | — | 0480-tools-1.js |
| prHintIT | 31709 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31737 | 32 | — | 0480-tools-1.js |
| itGoName | 31885 | 6 | — | 0490-tools-2.js |
| itGo | 31891 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31896 | 23 | — | 0490-tools-2.js |
| openITIndex | 31919 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31933 | 13 | — | 0490-tools-2.js |
| prPrint | 31946 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31956 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32066 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32150 | 1 | — | 0490-tools-2.js |
| cardOf | 32159 | 1 | — | 0490-tools-2.js |
| levelName | 32160 | 1 | — | 0490-tools-2.js |
| openLearn | 32161 | 30 | — | 0490-tools-2.js |
| cardGraph | 32192 | 34 | — | 0490-tools-2.js |
| cardExample | 32229 | 18 | — | 0490-tools-2.js |
| cardSection | 32247 | 1 | — | 0490-tools-2.js |
| symLearned | 32264 | 1 | — | 0490-tools-2.js |
| symDictInto | 32265 | 26 | — | 0490-tools-2.js |
| symExample | 32293 | 5 | — | 0490-tools-2.js |
| symSlider | 32299 | 25 | — | 0490-tools-2.js |
| openSymCard | 32325 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32352 | 33 | — | 0490-tools-2.js |
| openCard | 32386 | 34 | — | 0490-tools-2.js |
| autoArgs | 32421 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32431 | 27 | — | 0490-tools-2.js |
| keyWhere | 32462 | 8 | — | 0490-tools-2.js |
| howShown | 32470 | 1 | — | 0490-tools-2.js |
| howGo | 32471 | 1 | — | 0490-tools-2.js |
| howRow | 32472 | 9 | — | 0490-tools-2.js |
| cardForLine | 32482 | 24 | — | 0490-tools-2.js |
| cardKeys | 32507 | 1 | — | 0490-tools-2.js |
| cardHow | 32512 | 7 | — | 0490-tools-2.js |
| lsE | 32520 | 1 | — | 0490-tools-2.js |
| lsS | 32521 | 1 | — | 0490-tools-2.js |
| lessonFill | 32532 | 10 | — | 0490-tools-2.js |
| prHow | 32543 | 1 | — | 0490-tools-2.js |
| unitSheet | 32546 | 10 | — | 0490-tools-2.js |
| newestLine | 32559 | 1 | — | 0490-tools-2.js |
| openToolId | 32560 | 1 | — | 0490-tools-2.js |
| open3dTry | 32561 | 7 | — | 0490-tools-2.js |
| needLine | 32568 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32569 | 36 | — | 0490-tools-2.js |
| openAppCard | 32605 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32624 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32629 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32637 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32649 | 8 | — | 0500-lists.js |
| openLists | 32657 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32667 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32724 | 2 | — | 0510-result-actions.js |
| copyActs | 32726 | 1 | — | 0510-result-actions.js |
| valueSheet | 32727 | 6 | — | 0510-result-actions.js |
| resultSheet | 32735 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32749 | 7 | — | 0510-result-actions.js |
| keepResult | 32761 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32928 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33130 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33163 | 10 | — | 0520-settings.js |
| fitBar | 33177 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33188 | 10 | — | 0520-settings.js |
| precisionSheet | 33199 | 14 | — | 0520-settings.js |
| cycle | 33213 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33239 | 5 | — | 0530-about.js |
| shareApp | 33245 | 6 | — | 0530-about.js |
| sendFeedback | 33253 | 9 | — | 0530-about.js |
| openAbout | 33262 | 51 | — | 0530-about.js |
| loadLicenses | 33314 | 10 | — | 0530-about.js |
| openLicenses | 33324 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33354 | 1 | — | 0540-pro.js |
| proPrompt | 33360 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33397 | 5 | — | 0540-pro.js |
| openTerms | 33405 | 1 | — | 0540-pro.js |
| cautionLine | 33411 | 4 | — | 0540-pro.js |
| joinSentences | 33416 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33421 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33433 | 1 | — | 0540-pro.js |
| PRO_LINE | 33435 | 24 | — | 0540-pro.js |
| PRO_INFO | 33460 | 32 | — | 0540-pro.js |
| proFeatures | 33496 | 7 | — | 0540-pro.js |
| proIco | 33526 | 6 | — | 0540-pro.js |
| freeFeatures | 33533 | 6 | — | 0540-pro.js |
| openPro | 33539 | 7 | — | 0540-pro.js |
| proStrip | 33550 | 18 | — | 0540-pro.js |
| fillPro | 33568 | 78 | — | 0540-pro.js |
| buyPro | 33646 | 4 | — | 0540-pro.js |
| restorePro | 33650 | 5 | — | 0540-pro.js |
| proChanged | 33656 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33672 | 30 | — | 0550-export.js |
| plainNumber | 33703 | 5 | — | 0550-export.js |
| clearHistImport | 33716 | 4 | histImport | 0550-export.js |
| importHistory | 33720 | 6 | histImport | 0550-export.js |
| csvContext | 33741 | 6 | — | 0550-export.js |
| readContext | 33747 | 13 | — | 0550-export.js |
| mapSnapshot | 33760 | 1 | — | 0550-export.js |
| fitFormOk | 33765 | 1 | — | 0550-export.js |
| histArith | 33766 | 16 | — | 0550-export.js |
| histValueOk | 33782 | 1 | — | 0550-export.js |
| histDec | 33790 | 1 | — | 0550-export.js |
| histKindCell | 33796 | 1 | — | 0550-export.js |
| histSolFits | 33802 | 7 | — | 0550-export.js |
| histValueFits | 33812 | 14 | — | 0550-export.js |
| histToolFromFile | 33830 | 15 | — | 0550-export.js |
| histKeyExpr | 33846 | 1 | — | 0550-export.js |
| histFromComma | 33848 | 7 | — | 0550-export.js |
| histFromFile | 33859 | 6 | — | 0550-export.js |
| histExprFromFile | 33868 | 4 | — | 0550-export.js |
| histMinute | 33874 | 1 | — | 0550-export.js |
| histFileSame | 33887 | 24 | — | 0550-export.js |
| histAnswerKey | 33914 | 6 | — | 0550-export.js |
| histSameLine | 33920 | 7 | — | 0550-export.js |
| renumberRead | 33931 | 13 | histNo | 0550-export.js |
| histTimeFromFile | 33945 | 6 | — | 0550-export.js |
| parseHistoryFile | 33952 | 69 | — | 0550-export.js |
| histCsvKey | 34028 | 1 | — | 0550-export.js |
| readHistoryFile | 34037 | 69 | histPinned | 0550-export.js |
| historyFileText | 34110 | 1 | — | 0550-export.js |
| exportHistory | 34113 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34144 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34149 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34157 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34167 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34173 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34182 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34200 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34230 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34253 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34260 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34295 | 7 | — | 0570-back-pause.js |
| resetKeys | 34306 | 20 | — | 0570-back-pause.js |
| resetSheet | 34326 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34351 | 12 | — | 0570-back-pause.js |
| undoReady | 34365 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34369 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34371 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34374 | 7 | — | 0570-back-pause.js |
| resetAll | 34381 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34411 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34417 | 10 | — | 0570-back-pause.js |
| resetUndo | 34427 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34487 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34496 | 9 | — | 0570-back-pause.js |
| plainObj | 34505 | 1 | — | 0570-back-pause.js |
| nameOk | 34507 | 1 | — | 0570-back-pause.js |
| textOk | 34508 | 1 | — | 0570-back-pause.js |
| defVarOk | 34509 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34510 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34513 | 2 | — | 0570-back-pause.js |
| backupValue | 34516 | 51 | — | 0570-back-pause.js |
| backupCheck | 34570 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34619 | 4 | — | 0570-back-pause.js |
| utf8Size | 34644 | 10 | — | 0570-back-pause.js |
| megabytes | 34654 | 1 | — | 0570-back-pause.js |
| groupedInt | 34655 | 1 | — | 0570-back-pause.js |
| backupOver | 34657 | 35 | — | 0570-back-pause.js |
| backupData | 34693 | 23 | — | 0570-back-pause.js |
| backupExport | 34716 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34753 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34767 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34785 | 13 | — | 0570-back-pause.js |
| backupArrived | 34799 | 7 | — | 0570-back-pause.js |
| backupSheet | 34807 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34837 | 12 | — | 0570-back-pause.js |
| backupApply | 34849 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34897 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34898 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34931 | 3 | — | 0580-boot.js |
| activeSkin | 34934 | 1 | — | 0580-boot.js |
| skinFace | 34936 | 6 | — | 0580-boot.js |
| openSettingAt | 34943 | 8 | — | 0580-boot.js |
| openThemes | 34952 | 5 | — | 0580-boot.js |
| closeSkinTip | 34962 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34963 | 21 | skinTip | 0580-boot.js |
| tellBars | 34987 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34997 | 7 | — | 0580-boot.js |
| addKeyHint | 35005 | 4 | — | 0580-boot.js |
| syncKeyHints | 35009 | 6 | — | 0580-boot.js |
| fitKeyHints | 35017 | 13 | — | 0580-boot.js |
| applyTheme | 35031 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35062 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35086 | 20 | — | 0580-boot.js |
| chooseLanguage | 35109 | 5 | — | 0580-boot.js |
| langAutoLabel | 35115 | 5 | — | 0580-boot.js |
| langAutoNote | 35120 | 1 | — | 0580-boot.js |
| setLanguage | 35121 | 25 | — | 0580-boot.js |
| boot | 35170 | 28 | — | 0580-boot.js |
| startupMark | 35203 | 8 | — | 0580-boot.js |
| startEngine | 35211 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
