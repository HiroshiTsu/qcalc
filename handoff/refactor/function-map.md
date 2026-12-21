# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,379、ページの関数の一番上の関数 1,550、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21953 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29552 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28661 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23326 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21697 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4890 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26521 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24743 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15553 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32942 | 202 | settings | 0520-settings.js |
| liquidPaint | 20783 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23963 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8454 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31220 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19777 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12796 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18116 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15776 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18873 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20575 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30252 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28267 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25048 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30978 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16339 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10660 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15300 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15056 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13432 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20249 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10808 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1365 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2355 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26751 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1263 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10187 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1372 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1861 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2096 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25220 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7611 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2320 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25348 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28540 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1369 | 45 | 2 | keepLine, releaseKept |
| histSel | 1345 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1374 | 7 | 2 | liveCell, liveCellOff |
| page | 1656 | 7 | 2 | setPage, settingsChanged |
| sugData | 11685 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35007 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1345 | 4 | 2 | closeNews, showNews |
| fromBand | 1375 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4867 | 3 | 2 | commit, commitWork |
| stopping | 4867 | 3 | 2 | commit, commitWork |
| skinTip | 35072 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1345 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1374 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1445 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1345 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1373 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4867 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11147 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11685 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11685 | 1 | 2 | keepLine, updateSuggest |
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
| digitsSeen | 25968 | 4 | 1 | digitsMark |
| histReveal | 1378 | 3 | 1 | revealHistLine |
| pinch | 1505 | 3 | 1 | bindPinch |
| olderJob | 7611 | 3 | 1 | renderHistory |
| engineName | 33243 | 3 | 1 | startEngine |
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
| refineRefs | 7448 | 23 | — | 0120-giac-3.js |
| lineAgain | 7474 | 1 | — | 0120-giac-3.js |
| bigExact | 7475 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7517 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7529 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7535 | 4 | — | 0120-giac-3.js |
| insertResult | 7540 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7578 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7587 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7589 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7595 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7596 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7604 | 1 | — | 0120-giac-3.js |
| renderHistory | 7612 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7651 | 4 | — | 0120-giac-3.js |
| drawOlder | 7655 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7670 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7674 | 12 | — | 0120-giac-3.js |
| historyItem | 7687 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7750 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7776 | 16 | — | 0120-giac-3.js |
| oneItems | 7797 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7798 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7799 | 11 | — | 0120-giac-3.js |
| oneLines | 7810 | 14 | — | 0120-giac-3.js |
| edgeFade | 7826 | 6 | — | 0120-giac-3.js |
| fadeSel | 7836 | 1 | — | 0120-giac-3.js |
| fadesIn | 7837 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7850 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7859 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7885 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7936 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7937 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7945 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7979 | 89 | — | 0120-giac-3.js |
| functionOfX | 8071 | 8 | — | 0120-giac-3.js |
| outerParens | 8080 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8099 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8158 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8168 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8178 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8191 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8195 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8207 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8218 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8221 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8241 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8247 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8248 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8255 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8282 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8302 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8412 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8454 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8643 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8708 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8740 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8760 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9872 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9884 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9907 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9910 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9914 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9931 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9932 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9944 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9955 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10017 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10056 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10171 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10213 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10220 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10221 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10234 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10235 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10236 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10242 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10268 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10276 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10342 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10384 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10393 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10402 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10411 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10421 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10435 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10451 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10456 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10468 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10469 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10470 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10471 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10475 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10478 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10489 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10490 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10505 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10519 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10520 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10522 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10557 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10573 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10588 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10589 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10600 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10613 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10647 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10660 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10800 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10809 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10826 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10835 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10856 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10862 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10883 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10889 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10899 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10914 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10946 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10951 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10990 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11009 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11053 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11120 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11128 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11148 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11153 | 14 | — | 0160-examples.js |
| runStarter | 11167 | 6 | nextOpts | 0160-examples.js |
| useExample | 11315 | 5 | — | 0160-examples.js |
| openExamples | 11320 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11354 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11389 | 7 | — | 0170-catalogs.js |
| catName | 11433 | 1 | — | 0170-catalogs.js |
| openCatalog | 11552 | 73 | — | 0170-catalogs.js |
| catalogRow | 11625 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11658 | 11 | — | 0170-catalogs.js |
| useItem | 11669 | 5 | — | 0170-catalogs.js |
| unitText | 11711 | 5 | — | 0170-catalogs.js |
| loadSugData | 11716 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11723 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11751 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11762 | 15 | — | 0170-catalogs.js |
| unitsIn | 11779 | 14 | — | 0170-catalogs.js |
| unitNote | 11793 | 1 | — | 0170-catalogs.js |
| conversionChips | 11795 | 13 | — | 0170-catalogs.js |
| nameChips | 11810 | 40 | — | 0170-catalogs.js |
| unitCategory | 11851 | 4 | — | 0170-catalogs.js |
| showSuggest | 11855 | 11 | — | 0170-catalogs.js |
| applySuggest | 11867 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11888 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11928 | 62 | — | 0170-catalogs.js |
| argContext | 11995 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12013 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12048 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12076 | 1 | — | 0180-plot.js |
| topParts | 12078 | 12 | — | 0180-plot.js |
| topEquals | 12091 | 9 | — | 0180-plot.js |
| lineItems | 12103 | 28 | — | 0180-plot.js |
| equal2dKey | 12135 | 1 | — | 0180-plot.js |
| equal2dFor | 12136 | 9 | — | 0180-plot.js |
| plotItems | 12145 | 7 | — | 0180-plot.js |
| boxKind | 12153 | 1 | — | 0180-plot.js |
| tRange | 12155 | 1 | — | 0180-plot.js |
| sampleCurve | 12157 | 27 | — | 0180-plot.js |
| marchCells | 12186 | 48 | — | 0180-plot.js |
| gridAxis | 12234 | 1 | — | 0180-plot.js |
| computeImplicit | 12236 | 45 | — | 0180-plot.js |
| implicitWindow | 12282 | 8 | — | 0180-plot.js |
| shownExpr | 12293 | 1 | — | 0180-plot.js |
| setItems | 12294 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12331 | 1 | — | 0190-sliders.js |
| sliderLetters | 12333 | 13 | — | 0190-sliders.js |
| withSliders | 12347 | 4 | — | 0190-sliders.js |
| sliderOf | 12354 | 9 | — | 0190-sliders.js |
| sliderSet | 12363 | 5 | — | 0190-sliders.js |
| sliderNum | 12369 | 5 | — | 0190-sliders.js |
| sliderValues | 12374 | 5 | — | 0190-sliders.js |
| sliderShown | 12379 | 1 | — | 0190-sliders.js |
| sliderBox | 12382 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12508 | 22 | — | 0190-sliders.js |
| sliderGif | 12532 | 39 | — | 0190-sliders.js |
| frameWithBand | 12572 | 12 | — | 0190-sliders.js |
| closedCurve | 12586 | 6 | — | 0190-sliders.js |
| selfCrossings | 12598 | 35 | — | 0190-sliders.js |
| crossesItself | 12633 | 38 | — | 0190-sliders.js |
| overlapShare | 12674 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12710 | 1 | — | 0190-sliders.js |
| curveValue | 12711 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12725 | 23 | — | 0190-sliders.js |
| computeCurves | 12748 | 9 | — | 0190-sliders.js |
| curvesBox | 12758 | 8 | — | 0190-sliders.js |
| drawCurves | 12766 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12786 | 10 | — | 0190-sliders.js |
| openPlot | 12796 | 174 | — | 0190-sliders.js |
| openPlotWith | 12978 | 30 | — | 0190-sliders.js |
| askEngine | 13014 | 4 | — | 0190-sliders.js |
| numValue | 13022 | 4 | — | 0190-sliders.js |
| exactText | 13027 | 4 | — | 0190-sliders.js |
| applyPending | 13032 | 35 | — | 0190-sliders.js |
| compute | 13067 | 84 | — | 0190-sliders.js |
| autoView | 13151 | 50 | — | 0190-sliders.js |
| ctlRoom | 13202 | 4 | — | 0190-sliders.js |
| withoutRoom | 13207 | 5 | — | 0190-sliders.js |
| gifRoom | 13213 | 5 | — | 0190-sliders.js |
| niceStep | 13218 | 6 | — | 0190-sliders.js |
| engineNum | 13225 | 3 | — | 0190-sliders.js |
| fmt | 13229 | 7 | — | 0190-sliders.js |
| gridValues | 13238 | 8 | — | 0190-sliders.js |
| viewOk | 13247 | 4 | — | 0190-sliders.js |
| draw | 13251 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13362 | 27 | — | 0190-sliders.js |
| shortValue | 13391 | 10 | — | 0190-sliders.js |
| zoom | 13401 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13432 | 134 | — | 0190-sliders.js |
| showPoint | 13566 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13592 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13638 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13639 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13644 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13660 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13664 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13665 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13680 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13706 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13713 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13728 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13773 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13774 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13776 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13785 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13796 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13807 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13818 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13842 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13855 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13876 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13883 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13890 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13909 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13927 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13929 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13942 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13969 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13971 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13976 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13989 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13997 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13999 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14018 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14041 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14047 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14054 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14073 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14099 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14111 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14124 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14131 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14132 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14134 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14135 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14141 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14158 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14185 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14252 | 56 | — | 0230-area.js |
| syncAreaBox | 14309 | 8 | — | 0230-area.js |
| setAreaOpen | 14319 | 11 | — | 0230-area.js |
| revToggled | 14332 | 11 | — | 0230-area.js |
| revFailed | 14351 | 6 | — | 0230-area.js |
| revLit | 14357 | 1 | — | 0230-area.js |
| revTo3d | 14358 | 25 | — | 0230-area.js |
| revHint | 14385 | 5 | — | 0230-area.js |
| revReady | 14392 | 7 | — | 0230-area.js |
| buildShapes | 14403 | 27 | — | 0230-area.js |
| buildShapes2d | 14430 | 1 | — | 0230-area.js |
| drawShape2d | 14433 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14444 | 19 | — | 0230-area.js |
| areaG | 14463 | 1 | — | 0230-area.js |
| areaTyped | 14467 | 1 | — | 0230-area.js |
| areaPairChanged | 14468 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14535 | 16 | — | 0230-area.js |
| findCrossings | 14553 | 32 | — | 0230-area.js |
| niceNumber | 14587 | 14 | — | 0230-area.js |
| short | 14601 | 1 | — | 0230-area.js |
| numberPart | 14603 | 4 | — | 0230-area.js |
| splitRoots | 14608 | 8 | — | 0230-area.js |
| computeArea | 14619 | 9 | — | 0230-area.js |
| areaKey | 14629 | 4 | — | 0230-area.js |
| showAreaMode | 14633 | 7 | — | 0230-area.js |
| setAreaMode | 14640 | 11 | — | 0230-area.js |
| revealArea | 14652 | 9 | — | 0230-area.js |
| computeAreaOnly | 14662 | 72 | — | 0230-area.js |
| numberPartVec | 14734 | 1 | — | 0230-area.js |
| seriesY | 14737 | 11 | — | 0230-area.js |
| drawArea | 14748 | 88 | — | 0230-area.js |
| fmtK | 14837 | 5 | — | 0230-area.js |
| revState | 14843 | 4 | — | 0230-area.js |
| revUndoable | 14847 | 12 | — | 0230-area.js |
| revRestore | 14859 | 7 | — | 0230-area.js |
| revOpen | 14867 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14886 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14887 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14889 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14892 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14901 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14904 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14916 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14950 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14957 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14965 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14985 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14995 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14999 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15054 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15056 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15194 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15221 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15300 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15442 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15474 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15487 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15503 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15504 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15506 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15518 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15531 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15538 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15542 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15553 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15759 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15776 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15942 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15960 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15963 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15987 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16007 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16014 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16039 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16052 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16118 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16231 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16266 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16279 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16308 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16330 | 1 | — | 0260-volume.js |
| shapeTo3d | 16332 | 7 | — | 0260-volume.js |
| buildVolume3d | 16339 | 141 | — | 0260-volume.js |
| volumeAuto | 16482 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16494 | 5 | — | 0260-volume.js |
| drawSphere | 16501 | 25 | — | 0260-volume.js |
| clearVolume | 16527 | 8 | — | 0260-volume.js |
| setVolumeShade | 16537 | 14 | — | 0260-volume.js |
| solidNow | 16559 | 7 | — | 0260-volume.js |
| showSolidValues | 16566 | 17 | — | 0260-volume.js |
| solidRefresh | 16584 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16589 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16596 | 30 | — | 0260-volume.js |
| volumeSetup | 16627 | 10 | — | 0260-volume.js |
| realRegion | 16647 | 9 | — | 0260-volume.js |
| findRealRegion | 16656 | 58 | — | 0260-volume.js |
| signChanges | 16715 | 9 | — | 0260-volume.js |
| polar | 16724 | 1 | — | 0260-volume.js |
| regionExpr | 16727 | 6 | — | 0260-volume.js |
| regionNumeric | 16735 | 10 | — | 0260-volume.js |
| regionDigits | 16746 | 1 | — | 0260-volume.js |
| regionExact | 16752 | 1 | — | 0260-volume.js |
| regionIntegral | 16755 | 9 | — | 0260-volume.js |
| aboutValue | 16765 | 1 | — | 0260-volume.js |
| computeVolume | 16768 | 32 | — | 0260-volume.js |
| encOffer | 16803 | 9 | — | 0260-volume.js |
| computeSurface | 16814 | 64 | — | 0260-volume.js |
| encD | 16901 | 1 | — | 0260-volume.js |
| encGrid | 16903 | 5 | — | 0260-volume.js |
| encParts | 16909 | 22 | — | 0260-volume.js |
| encEdge | 16933 | 14 | — | 0260-volume.js |
| nearSimples | 16948 | 12 | — | 0260-volume.js |
| nearSimple | 16960 | 1 | — | 0260-volume.js |
| shiftSq | 16962 | 1 | — | 0260-volume.js |
| encValues | 16964 | 1 | — | 0260-volume.js |
| encRound | 16966 | 39 | — | 0260-volume.js |
| encRect | 17007 | 33 | — | 0260-volume.js |
| encSum | 17042 | 28 | — | 0260-volume.js |
| encNumeric | 17072 | 6 | — | 0260-volume.js |
| encText | 17079 | 12 | — | 0260-volume.js |
| encExpr | 17093 | 13 | — | 0260-volume.js |
| encIntegral | 17108 | 20 | — | 0260-volume.js |
| encRegion | 17131 | 34 | — | 0260-volume.js |
| computeEnclosed | 17166 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17255 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17256 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17270 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17287 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17289 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17388 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17460 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17477 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17477 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17479 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17486 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17501 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17509 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17515 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17549 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17559 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17570 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17654 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17660 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17678 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17751 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17753 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17762 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17787 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17818 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17884 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17904 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17917 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17928 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17929 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17935 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17985 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17986 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17992 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18016 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18025 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18056 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18063 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18066 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18073 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18091 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18095 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18110 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18115 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18116 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18291 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18304 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18354 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18362 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18378 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18412 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18430 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18431 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18438 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18444 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18456 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18461 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18476 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18495 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18516 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18566 | 10 | — | 0290-3d-plot-1.js |
| labText | 18577 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18580 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18581 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18592 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18607 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18612 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18631 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18646 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18675 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18677 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18679 | 1 | — | 0290-3d-plot-1.js |
| digits | 18681 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18691 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18695 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18702 | 29 | — | 0290-3d-plot-1.js |
| digText | 18732 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18741 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18743 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18745 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18749 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18761 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18841 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18850 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18866 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18873 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19037 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19064 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19093 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19114 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19126 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19139 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19152 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19212 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19215 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19244 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19322 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19353 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19395 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19441 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19448 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19454 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19463 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19468 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19474 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19475 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19476 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19480 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19481 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19482 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19490 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19542 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19566 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19623 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19653 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19684 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19708 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19715 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19770 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19777 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19988 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20007 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20050 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20053 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20054 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20056 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20060 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20066 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20181 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20229 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20249 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20384 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20397 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20454 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20575 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20740 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20783 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20983 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21004 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21006 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21017 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21036 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21067 | 1 | — | 0310-3d-plot-3.js |
| pp | 21069 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21072 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21079 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21089 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21096 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21134 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21174 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21182 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21189 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21219 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21221 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21228 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21245 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21259 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21334 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21449 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21519 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21548 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21601 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21626 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21685 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21697 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21949 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21953 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22736 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22749 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22770 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22801 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23021 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23022 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23024 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23033 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23034 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23036 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23039 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23040 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23046 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23057 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23058 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23071 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23104 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23116 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23136 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23159 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23183 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23204 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23219 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23239 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23264 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23274 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23297 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23326 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23848 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23854 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23856 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23875 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23933 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23937 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23943 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23951 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23963 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24163 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24166 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24169 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24170 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24171 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24197 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24204 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24216 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24225 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24245 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24268 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24274 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24278 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24297 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24335 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24379 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24413 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24415 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24416 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24422 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24424 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24436 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24449 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24461 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24472 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24491 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24504 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24526 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24533 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24545 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24550 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24595 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24623 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24638 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24675 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24743 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24952 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24977 | 14 | — | 0380-user-definitions.js |
| noteNames | 24992 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25008 | 26 | — | 0380-user-definitions.js |
| renameDef | 25038 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25047 | 1 | — | 0380-user-definitions.js |
| openDefs | 25048 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25195 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25203 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25221 | 9 | — | 0390-exchange-rates.js |
| openRates | 25230 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25264 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25274 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25275 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25284 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25295 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25305 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25349 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25369 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25380 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25393 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25406 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25407 | 47 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25457 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25470 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25477 | 12 | — | 0400-history-search-selection.js |
| selMore | 25489 | 61 | — | 0400-history-search-selection.js |
| numbersTo | 25551 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25556 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25567 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25572 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25589 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25594 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25619 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25644 | 12 | — | 0410-memory-keys.js |
| showMemory | 25656 | 4 | — | 0410-memory-keys.js |
| memOp | 25660 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25713 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25730 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25740 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25746 | 5 | — | 0420-what-is-new.js |
| closeNews | 25753 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25754 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25799 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25822 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25823 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25826 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25837 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25839 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25868 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25878 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25883 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25892 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25942 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25944 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25960 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25969 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25977 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25994 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26016 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26034 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26043 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26060 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26063 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26069 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26078 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26088 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26099 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26122 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26143 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26144 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26158 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26164 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26170 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26185 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26289 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26296 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26324 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26330 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26339 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26346 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26355 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26360 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26365 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26366 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26367 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26376 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26381 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26392 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26399 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26423 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26426 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26443 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26474 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26481 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26484 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26487 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26491 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26502 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26521 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26736 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26754 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26756 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26764 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26767 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26776 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26783 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26790 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26818 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26819 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26823 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26835 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26849 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26911 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26944 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27033 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27046 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27079 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27142 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27144 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27180 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27187 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27189 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27190 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27192 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27192 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27193 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27195 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27197 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27198 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27201 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27205 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27205 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27207 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27208 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27209 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27211 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27213 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27226 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27232 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27235 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27236 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27240 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27301 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27311 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27321 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27424 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27499 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27549 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27622 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27662 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27667 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27673 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27731 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27738 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27740 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27760 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27761 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27762 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27764 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27767 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27768 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27814 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27829 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27833 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27839 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27845 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27891 | 1 | — | 0450-conversion.js |
| fuelFrom | 27892 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27895 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27914 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27916 | 5 | — | 0460-statistics-1.js |
| statNum | 27922 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27937 | 5 | — | 0460-statistics-1.js |
| statVal | 27946 | 4 | — | 0460-statistics-1.js |
| statPlain | 27957 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27978 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27990 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28001 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28014 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28021 | 4 | — | 0460-statistics-1.js |
| statMedian | 28031 | 1 | — | 0460-statistics-1.js |
| statSum | 28035 | 5 | — | 0460-statistics-1.js |
| statOne | 28041 | 17 | — | 0460-statistics-1.js |
| allSame | 28061 | 1 | — | 0460-statistics-1.js |
| statLine | 28064 | 17 | — | 0460-statistics-1.js |
| statR2 | 28083 | 10 | — | 0460-statistics-1.js |
| statModels | 28094 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28213 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28223 | 14 | — | 0460-statistics-1.js |
| slipKey | 28265 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28267 | 155 | — | 0460-statistics-1.js |
| importDecode | 28437 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28454 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28475 | 7 | — | 0460-statistics-1.js |
| importParse | 28483 | 33 | — | 0460-statistics-1.js |
| importFailText | 28516 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28527 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28542 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28617 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28641 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28647 | 2 | — | 0460-statistics-1.js |
| noteWord | 28650 | 1 | — | 0460-statistics-1.js |
| noteUses | 28652 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28661 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29312 | 9 | — | 0460-statistics-1.js |
| DISTS | 29322 | 7 | — | 0460-statistics-1.js |
| distCheck | 29331 | 7 | — | 0460-statistics-1.js |
| distPdf | 29339 | 14 | — | 0460-statistics-1.js |
| distMoments | 29371 | 7 | — | 0470-statistics-2.js |
| distRange | 29378 | 8 | — | 0470-statistics-2.js |
| distExpr | 29392 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29409 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29452 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29480 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29496 | 8 | — | 0470-statistics-2.js |
| tickNum | 29504 | 1 | — | 0470-statistics-2.js |
| binStep | 29508 | 10 | — | 0470-statistics-2.js |
| statPoly | 29519 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29540 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29542 | 1 | — | 0470-statistics-2.js |
| statsWith | 29546 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29552 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30252 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30615 | 1 | — | 0480-tools-1.js |
| toolMatches | 30616 | 6 | — | 0480-tools-1.js |
| toolTexts | 30627 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30640 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30649 | 4 | — | 0480-tools-1.js |
| toolMoment | 30658 | 1 | — | 0480-tools-1.js |
| toolCopy | 30659 | 1 | — | 0480-tools-1.js |
| toolKeep | 30660 | 1 | — | 0480-tools-1.js |
| toolMemo | 30662 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30663 | 1 | — | 0480-tools-1.js |
| itApi | 30664 | 8 | — | 0480-tools-1.js |
| loadCAD | 30673 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30679 | 4 | — | 0480-tools-1.js |
| cadApi | 30683 | 12 | — | 0480-tools-1.js |
| openCAD | 30695 | 4 | — | 0480-tools-1.js |
| pickCad | 30701 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30726 | 8 | — | 0480-tools-1.js |
| cadArrived | 30734 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30761 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30764 | 4 | — | 0480-tools-1.js |
| arApi | 30770 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30777 | 3 | — | 0480-tools-1.js |
| loadTech | 30783 | 4 | — | 0480-tools-1.js |
| jsonOf | 30787 | 1 | — | 0480-tools-1.js |
| techApi | 30788 | 23 | — | 0480-tools-1.js |
| openTech | 30811 | 3 | — | 0480-tools-1.js |
| addToolLine | 30816 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30829 | 1 | — | 0480-tools-1.js |
| itKindOf | 30834 | 15 | — | 0480-tools-1.js |
| itWork | 30849 | 4 | — | 0480-tools-1.js |
| itPreview | 30854 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30863 | 6 | — | 0480-tools-1.js |
| updateItBand | 30872 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30888 | 3 | — | 0480-tools-1.js |
| useTool | 30891 | 11 | — | 0480-tools-1.js |
| toolRow | 30902 | 5 | — | 0480-tools-1.js |
| openTools | 30907 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30950 | 2 | — | 0480-tools-1.js |
| PV | 30953 | 23 | — | 0480-tools-1.js |
| PHYS | 30978 | 144 | — | 0480-tools-1.js |
| sigDigits | 31123 | 8 | — | 0480-tools-1.js |
| sigRound | 31133 | 13 | — | 0480-tools-1.js |
| unitShow | 31147 | 1 | — | 0480-tools-1.js |
| supNum | 31148 | 1 | — | 0480-tools-1.js |
| unitDim | 31151 | 8 | — | 0480-tools-1.js |
| physValue | 31161 | 11 | — | 0480-tools-1.js |
| physParse | 31173 | 6 | — | 0480-tools-1.js |
| physSolve | 31180 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31220 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31417 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31418 | 1 | — | 0480-tools-1.js |
| prRng | 31421 | 5 | — | 0480-tools-1.js |
| prGcd | 31426 | 1 | — | 0480-tools-1.js |
| prQ | 31427 | 1 | — | 0480-tools-1.js |
| prQtext | 31428 | 1 | — | 0480-tools-1.js |
| prPoly | 31431 | 9 | — | 0480-tools-1.js |
| prMake | 31441 | 75 | — | 0480-tools-1.js |
| prSteps | 31517 | 1 | — | 0480-tools-1.js |
| prAsk | 31518 | 6 | — | 0480-tools-1.js |
| prAnswer | 31525 | 8 | — | 0480-tools-1.js |
| prParts | 31534 | 7 | — | 0480-tools-1.js |
| prJudge | 31542 | 23 | — | 0480-tools-1.js |
| prHint | 31566 | 11 | — | 0480-tools-1.js |
| prRedo | 31577 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31578 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31579 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31583 | 2 | — | 0480-tools-1.js |
| prIsIT | 31585 | 1 | — | 0480-tools-1.js |
| prSub | 31586 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31587 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31588 | 76 | — | 0480-tools-1.js |
| prAskIT | 31664 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31690 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31702 | 18 | — | 0480-tools-1.js |
| prHintIT | 31721 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31749 | 32 | — | 0480-tools-1.js |
| itGoName | 31897 | 6 | — | 0490-tools-2.js |
| itGo | 31903 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31908 | 23 | — | 0490-tools-2.js |
| openITIndex | 31931 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31945 | 13 | — | 0490-tools-2.js |
| prPrint | 31958 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31968 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32078 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32162 | 1 | — | 0490-tools-2.js |
| cardOf | 32171 | 1 | — | 0490-tools-2.js |
| levelName | 32172 | 1 | — | 0490-tools-2.js |
| openLearn | 32173 | 30 | — | 0490-tools-2.js |
| cardGraph | 32204 | 34 | — | 0490-tools-2.js |
| cardExample | 32241 | 18 | — | 0490-tools-2.js |
| cardSection | 32259 | 1 | — | 0490-tools-2.js |
| symLearned | 32276 | 1 | — | 0490-tools-2.js |
| symDictInto | 32277 | 26 | — | 0490-tools-2.js |
| symExample | 32305 | 5 | — | 0490-tools-2.js |
| symSlider | 32311 | 25 | — | 0490-tools-2.js |
| openSymCard | 32337 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32364 | 33 | — | 0490-tools-2.js |
| openCard | 32398 | 34 | — | 0490-tools-2.js |
| autoArgs | 32433 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32443 | 27 | — | 0490-tools-2.js |
| keyWhere | 32474 | 8 | — | 0490-tools-2.js |
| howShown | 32482 | 1 | — | 0490-tools-2.js |
| howGo | 32483 | 1 | — | 0490-tools-2.js |
| howRow | 32484 | 9 | — | 0490-tools-2.js |
| cardForLine | 32494 | 24 | — | 0490-tools-2.js |
| cardKeys | 32519 | 1 | — | 0490-tools-2.js |
| cardHow | 32524 | 7 | — | 0490-tools-2.js |
| lsE | 32532 | 1 | — | 0490-tools-2.js |
| lsS | 32533 | 1 | — | 0490-tools-2.js |
| lessonFill | 32544 | 10 | — | 0490-tools-2.js |
| prHow | 32555 | 1 | — | 0490-tools-2.js |
| unitSheet | 32558 | 10 | — | 0490-tools-2.js |
| newestLine | 32571 | 1 | — | 0490-tools-2.js |
| openToolId | 32572 | 1 | — | 0490-tools-2.js |
| open3dTry | 32573 | 7 | — | 0490-tools-2.js |
| needLine | 32580 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32581 | 36 | — | 0490-tools-2.js |
| openAppCard | 32617 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32636 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32641 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32649 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32661 | 8 | — | 0500-lists.js |
| openLists | 32669 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32679 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32738 | 2 | — | 0510-result-actions.js |
| copyActs | 32740 | 1 | — | 0510-result-actions.js |
| valueSheet | 32741 | 6 | — | 0510-result-actions.js |
| resultSheet | 32749 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32763 | 7 | — | 0510-result-actions.js |
| keepResult | 32775 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32942 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33144 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33177 | 10 | — | 0520-settings.js |
| fitBar | 33191 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33202 | 10 | — | 0520-settings.js |
| precisionSheet | 33213 | 14 | — | 0520-settings.js |
| cycle | 33227 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33253 | 5 | — | 0530-about.js |
| shareApp | 33259 | 6 | — | 0530-about.js |
| sendFeedback | 33267 | 9 | — | 0530-about.js |
| openAbout | 33276 | 51 | — | 0530-about.js |
| loadLicenses | 33328 | 10 | — | 0530-about.js |
| openLicenses | 33338 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33368 | 1 | — | 0540-pro.js |
| proPrompt | 33374 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33411 | 5 | — | 0540-pro.js |
| openTerms | 33419 | 1 | — | 0540-pro.js |
| cautionLine | 33425 | 4 | — | 0540-pro.js |
| joinSentences | 33430 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33435 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33447 | 1 | — | 0540-pro.js |
| PRO_LINE | 33449 | 24 | — | 0540-pro.js |
| PRO_INFO | 33474 | 32 | — | 0540-pro.js |
| proFeatures | 33510 | 7 | — | 0540-pro.js |
| proIco | 33540 | 6 | — | 0540-pro.js |
| freeFeatures | 33547 | 6 | — | 0540-pro.js |
| openPro | 33553 | 7 | — | 0540-pro.js |
| proStrip | 33564 | 18 | — | 0540-pro.js |
| fillPro | 33582 | 78 | — | 0540-pro.js |
| buyPro | 33660 | 4 | — | 0540-pro.js |
| restorePro | 33664 | 5 | — | 0540-pro.js |
| proChanged | 33670 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33686 | 30 | — | 0550-export.js |
| plainNumber | 33721 | 10 | — | 0550-export.js |
| clearHistImport | 33739 | 4 | histImport | 0550-export.js |
| importHistory | 33743 | 6 | histImport | 0550-export.js |
| csvContext | 33764 | 6 | — | 0550-export.js |
| readContext | 33770 | 13 | — | 0550-export.js |
| mapSnapshot | 33783 | 1 | — | 0550-export.js |
| fitFormOk | 33788 | 1 | — | 0550-export.js |
| histArith | 33794 | 28 | — | 0550-export.js |
| histValueOk | 33822 | 1 | — | 0550-export.js |
| histDec | 33830 | 1 | — | 0550-export.js |
| histKindCell | 33838 | 1 | — | 0550-export.js |
| histValueCell | 33845 | 1 | — | 0550-export.js |
| histSolFits | 33848 | 9 | — | 0550-export.js |
| histValueFits | 33860 | 21 | — | 0550-export.js |
| histToolFromFile | 33885 | 15 | — | 0550-export.js |
| histKeyExpr | 33901 | 1 | — | 0550-export.js |
| histFromComma | 33903 | 7 | — | 0550-export.js |
| histFromFile | 33914 | 6 | — | 0550-export.js |
| histExprFromFile | 33923 | 4 | — | 0550-export.js |
| histMinute | 33929 | 1 | — | 0550-export.js |
| histFileSame | 33942 | 24 | — | 0550-export.js |
| histAnswerKey | 33969 | 6 | — | 0550-export.js |
| histSameLine | 33975 | 13 | — | 0550-export.js |
| histMergeOk | 33991 | 1 | — | 0550-export.js |
| renumberRead | 33996 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34011 | 6 | — | 0550-export.js |
| parseHistoryFile | 34018 | 91 | — | 0550-export.js |
| histLoss | 34122 | 1 | — | 0550-export.js |
| histCsvKey | 34123 | 1 | — | 0550-export.js |
| readHistoryFile | 34132 | 85 | histPinned | 0550-export.js |
| historyFileText | 34221 | 1 | — | 0550-export.js |
| exportHistory | 34224 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34255 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34260 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34268 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34278 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34284 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34293 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34311 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34341 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34364 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34371 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34406 | 7 | — | 0570-back-pause.js |
| resetKeys | 34417 | 20 | — | 0570-back-pause.js |
| resetSheet | 34437 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34462 | 12 | — | 0570-back-pause.js |
| undoReady | 34476 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34480 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34482 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34485 | 7 | — | 0570-back-pause.js |
| resetAll | 34492 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34522 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34528 | 10 | — | 0570-back-pause.js |
| resetUndo | 34538 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34598 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34607 | 9 | — | 0570-back-pause.js |
| plainObj | 34616 | 1 | — | 0570-back-pause.js |
| nameOk | 34618 | 1 | — | 0570-back-pause.js |
| textOk | 34619 | 1 | — | 0570-back-pause.js |
| defVarOk | 34620 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34621 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34624 | 2 | — | 0570-back-pause.js |
| backupValue | 34627 | 51 | — | 0570-back-pause.js |
| backupCheck | 34681 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34730 | 4 | — | 0570-back-pause.js |
| utf8Size | 34755 | 10 | — | 0570-back-pause.js |
| megabytes | 34765 | 1 | — | 0570-back-pause.js |
| groupedInt | 34766 | 1 | — | 0570-back-pause.js |
| backupOver | 34768 | 35 | — | 0570-back-pause.js |
| backupData | 34804 | 23 | — | 0570-back-pause.js |
| backupExport | 34827 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34864 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34878 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34896 | 13 | — | 0570-back-pause.js |
| backupArrived | 34910 | 7 | — | 0570-back-pause.js |
| backupSheet | 34918 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34948 | 12 | — | 0570-back-pause.js |
| backupApply | 34960 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35008 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35009 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35042 | 3 | — | 0580-boot.js |
| activeSkin | 35045 | 1 | — | 0580-boot.js |
| skinFace | 35047 | 6 | — | 0580-boot.js |
| openSettingAt | 35054 | 8 | — | 0580-boot.js |
| openThemes | 35063 | 5 | — | 0580-boot.js |
| closeSkinTip | 35073 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35074 | 21 | skinTip | 0580-boot.js |
| tellBars | 35098 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35108 | 7 | — | 0580-boot.js |
| addKeyHint | 35116 | 4 | — | 0580-boot.js |
| syncKeyHints | 35120 | 6 | — | 0580-boot.js |
| fitKeyHints | 35128 | 13 | — | 0580-boot.js |
| applyTheme | 35142 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35173 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35197 | 20 | — | 0580-boot.js |
| chooseLanguage | 35220 | 5 | — | 0580-boot.js |
| langAutoLabel | 35226 | 5 | — | 0580-boot.js |
| langAutoNote | 35231 | 1 | — | 0580-boot.js |
| setLanguage | 35232 | 25 | — | 0580-boot.js |
| boot | 35281 | 28 | — | 0580-boot.js |
| startupMark | 35314 | 8 | — | 0580-boot.js |
| startEngine | 35322 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
