# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,714、ページの関数の一番上の関数 1,563、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22131 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29849 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28910 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23504 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21875 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4960 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26770 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24921 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15708 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33275 | 202 | settings | 0520-settings.js |
| liquidPaint | 20961 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24141 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8552 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPlot | 12921 | 189 | sliders (1.15.0) | 0190-sliders.js |
| openPhysicsTool | 31553 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19955 | 177 | 3D plot | 0300-3d-plot-2.js |
| build3d | 18289 | 176 | 3D plot | 0290-3d-plot-1.js |
| compute3d | 19048 | 164 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15931 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20753 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30583 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28516 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25226 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31311 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16495 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10762 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15455 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15210 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13578 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20427 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10910 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1426 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2416 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27000 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1324 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10285 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1433 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1922 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2157 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25399 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7709 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2381 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25527 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28789 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1430 | 45 | 2 | keepLine, releaseKept |
| histSel | 1406 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1435 | 7 | 2 | liveCell, liveCellOff |
| page | 1717 | 7 | 2 | setPage, settingsChanged |
| sugData | 11787 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35342 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1406 | 4 | 2 | closeNews, showNews |
| memory | 1408 | 4 | 2 | memAdd, memOp |
| fromBand | 1436 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4937 | 3 | 2 | commit, commitWork |
| stopping | 4937 | 3 | 2 | commit, commitWork |
| skinTip | 35407 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1406 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1435 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1506 | 2 | 2 | autoFold, foldKeys |
| refitT | 588 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 666 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1406 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1434 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4937 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11249 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11787 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11787 | 1 | 2 | keepLine, updateSuggest |
| histImport | 34071 | 1 | 2 | clearHistImport, importHistory |
| S | 634 | 79 | 1 | openSettings |
| NF | 705 | 46 | 1 | applyNumFmt |
| commaMode | 705 | 36 | 1 | applyNumFmt |
| engineReady | 2984 | 11 | 1 | startEngine |
| ansNos | 1341 | 8 | 1 | setAnsNos |
| PRO | 911 | 6 | 1 | proChanged |
| keysFolded | 1966 | 6 | 1 | foldKeys |
| dualKeys | 1922 | 5 | 1 | applyDualKeys |
| histTouching | 1449 | 4 | 1 | histTouchEnd |
| rpnKeys | 1875 | 4 | 1 | buildKeypad |
| digitsSeen | 26215 | 4 | 1 | digitsMark |
| histReveal | 1439 | 3 | 1 | revealHistLine |
| pinch | 1566 | 3 | 1 | bindPinch |
| olderJob | 7709 | 3 | 1 | renderHistory |
| engineName | 33578 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1434 | 2 | 1 | showPreview |
| progEl | 2094 | 2 | 1 | progBand |
| previewTimer | 2984 | 2 | 1 | exprChanged |
| busyTimer | 4937 | 2 | 1 | commitWork |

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
| textMax | 566 | 1 | — | 0040-settings.js |
| clampText | 567 | 1 | — | 0040-settings.js |
| textFactor | 568 | 1 | — | 0040-settings.js |
| textScale | 569 | 1 | — | 0040-settings.js |
| histScale | 570 | 1 | — | 0040-settings.js |
| wrapMode | 578 | 1 | — | 0040-settings.js |
| wrapChars | 579 | 1 | — | 0040-settings.js |
| applyWrap | 580 | 5 | — | 0040-settings.js |
| applyTextSize | 589 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 605 | 5 | refitT | 0040-settings.js |
| setTextFactor | 612 | 8 | — | 0040-settings.js |
| saveSettings | 667 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 687 | 4 | — | 0050-number-format.js |
| localeFormat | 694 | 11 | — | 0050-number-format.js |
| groupLike | 712 | 14 | — | 0050-number-format.js |
| applyNumFmt | 727 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 746 | 13 | — | 0050-number-format.js |
| isDigit | 759 | 1 | — | 0050-number-format.js |
| ungroupDots | 765 | 4 | — | 0050-number-format.js |
| toInternal | 769 | 10 | — | 0050-number-format.js |
| toDisplay | 780 | 8 | — | 0050-number-format.js |
| mathSource | 791 | 13 | — | 0050-number-format.js |
| commaMath | 805 | 17 | — | 0050-number-format.js |
| decSign | 823 | 1 | — | 0050-number-format.js |
| digitSpaces | 835 | 20 | — | 0050-number-format.js |
| groupedRun | 858 | 11 | — | 0050-number-format.js |
| formatProblem | 870 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 912 | 8 | — | 0060-pro.js |
| proOffered | 920 | 1 | — | 0060-pro.js |
| hasPro | 921 | 1 | — | 0060-pro.js |
| proGate | 992 | 6 | — | 0060-pro.js |
| maxPrecision | 998 | 1 | — | 0060-pro.js |
| try3dLeft | 1008 | 4 | — | 0060-pro.js |
| can3d | 1012 | 1 | — | 0060-pro.js |
| may3d | 1014 | 1 | — | 0060-pro.js |
| open3dOk | 1016 | 6 | — | 0060-pro.js |
| startTry3d | 1022 | 6 | — | 0060-pro.js |
| endTry3d | 1029 | 7 | — | 0060-pro.js |
| showTry3d | 1036 | 1 | — | 0060-pro.js |
| trycadLeft | 1041 | 1 | — | 0060-pro.js |
| trycadMark | 1045 | 1 | — | 0060-pro.js |
| trycadWasOn | 1046 | 1 | — | 0060-pro.js |
| cadOk | 1047 | 12 | — | 0060-pro.js |
| endTrycad | 1059 | 6 | — | 0060-pro.js |
| left3d | 1067 | 6 | — | 0060-pro.js |
| reviewApi | 1097 | 4 | — | 0060-pro.js |
| reviewRec | 1101 | 1 | — | 0060-pro.js |
| installTime | 1109 | 6 | — | 0060-pro.js |
| reviewWhy | 1116 | 22 | — | 0060-pro.js |
| reviewMoment | 1139 | 6 | — | 0060-pro.js |
| askReview | 1145 | 6 | — | 0060-pro.js |
| reviewNote | 1151 | 1 | — | 0060-pro.js |
| noteUse | 1157 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1162 | 9 | — | 0060-pro.js |
| reviewDone | 1172 | 7 | — | 0060-pro.js |
| decimalsOnly | 1186 | 1 | — | 0060-pro.js |
| optsFor | 1187 | 4 | — | 0060-pro.js |
| addNotes | 1194 | 4 | — | 0060-pro.js |
| exactBeside | 1201 | 4 | — | 0060-pro.js |
| plainerForms | 1205 | 16 | — | 0060-pro.js |
| engineOpts | 1221 | 7 | — | 0060-pro.js |
| timeLimit | 1231 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1249 | 14 | — | 0070-history.js |
| histLineCheck | 1289 | 16 | — | 0070-history.js |
| validAnsNo | 1305 | 1 | — | 0070-history.js |
| histNoOf | 1323 | 1 | — | 0070-history.js |
| numberLines | 1326 | 6 | histNo | 0070-history.js |
| ansSkip | 1340 | 1 | — | 0070-history.js |
| setAnsNos | 1349 | 4 | ansNos | 0070-history.js |
| ansOf | 1355 | 13 | — | 0070-history.js |
| ansFollowHistory | 1370 | 12 | — | 0070-history.js |
| ansNowIndex | 1383 | 6 | — | 0070-history.js |
| saveHistoryNow | 1396 | 1 | — | 0070-history.js |
| trimHistory | 1399 | 6 | — | 0070-history.js |
| clip | 1411 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1460 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1466 | 1 | — | 0080-elements-1.js |
| histUser | 1467 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1468 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1494 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1509 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1520 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1542 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1548 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1567 | 1 | — | 0080-elements-1.js |
| pinchApply | 1570 | 9 | — | 0080-elements-1.js |
| freezeLong | 1583 | 9 | — | 0080-elements-1.js |
| thawLong | 1592 | 1 | — | 0080-elements-1.js |
| bindPinch | 1593 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1703 | 1 | — | 0080-elements-1.js |
| makeKey | 1742 | 44 | — | 0080-elements-1.js |
| bindPress | 1789 | 26 | — | 0080-elements-1.js |
| openVarPop | 1818 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1832 | 1 | — | 0080-elements-1.js |
| symPage | 1836 | 22 | — | 0080-elements-1.js |
| symFields | 1859 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1876 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1924 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1947 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1948 | 12 | — | 0080-elements-1.js |
| foldKeys | 1967 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1983 | 35 | — | 0080-elements-1.js |
| setPage | 2018 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2031 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2044 | 9 | — | 0080-elements-1.js |
| progOn | 2064 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2065 | 4 | — | 0080-elements-1.js |
| progType | 2070 | 7 | — | 0080-elements-1.js |
| progInt | 2078 | 5 | — | 0080-elements-1.js |
| progParts | 2083 | 11 | — | 0080-elements-1.js |
| progBand | 2095 | 10 | progEl | 0080-elements-1.js |
| progSave | 2105 | 1 | — | 0080-elements-1.js |
| rpnClean | 2121 | 9 | — | 0080-elements-1.js |
| rpnItem | 2131 | 8 | — | 0080-elements-1.js |
| rpnLine | 2140 | 1 | — | 0080-elements-1.js |
| rpnFill | 2142 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2149 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2156 | 1 | — | 0080-elements-1.js |
| rpnSave | 2158 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2159 | 1 | — | 0080-elements-1.js |
| rpnKey | 2163 | 7 | — | 0080-elements-1.js |
| rpnArg | 2173 | 14 | — | 0080-elements-1.js |
| rpnWork | 2190 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2200 | 1 | — | 0080-elements-1.js |
| rpnTake | 2201 | 15 | — | 0080-elements-1.js |
| rpnOp | 2216 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2241 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2252 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2263 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2269 | 7 | — | 0080-elements-1.js |
| rpnShown | 2280 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2293 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2324 | 6 | — | 0080-elements-1.js |
| progRefresh | 2331 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2336 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2382 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2387 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2405 | 8 | — | 0080-elements-1.js |
| tgt | 2417 | 1 | — | 0080-elements-1.js |
| targetChanged | 2418 | 1 | — | 0080-elements-1.js |
| boxSelected | 2420 | 1 | — | 0080-elements-1.js |
| insert | 2421 | 32 | — | 0080-elements-1.js |
| naturalKey | 2458 | 17 | — | 0080-elements-1.js |
| naturalMove | 2477 | 11 | — | 0080-elements-1.js |
| mlOn | 2495 | 1 | — | 0080-elements-1.js |
| mlLoad | 2496 | 10 | — | 0080-elements-1.js |
| mlSetup | 2507 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2536 | 1 | — | 0080-elements-1.js |
| mlFromField | 2539 | 12 | — | 0080-elements-1.js |
| mlChanged | 2552 | 12 | — | 0080-elements-1.js |
| mlTidy | 2567 | 5 | — | 0080-elements-1.js |
| mlWords | 2573 | 5 | — | 0080-elements-1.js |
| mlTeX | 2583 | 15 | — | 0080-elements-1.js |
| mlInsert | 2599 | 11 | — | 0080-elements-1.js |
| mlAction | 2611 | 9 | — | 0080-elements-1.js |
| action | 2620 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2710 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2828 | 14 | — | 0080-elements-1.js |
| autosize | 2842 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2864 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2871 | 15 | — | 0080-elements-1.js |
| revealX | 2886 | 15 | — | 0080-elements-1.js |
| focusExpr | 2901 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2919 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2951 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2967 | 7 | — | 0090-elements-2.js |
| normalizeField | 2974 | 7 | — | 0090-elements-2.js |
| noteField | 2991 | 9 | — | 0090-elements-2.js |
| stepField | 3000 | 13 | — | 0090-elements-2.js |
| syncTyping | 3015 | 1 | — | 0090-elements-2.js |
| exprChanged | 3016 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3037 | 1 | — | 0090-elements-2.js |
| updateMathView | 3041 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3071 | 8 | — | 0090-elements-2.js |
| mathMarks | 3082 | 9 | — | 0090-elements-2.js |
| naturalSource | 3094 | 8 | — | 0090-elements-2.js |
| revealAt | 3102 | 10 | — | 0090-elements-2.js |
| revealIn | 3113 | 5 | — | 0090-elements-2.js |
| inputNotes | 3147 | 80 | — | 0090-elements-2.js |
| withNotes | 3228 | 10 | — | 0090-elements-2.js |
| previewFor | 3240 | 25 | — | 0090-elements-2.js |
| runPreview | 3265 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3302 | 16 | — | 0090-elements-2.js |
| shownText | 3319 | 6 | — | 0090-elements-2.js |
| displayResult | 3325 | 6 | — | 0090-elements-2.js |
| copyResultText | 3333 | 5 | — | 0090-elements-2.js |
| latexOf | 3341 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3375 | 20 | — | 0090-elements-2.js |
| ungroupText | 3397 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3403 | 4 | — | 0090-elements-2.js |
| resultText | 3407 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3418 | 40 | — | 0090-elements-2.js |
| supText | 3471 | 1 | — | 0090-elements-2.js |
| topApprox | 3473 | 13 | — | 0090-elements-2.js |
| resultLines | 3487 | 7 | — | 0090-elements-2.js |
| hasUnits | 3495 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3500 | 7 | — | 0090-elements-2.js |
| numberNodes | 3510 | 41 | — | 0090-elements-2.js |
| plainInto | 3552 | 13 | — | 0090-elements-2.js |
| groupText | 3571 | 14 | — | 0090-elements-2.js |
| mathWords | 3589 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3653 | 8 | — | 0090-elements-2.js |
| mjLoad | 3667 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3687 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3724 | 7 | — | 0090-elements-2.js |
| showResult | 3731 | 20 | — | 0090-elements-2.js |
| fitLines | 3753 | 27 | — | 0090-elements-2.js |
| mathResult | 3786 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3926 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3927 | 6 | — | 0090-elements-2.js |
| endsOpen | 3934 | 1 | — | 0090-elements-2.js |
| localMessage | 3935 | 13 | — | 0090-elements-2.js |
| sayable | 3956 | 1 | — | 0090-elements-2.js |
| POLE | 3957 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3958 | 1 | — | 0090-elements-2.js |
| typedCall | 3960 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3971 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3984 | 1 | — | 0100-giac-1.js |
| casKind | 3985 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4004 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4016 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4026 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4036 | 10 | — | 0100-giac-1.js |
| casHint | 4048 | 13 | — | 0100-giac-1.js |
| casLoad | 4064 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4068 | 9 | — | 0100-giac-1.js |
| casFailText | 4079 | 1 | — | 0100-giac-1.js |
| casPlain | 4086 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4087 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4092 | 6 | — | 0100-giac-1.js |
| casSame | 4099 | 5 | — | 0100-giac-1.js |
| casNum | 4120 | 6 | — | 0100-giac-1.js |
| casClose | 4128 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4133 | 1 | — | 0100-giac-1.js |
| listOf | 4134 | 1 | — | 0100-giac-1.js |
| casCheck | 4135 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4243 | 5 | — | 0100-giac-1.js |
| casDefinite | 4253 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4305 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4337 | 23 | — | 0100-giac-1.js |
| topSplit | 4361 | 9 | — | 0100-giac-1.js |
| casAngled | 4376 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4382 | 12 | — | 0100-giac-1.js |
| casTry | 4394 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4529 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4548 | 65 | — | 0100-giac-1.js |
| topArgs | 4614 | 10 | — | 0100-giac-1.js |
| engineForm | 4628 | 77 | — | 0100-giac-1.js |
| exactAgain | 4716 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4727 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4764 | 15 | — | 0100-giac-1.js |
| quantityName | 4779 | 1 | — | 0100-giac-1.js |
| dimText | 4781 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4793 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4798 | 25 | — | 0100-giac-1.js |
| showPreview | 4831 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4843 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4844 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4845 | 36 | — | 0100-giac-1.js |
| inchHint | 4884 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4895 | 1 | — | 0100-giac-1.js |
| symbolNote | 4898 | 20 | — | 0100-giac-1.js |
| inchNote | 4918 | 11 | — | 0100-giac-1.js |
| cutMessage | 4930 | 6 | — | 0100-giac-1.js |
| commit | 4948 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4960 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5225 | 1 | — | 0100-giac-1.js |
| keptStale | 5226 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5228 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5232 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5239 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5283 | 19 | — | 0100-giac-1.js |
| releaseKept | 5304 | 31 | kept | 0100-giac-1.js |
| keptCut | 5340 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5388 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5411 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5421 | 16 | — | 0100-giac-1.js |
| definitionMade | 5437 | 27 | — | 0100-giac-1.js |
| setInput | 5464 | 8 | — | 0100-giac-1.js |
| ansResolved | 5478 | 13 | — | 0110-giac-2.js |
| ansAgain | 5496 | 22 | ansLater | 0110-giac-2.js |
| announce | 5541 | 7 | — | 0110-giac-2.js |
| formBoxes | 5574 | 1 | — | 0110-giac-2.js |
| cfRow | 5576 | 1 | — | 0110-giac-2.js |
| cfCol | 5577 | 1 | — | 0110-giac-2.js |
| cfOp | 5578 | 1 | — | 0110-giac-2.js |
| cfBig | 5579 | 1 | — | 0110-giac-2.js |
| cfT | 5580 | 1 | — | 0110-giac-2.js |
| cfLbl | 5581 | 1 | — | 0110-giac-2.js |
| textWidth | 5681 | 1 | — | 0110-giac-2.js |
| cfTeX | 5683 | 1 | — | 0110-giac-2.js |
| renderTeX | 5684 | 4 | — | 0110-giac-2.js |
| scanBox | 5692 | 11 | — | 0110-giac-2.js |
| boxText | 5704 | 5 | — | 0110-giac-2.js |
| isName | 5709 | 1 | — | 0110-giac-2.js |
| asUnknown | 5712 | 5 | — | 0110-giac-2.js |
| formUnknown | 5720 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5722 | 9 | — | 0110-giac-2.js |
| formVar | 5732 | 5 | — | 0110-giac-2.js |
| formValue | 5737 | 10 | — | 0110-giac-2.js |
| eqNames | 5748 | 4 | — | 0110-giac-2.js |
| countEq | 5752 | 1 | — | 0110-giac-2.js |
| formProblems | 5754 | 36 | — | 0110-giac-2.js |
| formMissing | 5791 | 9 | — | 0110-giac-2.js |
| openForm | 5801 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5922 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5984 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6008 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6058 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6062 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6097 | 7 | — | 0110-giac-2.js |
| showCellPos | 6104 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6109 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6137 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6147 | 1 | — | 0110-giac-2.js |
| buildEquations | 6148 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6182 | 2 | — | 0110-giac-2.js |
| removeEquation | 6184 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6195 | 6 | — | 0110-giac-2.js |
| eqSide | 6202 | 5 | — | 0110-giac-2.js |
| solveExpr | 6207 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6221 | 4 | — | 0110-giac-2.js |
| closeForm | 6225 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6237 | 4 | — | 0110-giac-2.js |
| focusBox | 6244 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6253 | 11 | — | 0110-giac-2.js |
| formEnter | 6267 | 17 | — | 0110-giac-2.js |
| formChanged | 6284 | 63 | — | 0110-giac-2.js |
| revealResult | 6351 | 14 | — | 0110-giac-2.js |
| formInsert | 6366 | 17 | — | 0110-giac-2.js |
| formCalculate | 6383 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6408 | 8 | — | 0110-giac-2.js |
| formRestore | 6416 | 8 | — | 0110-giac-2.js |
| formRemember | 6425 | 19 | — | 0110-giac-2.js |
| keepDraft | 6447 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6452 | 5 | — | 0110-giac-2.js |
| formStep | 6458 | 14 | — | 0110-giac-2.js |
| formClear | 6472 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6483 | 23 | — | 0110-giac-2.js |
| matrixCells | 6507 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6517 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6530 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6547 | 11 | — | 0110-giac-2.js |
| pasteValue | 6560 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6568 | 10 | — | 0110-giac-2.js |
| pastedValues | 6579 | 12 | — | 0110-giac-2.js |
| pasteText | 6593 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6599 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6666 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6675 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6704 | 27 | — | 0110-giac-2.js |
| parseBlock | 6731 | 17 | — | 0110-giac-2.js |
| formPaste | 6748 | 42 | — | 0110-giac-2.js |
| splitTop | 6792 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6803 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6846 | 8 | — | 0110-giac-2.js |
| hasX | 6860 | 1 | — | 0110-giac-2.js |
| hasVar | 6861 | 1 | — | 0110-giac-2.js |
| r6 | 6862 | 1 | — | 0110-giac-2.js |
| eqVars | 6863 | 4 | — | 0110-giac-2.js |
| formGraphable | 6867 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6887 | 11 | — | 0110-giac-2.js |
| around | 6898 | 1 | — | 0110-giac-2.js |
| pairText | 6899 | 1 | — | 0110-giac-2.js |
| formGraph | 6900 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6984 | 11 | — | 0120-giac-3.js |
| plotSystem | 6996 | 15 | — | 0120-giac-3.js |
| matrixRows | 7022 | 15 | — | 0120-giac-3.js |
| graphRoute | 7037 | 32 | — | 0120-giac-3.js |
| graphOf | 7069 | 23 | — | 0120-giac-3.js |
| graphLabel | 7093 | 2 | — | 0120-giac-3.js |
| plottable | 7100 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7109 | 1 | — | 0120-giac-3.js |
| beforeClose | 7111 | 4 | — | 0120-giac-3.js |
| selectBox | 7117 | 17 | — | 0120-giac-3.js |
| firstPart | 7136 | 5 | — | 0120-giac-3.js |
| referenceParts | 7152 | 5 | — | 0120-giac-3.js |
| referenceText | 7157 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7158 | 1 | — | 0120-giac-3.js |
| lineRefs | 7159 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7160 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7182 | 18 | — | 0120-giac-3.js |
| insertText | 7203 | 7 | — | 0120-giac-3.js |
| wrapValue | 7210 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7224 | 7 | — | 0120-giac-3.js |
| roundHowText | 7232 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7238 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7263 | 4 | — | 0120-giac-3.js |
| halfUlp | 7268 | 5 | — | 0120-giac-3.js |
| keptValue | 7280 | 7 | — | 0120-giac-3.js |
| applyUnc | 7289 | 10 | — | 0120-giac-3.js |
| settlePM | 7303 | 1 | — | 0120-giac-3.js |
| settleUnc | 7308 | 21 | — | 0120-giac-3.js |
| pmRight | 7347 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7348 | 1 | — | 0120-giac-3.js |
| lossKind | 7349 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7364 | 1 | — | 0120-giac-3.js |
| lossFound | 7367 | 17 | — | 0120-giac-3.js |
| settleLoss | 7386 | 31 | — | 0120-giac-3.js |
| lossPreview | 7419 | 6 | — | 0120-giac-3.js |
| decParts | 7427 | 6 | — | 0120-giac-3.js |
| sigDigits | 7434 | 1 | — | 0120-giac-3.js |
| roundSig | 7436 | 12 | — | 0120-giac-3.js |
| decAgree | 7449 | 7 | — | 0120-giac-3.js |
| curPrecision | 7457 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7461 | 1 | — | 0120-giac-3.js |
| ansBack | 7477 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7496 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7499 | 1 | — | 0120-giac-3.js |
| bigTried | 7500 | 1 | — | 0120-giac-3.js |
| hpGet | 7501 | 1 | — | 0120-giac-3.js |
| selUnc | 7505 | 5 | — | 0120-giac-3.js |
| lineUsable | 7511 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7513 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7517 | 5 | — | 0120-giac-3.js |
| refApprox | 7523 | 10 | — | 0120-giac-3.js |
| refineRefs | 7537 | 30 | — | 0120-giac-3.js |
| lineAgain | 7572 | 1 | — | 0120-giac-3.js |
| bigExact | 7573 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7615 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7627 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7633 | 4 | — | 0120-giac-3.js |
| insertResult | 7638 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7676 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7685 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7687 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7693 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7694 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7702 | 1 | — | 0120-giac-3.js |
| renderHistory | 7710 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7749 | 4 | — | 0120-giac-3.js |
| drawOlder | 7753 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7768 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7772 | 12 | — | 0120-giac-3.js |
| historyItem | 7785 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7848 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7874 | 16 | — | 0120-giac-3.js |
| oneItems | 7895 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7896 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7897 | 11 | — | 0120-giac-3.js |
| oneLines | 7908 | 14 | — | 0120-giac-3.js |
| edgeFade | 7924 | 6 | — | 0120-giac-3.js |
| fadeSel | 7934 | 1 | — | 0120-giac-3.js |
| fadesIn | 7935 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7948 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7957 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7983 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8034 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8035 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8043 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8077 | 89 | — | 0120-giac-3.js |
| functionOfX | 8169 | 8 | — | 0120-giac-3.js |
| outerParens | 8178 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8197 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8256 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8266 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8276 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8289 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8293 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8305 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8316 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8319 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8339 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8345 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8346 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8353 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8380 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8400 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8510 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8552 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8741 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8806 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8838 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8858 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9970 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9982 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10005 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10008 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10012 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10029 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10030 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10042 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10053 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10115 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10154 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10269 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10311 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10318 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10319 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10332 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10333 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10334 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10340 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10366 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10374 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10440 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10482 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10491 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10500 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10509 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10519 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10533 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10549 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10554 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10566 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10567 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10568 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10569 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10570 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10574 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10577 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10588 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10589 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10604 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10618 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10619 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10621 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10656 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10672 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10690 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10691 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10702 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10715 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10749 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10762 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10902 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10911 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10928 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10937 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10958 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10964 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10985 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10991 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11001 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11016 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11048 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11053 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11092 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11111 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11155 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11222 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11230 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11250 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11255 | 14 | — | 0160-examples.js |
| runStarter | 11269 | 6 | nextOpts | 0160-examples.js |
| useExample | 11417 | 5 | — | 0160-examples.js |
| openExamples | 11422 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11456 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11491 | 7 | — | 0170-catalogs.js |
| catName | 11535 | 1 | — | 0170-catalogs.js |
| openCatalog | 11654 | 73 | — | 0170-catalogs.js |
| catalogRow | 11727 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11760 | 11 | — | 0170-catalogs.js |
| useItem | 11771 | 5 | — | 0170-catalogs.js |
| unitText | 11813 | 5 | — | 0170-catalogs.js |
| loadSugData | 11818 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11825 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11853 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11869 | 15 | — | 0170-catalogs.js |
| unitsIn | 11886 | 14 | — | 0170-catalogs.js |
| unitNote | 11900 | 1 | — | 0170-catalogs.js |
| conversionChips | 11902 | 13 | — | 0170-catalogs.js |
| nameChips | 11917 | 40 | — | 0170-catalogs.js |
| unitCategory | 11958 | 4 | — | 0170-catalogs.js |
| showSuggest | 11962 | 11 | — | 0170-catalogs.js |
| applySuggest | 11974 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11995 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12035 | 62 | — | 0170-catalogs.js |
| argContext | 12102 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12120 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12155 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12183 | 1 | — | 0180-plot.js |
| topParts | 12185 | 12 | — | 0180-plot.js |
| topEquals | 12198 | 9 | — | 0180-plot.js |
| lineItems | 12210 | 28 | — | 0180-plot.js |
| equal2dKey | 12242 | 1 | — | 0180-plot.js |
| equal2dFor | 12243 | 9 | — | 0180-plot.js |
| plotItems | 12252 | 7 | — | 0180-plot.js |
| itemDefines | 12262 | 1 | — | 0180-plot.js |
| boxKind | 12275 | 1 | — | 0180-plot.js |
| tRange | 12277 | 1 | — | 0180-plot.js |
| sampleCurve | 12279 | 27 | — | 0180-plot.js |
| marchCells | 12308 | 48 | — | 0180-plot.js |
| gridAxis | 12356 | 1 | — | 0180-plot.js |
| computeImplicit | 12358 | 45 | — | 0180-plot.js |
| implicitWindow | 12404 | 8 | — | 0180-plot.js |
| shownExpr | 12415 | 1 | — | 0180-plot.js |
| setItems | 12416 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12456 | 1 | — | 0190-sliders.js |
| sliderLetters | 12458 | 13 | — | 0190-sliders.js |
| withSliders | 12472 | 4 | — | 0190-sliders.js |
| sliderOf | 12479 | 9 | — | 0190-sliders.js |
| sliderSet | 12488 | 5 | — | 0190-sliders.js |
| sliderNum | 12494 | 5 | — | 0190-sliders.js |
| sliderValues | 12499 | 5 | — | 0190-sliders.js |
| sliderShown | 12504 | 1 | — | 0190-sliders.js |
| sliderBox | 12507 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12633 | 22 | — | 0190-sliders.js |
| sliderGif | 12657 | 39 | — | 0190-sliders.js |
| frameWithBand | 12697 | 12 | — | 0190-sliders.js |
| closedCurve | 12711 | 6 | — | 0190-sliders.js |
| selfCrossings | 12723 | 35 | — | 0190-sliders.js |
| crossesItself | 12758 | 38 | — | 0190-sliders.js |
| overlapShare | 12799 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12835 | 1 | — | 0190-sliders.js |
| curveValue | 12836 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12850 | 23 | — | 0190-sliders.js |
| computeCurves | 12873 | 9 | — | 0190-sliders.js |
| curvesBox | 12883 | 8 | — | 0190-sliders.js |
| drawCurves | 12891 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12911 | 10 | — | 0190-sliders.js |
| openPlot | 12921 | 189 | — | 0190-sliders.js |
| openPlotWith | 13118 | 30 | — | 0190-sliders.js |
| askEngine | 13154 | 4 | — | 0190-sliders.js |
| numValue | 13162 | 4 | — | 0190-sliders.js |
| exactText | 13167 | 4 | — | 0190-sliders.js |
| applyPending | 13172 | 35 | — | 0190-sliders.js |
| compute | 13207 | 90 | — | 0190-sliders.js |
| autoView | 13297 | 50 | — | 0190-sliders.js |
| ctlRoom | 13348 | 4 | — | 0190-sliders.js |
| withoutRoom | 13353 | 5 | — | 0190-sliders.js |
| gifRoom | 13359 | 5 | — | 0190-sliders.js |
| niceStep | 13364 | 6 | — | 0190-sliders.js |
| engineNum | 13371 | 3 | — | 0190-sliders.js |
| fmt | 13375 | 7 | — | 0190-sliders.js |
| gridValues | 13384 | 8 | — | 0190-sliders.js |
| viewOk | 13393 | 4 | — | 0190-sliders.js |
| draw | 13397 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13508 | 27 | — | 0190-sliders.js |
| shortValue | 13537 | 10 | — | 0190-sliders.js |
| zoom | 13547 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13578 | 134 | — | 0190-sliders.js |
| showPoint | 13712 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13738 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13787 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13788 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13793 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13809 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13813 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13814 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13829 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13855 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13862 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13877 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13922 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13923 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13925 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13934 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13945 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13956 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13967 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13991 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14004 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14025 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14032 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14039 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14058 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14076 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14078 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14091 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14120 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14125 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14138 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14146 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14148 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14167 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14190 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14196 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14203 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14222 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14248 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14260 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14273 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14280 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14281 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14283 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14284 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14290 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14307 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14334 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14402 | 56 | — | 0230-area.js |
| syncAreaBox | 14459 | 8 | — | 0230-area.js |
| setAreaOpen | 14469 | 11 | — | 0230-area.js |
| revToggled | 14482 | 11 | — | 0230-area.js |
| revFailed | 14501 | 6 | — | 0230-area.js |
| revLit | 14507 | 1 | — | 0230-area.js |
| revTo3d | 14508 | 25 | — | 0230-area.js |
| revHint | 14535 | 5 | — | 0230-area.js |
| revReady | 14542 | 7 | — | 0230-area.js |
| buildShapes | 14553 | 27 | — | 0230-area.js |
| buildShapes2d | 14580 | 1 | — | 0230-area.js |
| drawShape2d | 14583 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14594 | 19 | — | 0230-area.js |
| areaG | 14613 | 1 | — | 0230-area.js |
| areaTyped | 14617 | 1 | — | 0230-area.js |
| areaPairChanged | 14618 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14685 | 16 | — | 0230-area.js |
| findCrossings | 14703 | 32 | — | 0230-area.js |
| niceNumber | 14737 | 14 | — | 0230-area.js |
| short | 14751 | 1 | — | 0230-area.js |
| numberPart | 14753 | 4 | — | 0230-area.js |
| splitRoots | 14758 | 8 | — | 0230-area.js |
| computeArea | 14769 | 10 | — | 0230-area.js |
| areaKey | 14780 | 4 | — | 0230-area.js |
| showAreaMode | 14784 | 7 | — | 0230-area.js |
| setAreaMode | 14791 | 11 | — | 0230-area.js |
| revealArea | 14803 | 9 | — | 0230-area.js |
| computeAreaOnly | 14813 | 72 | — | 0230-area.js |
| numberPartVec | 14885 | 1 | — | 0230-area.js |
| seriesY | 14888 | 11 | — | 0230-area.js |
| drawArea | 14899 | 88 | — | 0230-area.js |
| fmtK | 14988 | 5 | — | 0230-area.js |
| revState | 14994 | 4 | — | 0230-area.js |
| revUndoable | 14998 | 12 | — | 0230-area.js |
| revRestore | 15010 | 7 | — | 0230-area.js |
| revOpen | 15018 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15037 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15038 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15040 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15044 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15054 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15057 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15070 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15104 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15111 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15119 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15139 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15149 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15153 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15208 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15210 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15348 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15375 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15455 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15597 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15629 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15642 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15658 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15659 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15661 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15673 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15686 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15693 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15697 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15708 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15914 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15931 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16097 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16115 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16118 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16142 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16162 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16169 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16194 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16207 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16273 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16387 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16422 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16435 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16464 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16486 | 1 | — | 0260-volume.js |
| shapeTo3d | 16488 | 7 | — | 0260-volume.js |
| buildVolume3d | 16495 | 141 | — | 0260-volume.js |
| volumeAuto | 16638 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16650 | 6 | — | 0260-volume.js |
| drawSphere | 16658 | 25 | — | 0260-volume.js |
| clearVolume | 16684 | 8 | — | 0260-volume.js |
| setVolumeShade | 16694 | 14 | — | 0260-volume.js |
| solidNow | 16716 | 7 | — | 0260-volume.js |
| showSolidValues | 16723 | 17 | — | 0260-volume.js |
| solidRefresh | 16741 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16746 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16753 | 30 | — | 0260-volume.js |
| volumeSetup | 16784 | 10 | — | 0260-volume.js |
| realRegion | 16804 | 9 | — | 0260-volume.js |
| findRealRegion | 16813 | 58 | — | 0260-volume.js |
| signChanges | 16872 | 9 | — | 0260-volume.js |
| polar | 16881 | 1 | — | 0260-volume.js |
| regionExpr | 16884 | 6 | — | 0260-volume.js |
| regionNumeric | 16892 | 10 | — | 0260-volume.js |
| regionDigits | 16903 | 1 | — | 0260-volume.js |
| regionExact | 16909 | 1 | — | 0260-volume.js |
| regionIntegral | 16912 | 9 | — | 0260-volume.js |
| aboutValue | 16922 | 1 | — | 0260-volume.js |
| computeVolume | 16925 | 32 | — | 0260-volume.js |
| encOffer | 16960 | 9 | — | 0260-volume.js |
| computeSurface | 16971 | 64 | — | 0260-volume.js |
| encD | 17058 | 1 | — | 0260-volume.js |
| encGrid | 17060 | 5 | — | 0260-volume.js |
| encParts | 17066 | 22 | — | 0260-volume.js |
| encEdge | 17090 | 14 | — | 0260-volume.js |
| nearSimples | 17105 | 12 | — | 0260-volume.js |
| nearSimple | 17117 | 1 | — | 0260-volume.js |
| shiftSq | 17119 | 1 | — | 0260-volume.js |
| encValues | 17121 | 1 | — | 0260-volume.js |
| encRound | 17123 | 39 | — | 0260-volume.js |
| encRect | 17164 | 33 | — | 0260-volume.js |
| encSum | 17199 | 28 | — | 0260-volume.js |
| encNumeric | 17229 | 6 | — | 0260-volume.js |
| encText | 17236 | 12 | — | 0260-volume.js |
| encExpr | 17250 | 13 | — | 0260-volume.js |
| encIntegral | 17265 | 20 | — | 0260-volume.js |
| encRegion | 17288 | 34 | — | 0260-volume.js |
| computeEnclosed | 17323 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17413 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17414 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17428 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17445 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17447 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17546 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17618 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17635 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17635 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17637 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17644 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17659 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17667 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17673 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17707 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17717 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17728 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17812 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17818 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17836 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17909 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17911 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17920 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17945 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17976 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18042 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18062 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18075 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18086 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18087 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18093 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18143 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18144 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18150 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18174 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18183 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18214 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18221 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18224 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18231 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18249 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18253 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18276 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18283 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18288 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18289 | 176 | — | 0290-3d-plot-1.js |
| zRange3d | 18466 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18479 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18529 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18537 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18553 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18587 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18605 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18606 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18613 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18619 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18631 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18636 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18651 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18670 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18691 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18741 | 10 | — | 0290-3d-plot-1.js |
| labText | 18752 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18755 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18756 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18767 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18782 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18787 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18806 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18821 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18850 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18852 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18854 | 1 | — | 0290-3d-plot-1.js |
| digits | 18856 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18866 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18870 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18877 | 29 | — | 0290-3d-plot-1.js |
| digText | 18907 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18916 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18918 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18920 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18924 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18936 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19016 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19025 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19041 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19048 | 164 | — | 0290-3d-plot-1.js |
| legend3d | 19215 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19242 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19271 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19292 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19304 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19317 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19330 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19390 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19393 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19422 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19500 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19531 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19573 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19619 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19626 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19632 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19641 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19646 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19652 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19653 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19654 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19658 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19659 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19660 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19668 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19720 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19744 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19801 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19831 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19862 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19886 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19893 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19948 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19955 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20166 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20185 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20228 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20231 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20232 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20234 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20238 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20244 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20359 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20407 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20427 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20562 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20575 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20632 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20753 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20918 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20961 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21161 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21182 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21184 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21195 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21214 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21245 | 1 | — | 0310-3d-plot-3.js |
| pp | 21247 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21250 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21257 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21267 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21274 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21312 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21352 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21360 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21367 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21397 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21399 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21406 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21423 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21437 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21512 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21627 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21697 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21726 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21779 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21804 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21863 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21875 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22127 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22131 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22914 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22927 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22948 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22979 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23199 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23200 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23202 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23211 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23212 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23214 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23217 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23218 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23224 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23235 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23236 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23249 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23282 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23294 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23314 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23337 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23361 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23382 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23397 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23417 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23442 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23452 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23475 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23504 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24026 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24032 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24034 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24053 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24111 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24115 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24121 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24129 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24141 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24341 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24344 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24347 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24348 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24349 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24375 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24382 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24394 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24403 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24423 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24446 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24452 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24456 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24475 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24513 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24557 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24591 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24593 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24594 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24600 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24602 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24614 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24627 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24639 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24650 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24669 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24682 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24704 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24711 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24723 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24728 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24773 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24801 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24816 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24853 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24921 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25130 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25155 | 14 | — | 0380-user-definitions.js |
| noteNames | 25170 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25186 | 26 | — | 0380-user-definitions.js |
| renameDef | 25216 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25225 | 1 | — | 0380-user-definitions.js |
| openDefs | 25226 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25373 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25381 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25400 | 9 | — | 0390-exchange-rates.js |
| openRates | 25409 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25443 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25453 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25454 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25463 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25474 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25484 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25528 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25548 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25559 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25572 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25585 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25586 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25621 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25622 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25636 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25657 | 19 | — | 0400-history-search-selection.js |
| valueNumber | 25679 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25687 | 12 | — | 0400-history-search-selection.js |
| selMore | 25699 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25769 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25774 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25785 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25790 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25807 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25816 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25841 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25866 | 12 | — | 0410-memory-keys.js |
| showMemory | 25878 | 6 | — | 0410-memory-keys.js |
| memOp | 25890 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25907 | 3 | — | 0410-memory-keys.js |
| memAdd | 25910 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25960 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25977 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25987 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25993 | 5 | — | 0420-what-is-new.js |
| closeNews | 26000 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26001 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26046 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26069 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26070 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26073 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26084 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26086 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26115 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26125 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26130 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26139 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26189 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26191 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26207 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26216 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26225 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26243 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26265 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26283 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26292 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26309 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26312 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26318 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26327 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26337 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26348 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26371 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26392 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26393 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26407 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26413 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26419 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26434 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26538 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26545 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26573 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26579 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26588 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26595 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26604 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26609 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26614 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26615 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26616 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26625 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26630 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26641 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26648 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26672 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26675 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26692 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26723 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26730 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26733 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26736 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26740 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26751 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26770 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26985 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27003 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27005 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27013 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27016 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27025 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27032 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27039 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27067 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27068 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27072 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27084 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27098 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27160 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27193 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27282 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27295 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27328 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27391 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27393 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27429 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27436 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27438 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27439 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27441 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27441 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27442 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27444 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27446 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27447 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27450 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27454 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27454 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27456 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27457 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27458 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27460 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27462 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27475 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27481 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27484 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27485 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27489 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27550 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27560 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27570 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27673 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27748 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27798 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27871 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27911 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27916 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27922 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27980 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27987 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27989 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28009 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28010 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28011 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28013 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28016 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28017 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28063 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28078 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28082 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28088 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28094 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28140 | 1 | — | 0450-conversion.js |
| fuelFrom | 28141 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28144 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28163 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28165 | 5 | — | 0460-statistics-1.js |
| statNum | 28171 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28186 | 5 | — | 0460-statistics-1.js |
| statVal | 28195 | 4 | — | 0460-statistics-1.js |
| statPlain | 28206 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28227 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28239 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28250 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28263 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28270 | 4 | — | 0460-statistics-1.js |
| statMedian | 28280 | 1 | — | 0460-statistics-1.js |
| statSum | 28284 | 5 | — | 0460-statistics-1.js |
| statOne | 28290 | 17 | — | 0460-statistics-1.js |
| allSame | 28310 | 1 | — | 0460-statistics-1.js |
| statLine | 28313 | 17 | — | 0460-statistics-1.js |
| statR2 | 28332 | 10 | — | 0460-statistics-1.js |
| statModels | 28343 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28462 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28472 | 14 | — | 0460-statistics-1.js |
| slipKey | 28514 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28516 | 155 | — | 0460-statistics-1.js |
| importDecode | 28686 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28703 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28724 | 7 | — | 0460-statistics-1.js |
| importParse | 28732 | 33 | — | 0460-statistics-1.js |
| importFailText | 28765 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28776 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28791 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28866 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28890 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28896 | 2 | — | 0460-statistics-1.js |
| noteWord | 28899 | 1 | — | 0460-statistics-1.js |
| noteUses | 28901 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28910 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29561 | 9 | — | 0460-statistics-1.js |
| DISTS | 29571 | 7 | — | 0460-statistics-1.js |
| distCheck | 29580 | 7 | — | 0460-statistics-1.js |
| distPdf | 29588 | 14 | — | 0460-statistics-1.js |
| distMoments | 29620 | 7 | — | 0470-statistics-2.js |
| distRange | 29627 | 8 | — | 0470-statistics-2.js |
| distExpr | 29641 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29658 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29701 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29729 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29745 | 8 | — | 0470-statistics-2.js |
| tickNum | 29753 | 1 | — | 0470-statistics-2.js |
| binStep | 29757 | 10 | — | 0470-statistics-2.js |
| statPoly | 29768 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29789 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29791 | 1 | — | 0470-statistics-2.js |
| statsNow | 29797 | 1 | — | 0470-statistics-2.js |
| statsWith | 29801 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29812 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29835 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29849 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30583 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30946 | 1 | — | 0480-tools-1.js |
| toolMatches | 30947 | 6 | — | 0480-tools-1.js |
| toolTexts | 30958 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30971 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30980 | 4 | — | 0480-tools-1.js |
| toolMoment | 30989 | 1 | — | 0480-tools-1.js |
| toolCopy | 30990 | 1 | — | 0480-tools-1.js |
| toolKeep | 30991 | 1 | — | 0480-tools-1.js |
| toolMemo | 30993 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30994 | 1 | — | 0480-tools-1.js |
| itApi | 30995 | 8 | — | 0480-tools-1.js |
| loadCAD | 31004 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31010 | 4 | — | 0480-tools-1.js |
| cadApi | 31014 | 12 | — | 0480-tools-1.js |
| openCAD | 31026 | 4 | — | 0480-tools-1.js |
| pickCad | 31032 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31057 | 8 | — | 0480-tools-1.js |
| cadArrived | 31065 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 31092 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31095 | 4 | — | 0480-tools-1.js |
| arApi | 31101 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31108 | 3 | — | 0480-tools-1.js |
| loadTech | 31114 | 4 | — | 0480-tools-1.js |
| jsonOf | 31118 | 1 | — | 0480-tools-1.js |
| techApi | 31119 | 23 | — | 0480-tools-1.js |
| openTech | 31142 | 3 | — | 0480-tools-1.js |
| addToolLine | 31147 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31160 | 1 | — | 0480-tools-1.js |
| itKindOf | 31165 | 15 | — | 0480-tools-1.js |
| itWork | 31180 | 4 | — | 0480-tools-1.js |
| itPreview | 31185 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31194 | 8 | — | 0480-tools-1.js |
| updateItBand | 31205 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31221 | 3 | — | 0480-tools-1.js |
| useTool | 31224 | 11 | — | 0480-tools-1.js |
| toolRow | 31235 | 5 | — | 0480-tools-1.js |
| openTools | 31240 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31283 | 2 | — | 0480-tools-1.js |
| PV | 31286 | 23 | — | 0480-tools-1.js |
| PHYS | 31311 | 144 | — | 0480-tools-1.js |
| sigDigits | 31456 | 8 | — | 0480-tools-1.js |
| sigRound | 31466 | 13 | — | 0480-tools-1.js |
| unitShow | 31480 | 1 | — | 0480-tools-1.js |
| supNum | 31481 | 1 | — | 0480-tools-1.js |
| unitDim | 31484 | 8 | — | 0480-tools-1.js |
| physValue | 31494 | 11 | — | 0480-tools-1.js |
| physParse | 31506 | 6 | — | 0480-tools-1.js |
| physSolve | 31513 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31553 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31750 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31751 | 1 | — | 0480-tools-1.js |
| prRng | 31754 | 5 | — | 0480-tools-1.js |
| prGcd | 31759 | 1 | — | 0480-tools-1.js |
| prQ | 31760 | 1 | — | 0480-tools-1.js |
| prQtext | 31761 | 1 | — | 0480-tools-1.js |
| prPoly | 31764 | 9 | — | 0480-tools-1.js |
| prMake | 31774 | 75 | — | 0480-tools-1.js |
| prSteps | 31850 | 1 | — | 0480-tools-1.js |
| prAsk | 31851 | 6 | — | 0480-tools-1.js |
| prAnswer | 31858 | 8 | — | 0480-tools-1.js |
| prParts | 31867 | 7 | — | 0480-tools-1.js |
| prJudge | 31875 | 23 | — | 0480-tools-1.js |
| prHint | 31899 | 11 | — | 0480-tools-1.js |
| prRedo | 31910 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31911 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31912 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31916 | 2 | — | 0480-tools-1.js |
| prIsIT | 31918 | 1 | — | 0480-tools-1.js |
| prSub | 31919 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31920 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31921 | 76 | — | 0480-tools-1.js |
| prAskIT | 31997 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32023 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32035 | 18 | — | 0480-tools-1.js |
| prHintIT | 32054 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32082 | 32 | — | 0480-tools-1.js |
| itGoName | 32230 | 6 | — | 0490-tools-2.js |
| itGo | 32236 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32241 | 23 | — | 0490-tools-2.js |
| openITIndex | 32264 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32278 | 13 | — | 0490-tools-2.js |
| prPrint | 32291 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32301 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32411 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32495 | 1 | — | 0490-tools-2.js |
| cardOf | 32504 | 1 | — | 0490-tools-2.js |
| levelName | 32505 | 1 | — | 0490-tools-2.js |
| openLearn | 32506 | 30 | — | 0490-tools-2.js |
| cardGraph | 32537 | 34 | — | 0490-tools-2.js |
| cardExample | 32574 | 18 | — | 0490-tools-2.js |
| cardSection | 32592 | 1 | — | 0490-tools-2.js |
| symLearned | 32609 | 1 | — | 0490-tools-2.js |
| symDictInto | 32610 | 26 | — | 0490-tools-2.js |
| symExample | 32638 | 5 | — | 0490-tools-2.js |
| symSlider | 32644 | 25 | — | 0490-tools-2.js |
| openSymCard | 32670 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32697 | 33 | — | 0490-tools-2.js |
| openCard | 32731 | 34 | — | 0490-tools-2.js |
| autoArgs | 32766 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32776 | 27 | — | 0490-tools-2.js |
| keyWhere | 32807 | 8 | — | 0490-tools-2.js |
| howShown | 32815 | 1 | — | 0490-tools-2.js |
| howGo | 32816 | 1 | — | 0490-tools-2.js |
| howRow | 32817 | 9 | — | 0490-tools-2.js |
| cardForLine | 32827 | 24 | — | 0490-tools-2.js |
| cardKeys | 32852 | 1 | — | 0490-tools-2.js |
| cardHow | 32857 | 7 | — | 0490-tools-2.js |
| lsE | 32865 | 1 | — | 0490-tools-2.js |
| lsS | 32866 | 1 | — | 0490-tools-2.js |
| lessonFill | 32877 | 10 | — | 0490-tools-2.js |
| prHow | 32888 | 1 | — | 0490-tools-2.js |
| unitSheet | 32891 | 10 | — | 0490-tools-2.js |
| newestLine | 32904 | 1 | — | 0490-tools-2.js |
| openToolId | 32905 | 1 | — | 0490-tools-2.js |
| open3dTry | 32906 | 7 | — | 0490-tools-2.js |
| needLine | 32913 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32914 | 36 | — | 0490-tools-2.js |
| openAppCard | 32950 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32969 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32974 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32982 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32994 | 8 | — | 0500-lists.js |
| openLists | 33002 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33012 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33071 | 2 | — | 0510-result-actions.js |
| copyActs | 33073 | 1 | — | 0510-result-actions.js |
| valueSheet | 33074 | 6 | — | 0510-result-actions.js |
| resultSheet | 33082 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33096 | 7 | — | 0510-result-actions.js |
| keepResult | 33108 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33275 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33477 | 33 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33512 | 10 | — | 0520-settings.js |
| fitBar | 33526 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33537 | 10 | — | 0520-settings.js |
| precisionSheet | 33548 | 14 | — | 0520-settings.js |
| cycle | 33562 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33588 | 5 | — | 0530-about.js |
| shareApp | 33594 | 6 | — | 0530-about.js |
| sendFeedback | 33602 | 9 | — | 0530-about.js |
| openAbout | 33611 | 51 | — | 0530-about.js |
| loadLicenses | 33663 | 10 | — | 0530-about.js |
| openLicenses | 33673 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33703 | 1 | — | 0540-pro.js |
| proPrompt | 33709 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33746 | 5 | — | 0540-pro.js |
| openTerms | 33754 | 1 | — | 0540-pro.js |
| cautionLine | 33760 | 4 | — | 0540-pro.js |
| joinSentences | 33765 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33770 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33782 | 1 | — | 0540-pro.js |
| PRO_LINE | 33784 | 24 | — | 0540-pro.js |
| PRO_INFO | 33809 | 32 | — | 0540-pro.js |
| proFeatures | 33845 | 7 | — | 0540-pro.js |
| proIco | 33875 | 6 | — | 0540-pro.js |
| freeFeatures | 33882 | 6 | — | 0540-pro.js |
| openPro | 33888 | 7 | — | 0540-pro.js |
| proStrip | 33899 | 18 | — | 0540-pro.js |
| fillPro | 33917 | 78 | — | 0540-pro.js |
| buyPro | 33995 | 4 | — | 0540-pro.js |
| restorePro | 33999 | 5 | — | 0540-pro.js |
| proChanged | 34005 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34021 | 30 | — | 0550-export.js |
| plainNumber | 34056 | 10 | — | 0550-export.js |
| clearHistImport | 34074 | 4 | histImport | 0550-export.js |
| importHistory | 34078 | 6 | histImport | 0550-export.js |
| csvContext | 34099 | 6 | — | 0550-export.js |
| readContext | 34105 | 13 | — | 0550-export.js |
| mapSnapshot | 34118 | 1 | — | 0550-export.js |
| fitFormOk | 34123 | 1 | — | 0550-export.js |
| histArith | 34129 | 28 | — | 0550-export.js |
| histValueOk | 34157 | 1 | — | 0550-export.js |
| histDec | 34165 | 1 | — | 0550-export.js |
| histKindCell | 34173 | 1 | — | 0550-export.js |
| histValueCell | 34180 | 1 | — | 0550-export.js |
| histSolFits | 34183 | 9 | — | 0550-export.js |
| histValueFits | 34195 | 21 | — | 0550-export.js |
| histToolFromFile | 34220 | 15 | — | 0550-export.js |
| histKeyExpr | 34236 | 1 | — | 0550-export.js |
| histFromComma | 34238 | 7 | — | 0550-export.js |
| histFromFile | 34249 | 6 | — | 0550-export.js |
| histExprFromFile | 34258 | 4 | — | 0550-export.js |
| histMinute | 34264 | 1 | — | 0550-export.js |
| histFileSame | 34277 | 24 | — | 0550-export.js |
| histAnswerKey | 34304 | 6 | — | 0550-export.js |
| histSameLine | 34310 | 13 | — | 0550-export.js |
| histMergeOk | 34326 | 1 | — | 0550-export.js |
| renumberRead | 34331 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34346 | 6 | — | 0550-export.js |
| parseHistoryFile | 34353 | 91 | — | 0550-export.js |
| histLoss | 34457 | 1 | — | 0550-export.js |
| histCsvKey | 34458 | 1 | — | 0550-export.js |
| readHistoryFile | 34467 | 85 | histPinned | 0550-export.js |
| historyFileText | 34556 | 1 | — | 0550-export.js |
| exportHistory | 34559 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34590 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34595 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34603 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34613 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34619 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34628 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34646 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34676 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34699 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34706 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34741 | 7 | — | 0570-back-pause.js |
| resetKeys | 34752 | 20 | — | 0570-back-pause.js |
| resetSheet | 34772 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34797 | 12 | — | 0570-back-pause.js |
| undoReady | 34811 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34815 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34817 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34820 | 7 | — | 0570-back-pause.js |
| resetAll | 34827 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34857 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34863 | 10 | — | 0570-back-pause.js |
| resetUndo | 34873 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34933 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34942 | 9 | — | 0570-back-pause.js |
| plainObj | 34951 | 1 | — | 0570-back-pause.js |
| nameOk | 34953 | 1 | — | 0570-back-pause.js |
| textOk | 34954 | 1 | — | 0570-back-pause.js |
| defVarOk | 34955 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34956 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34959 | 2 | — | 0570-back-pause.js |
| backupValue | 34962 | 51 | — | 0570-back-pause.js |
| backupCheck | 35016 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35065 | 4 | — | 0570-back-pause.js |
| utf8Size | 35090 | 10 | — | 0570-back-pause.js |
| megabytes | 35100 | 1 | — | 0570-back-pause.js |
| groupedInt | 35101 | 1 | — | 0570-back-pause.js |
| backupOver | 35103 | 35 | — | 0570-back-pause.js |
| backupData | 35139 | 23 | — | 0570-back-pause.js |
| backupExport | 35162 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35199 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35213 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35231 | 13 | — | 0570-back-pause.js |
| backupArrived | 35245 | 7 | — | 0570-back-pause.js |
| backupSheet | 35253 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35283 | 12 | — | 0570-back-pause.js |
| backupApply | 35295 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35343 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35344 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35377 | 3 | — | 0580-boot.js |
| activeSkin | 35380 | 1 | — | 0580-boot.js |
| skinFace | 35382 | 6 | — | 0580-boot.js |
| openSettingAt | 35389 | 8 | — | 0580-boot.js |
| openThemes | 35398 | 5 | — | 0580-boot.js |
| closeSkinTip | 35408 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35409 | 21 | skinTip | 0580-boot.js |
| tellBars | 35433 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35443 | 7 | — | 0580-boot.js |
| addKeyHint | 35451 | 4 | — | 0580-boot.js |
| syncKeyHints | 35455 | 6 | — | 0580-boot.js |
| fitKeyHints | 35463 | 13 | — | 0580-boot.js |
| applyTheme | 35477 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35508 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35532 | 20 | — | 0580-boot.js |
| chooseLanguage | 35555 | 5 | — | 0580-boot.js |
| langAutoLabel | 35561 | 5 | — | 0580-boot.js |
| langAutoNote | 35566 | 1 | — | 0580-boot.js |
| setLanguage | 35567 | 25 | — | 0580-boot.js |
| boot | 35616 | 28 | — | 0580-boot.js |
| startupMark | 35649 | 8 | — | 0580-boot.js |
| startEngine | 35657 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
