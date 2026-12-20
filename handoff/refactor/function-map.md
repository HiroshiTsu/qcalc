# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,718、ページの関数の一番上の関数 1,520、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21638 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29085 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28211 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23011 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21382 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4797 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26084 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24428 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15238 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32434 | 202 | settings | 0520-settings.js |
| liquidPaint | 20468 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23648 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8226 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30745 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19462 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12481 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17801 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15461 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18558 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20260 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29785 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27816 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24709 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30503 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16024 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14985 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14741 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13117 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19934 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4235 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10485 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1314 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2304 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26314 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1213 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9957 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1321 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1810 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2045 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24883 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7394 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2269 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24989 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28089 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1318 | 45 | 2 | keepLine, releaseKept |
| histSel | 1294 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1323 | 7 | 2 | liveCell, liveCellOff |
| page | 1605 | 7 | 2 | setPage, settingsChanged |
| sugData | 11370 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34346 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1294 | 4 | 2 | closeNews, showNews |
| fromBand | 1324 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4774 | 3 | 2 | commit, commitWork |
| skinTip | 34411 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1294 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1323 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1394 | 2 | 2 | autoFold, foldKeys |
| stopping | 4774 | 2 | 2 | commit, commitWork |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1294 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1322 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4774 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10816 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11370 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11370 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33216 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 673 | 45 | 1 | applyNumFmt |
| commaMode | 673 | 36 | 1 | applyNumFmt |
| engineReady | 2831 | 11 | 1 | startEngine |
| ansNos | 1229 | 8 | 1 | setAnsNos |
| PRO | 824 | 6 | 1 | proChanged |
| keysFolded | 1854 | 6 | 1 | foldKeys |
| dualKeys | 1810 | 5 | 1 | applyDualKeys |
| histTouching | 1337 | 4 | 1 | histTouchEnd |
| rpnKeys | 1763 | 4 | 1 | buildKeypad |
| digitsSeen | 25546 | 4 | 1 | digitsMark |
| histReveal | 1327 | 3 | 1 | revealHistLine |
| pinch | 1454 | 3 | 1 | bindPinch |
| olderJob | 7394 | 3 | 1 | renderHistory |
| engineName | 32735 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1296 | 2 | 1 | memOp |
| liveRes | 1322 | 2 | 1 | showPreview |
| progEl | 1982 | 2 | 1 | progBand |
| previewTimer | 2831 | 2 | 1 | exprChanged |
| busyTimer | 4774 | 2 | 1 | commitWork |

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
| deviceLocale | 655 | 4 | — | 0050-number-format.js |
| localeFormat | 662 | 11 | — | 0050-number-format.js |
| groupLike | 680 | 14 | — | 0050-number-format.js |
| applyNumFmt | 695 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 714 | 13 | — | 0050-number-format.js |
| isDigit | 727 | 1 | — | 0050-number-format.js |
| ungroupDots | 733 | 4 | — | 0050-number-format.js |
| toInternal | 737 | 10 | — | 0050-number-format.js |
| toDisplay | 748 | 8 | — | 0050-number-format.js |
| mathSource | 759 | 13 | — | 0050-number-format.js |
| commaMath | 773 | 17 | — | 0050-number-format.js |
| decSign | 791 | 1 | — | 0050-number-format.js |
| formatProblem | 793 | 19 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 825 | 8 | — | 0060-pro.js |
| proOffered | 833 | 1 | — | 0060-pro.js |
| hasPro | 834 | 1 | — | 0060-pro.js |
| proGate | 905 | 6 | — | 0060-pro.js |
| maxPrecision | 911 | 1 | — | 0060-pro.js |
| try3dLeft | 921 | 4 | — | 0060-pro.js |
| can3d | 925 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 927 | 1 | — | 0060-pro.js |
| may3d | 929 | 1 | — | 0060-pro.js |
| open3dOk | 931 | 6 | — | 0060-pro.js |
| startTry3d | 937 | 6 | — | 0060-pro.js |
| endTry3d | 944 | 7 | — | 0060-pro.js |
| showTry3d | 951 | 1 | — | 0060-pro.js |
| trycadLeft | 956 | 1 | — | 0060-pro.js |
| trycadMark | 960 | 1 | — | 0060-pro.js |
| trycadWasOn | 961 | 1 | — | 0060-pro.js |
| cadOk | 962 | 12 | — | 0060-pro.js |
| endTrycad | 974 | 6 | — | 0060-pro.js |
| left3d | 982 | 6 | — | 0060-pro.js |
| reviewApi | 1012 | 4 | — | 0060-pro.js |
| reviewRec | 1016 | 1 | — | 0060-pro.js |
| installTime | 1024 | 6 | — | 0060-pro.js |
| reviewWhy | 1031 | 17 | — | 0060-pro.js |
| reviewMoment | 1049 | 6 | — | 0060-pro.js |
| askReview | 1055 | 6 | — | 0060-pro.js |
| reviewNote | 1061 | 1 | — | 0060-pro.js |
| noteUse | 1067 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1072 | 8 | — | 0060-pro.js |
| reviewDone | 1081 | 7 | — | 0060-pro.js |
| decimalsOnly | 1095 | 1 | — | 0060-pro.js |
| optsFor | 1096 | 4 | — | 0060-pro.js |
| addNotes | 1103 | 4 | — | 0060-pro.js |
| exactBeside | 1110 | 4 | — | 0060-pro.js |
| plainerForms | 1114 | 16 | — | 0060-pro.js |
| engineOpts | 1130 | 7 | — | 0060-pro.js |
| timeLimit | 1140 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1160 | 14 | — | 0070-history.js |
| histLineCheck | 1195 | 1 | — | 0070-history.js |
| histNoOf | 1212 | 1 | — | 0070-history.js |
| numberLines | 1214 | 6 | histNo | 0070-history.js |
| ansSkip | 1228 | 1 | — | 0070-history.js |
| setAnsNos | 1237 | 4 | ansNos | 0070-history.js |
| ansOf | 1243 | 13 | — | 0070-history.js |
| ansFollowHistory | 1258 | 12 | — | 0070-history.js |
| ansNowIndex | 1271 | 6 | — | 0070-history.js |
| saveHistoryNow | 1284 | 1 | — | 0070-history.js |
| trimHistory | 1287 | 6 | — | 0070-history.js |
| clip | 1299 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1348 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1354 | 1 | — | 0080-elements-1.js |
| histUser | 1355 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1356 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1382 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1397 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1408 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1430 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1436 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1455 | 1 | — | 0080-elements-1.js |
| pinchApply | 1458 | 9 | — | 0080-elements-1.js |
| freezeLong | 1471 | 9 | — | 0080-elements-1.js |
| thawLong | 1480 | 1 | — | 0080-elements-1.js |
| bindPinch | 1481 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1591 | 1 | — | 0080-elements-1.js |
| makeKey | 1630 | 44 | — | 0080-elements-1.js |
| bindPress | 1677 | 26 | — | 0080-elements-1.js |
| openVarPop | 1706 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1720 | 1 | — | 0080-elements-1.js |
| symPage | 1724 | 22 | — | 0080-elements-1.js |
| symFields | 1747 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1764 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1812 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1835 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1836 | 12 | — | 0080-elements-1.js |
| foldKeys | 1855 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1871 | 35 | — | 0080-elements-1.js |
| setPage | 1906 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1919 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1932 | 9 | — | 0080-elements-1.js |
| progOn | 1952 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1953 | 4 | — | 0080-elements-1.js |
| progType | 1958 | 7 | — | 0080-elements-1.js |
| progInt | 1966 | 5 | — | 0080-elements-1.js |
| progParts | 1971 | 11 | — | 0080-elements-1.js |
| progBand | 1983 | 10 | progEl | 0080-elements-1.js |
| progSave | 1993 | 1 | — | 0080-elements-1.js |
| rpnClean | 2009 | 9 | — | 0080-elements-1.js |
| rpnItem | 2019 | 8 | — | 0080-elements-1.js |
| rpnLine | 2028 | 1 | — | 0080-elements-1.js |
| rpnFill | 2030 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2037 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2044 | 1 | — | 0080-elements-1.js |
| rpnSave | 2046 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2047 | 1 | — | 0080-elements-1.js |
| rpnKey | 2051 | 7 | — | 0080-elements-1.js |
| rpnArg | 2061 | 14 | — | 0080-elements-1.js |
| rpnWork | 2078 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2088 | 1 | — | 0080-elements-1.js |
| rpnTake | 2089 | 15 | — | 0080-elements-1.js |
| rpnOp | 2104 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2129 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2140 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2151 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2157 | 7 | — | 0080-elements-1.js |
| rpnShown | 2168 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2181 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2212 | 6 | — | 0080-elements-1.js |
| progRefresh | 2219 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2224 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2270 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2275 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2293 | 8 | — | 0080-elements-1.js |
| tgt | 2305 | 1 | — | 0080-elements-1.js |
| targetChanged | 2306 | 1 | — | 0080-elements-1.js |
| boxSelected | 2308 | 1 | — | 0080-elements-1.js |
| insert | 2309 | 32 | — | 0080-elements-1.js |
| naturalKey | 2346 | 17 | — | 0080-elements-1.js |
| naturalMove | 2365 | 11 | — | 0080-elements-1.js |
| mlOn | 2383 | 1 | — | 0080-elements-1.js |
| mlLoad | 2384 | 10 | — | 0080-elements-1.js |
| mlSetup | 2395 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2424 | 1 | — | 0080-elements-1.js |
| mlFromField | 2427 | 12 | — | 0080-elements-1.js |
| mlChanged | 2440 | 12 | — | 0080-elements-1.js |
| mlTidy | 2455 | 5 | — | 0080-elements-1.js |
| mlWords | 2461 | 5 | — | 0080-elements-1.js |
| mlTeX | 2471 | 15 | — | 0080-elements-1.js |
| mlInsert | 2487 | 11 | — | 0080-elements-1.js |
| mlAction | 2499 | 9 | — | 0080-elements-1.js |
| action | 2508 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2595 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2713 | 14 | — | 0080-elements-1.js |
| autosize | 2727 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2749 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2756 | 15 | — | 0080-elements-1.js |
| revealX | 2771 | 15 | — | 0080-elements-1.js |
| focusExpr | 2786 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2800 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2816 | 5 | — | 0090-elements-2.js |
| normalizeField | 2821 | 7 | — | 0090-elements-2.js |
| noteField | 2838 | 9 | — | 0090-elements-2.js |
| stepField | 2847 | 13 | — | 0090-elements-2.js |
| syncTyping | 2862 | 1 | — | 0090-elements-2.js |
| exprChanged | 2863 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2884 | 1 | — | 0090-elements-2.js |
| updateMathView | 2888 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2918 | 8 | — | 0090-elements-2.js |
| mathMarks | 2929 | 9 | — | 0090-elements-2.js |
| naturalSource | 2941 | 8 | — | 0090-elements-2.js |
| revealAt | 2949 | 10 | — | 0090-elements-2.js |
| revealIn | 2960 | 5 | — | 0090-elements-2.js |
| inputNotes | 2994 | 72 | — | 0090-elements-2.js |
| withNotes | 3067 | 10 | — | 0090-elements-2.js |
| previewFor | 3079 | 26 | — | 0090-elements-2.js |
| runPreview | 3105 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3143 | 16 | — | 0090-elements-2.js |
| shownText | 3160 | 6 | — | 0090-elements-2.js |
| displayResult | 3166 | 6 | — | 0090-elements-2.js |
| copyResultText | 3174 | 5 | — | 0090-elements-2.js |
| latexOf | 3182 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3216 | 20 | — | 0090-elements-2.js |
| ungroupText | 3238 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3244 | 4 | — | 0090-elements-2.js |
| resultText | 3248 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3259 | 40 | — | 0090-elements-2.js |
| supText | 3312 | 1 | — | 0090-elements-2.js |
| topApprox | 3314 | 13 | — | 0090-elements-2.js |
| resultLines | 3328 | 7 | — | 0090-elements-2.js |
| hasUnits | 3336 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3341 | 7 | — | 0090-elements-2.js |
| numberNodes | 3351 | 41 | — | 0090-elements-2.js |
| plainInto | 3393 | 13 | — | 0090-elements-2.js |
| groupText | 3412 | 14 | — | 0090-elements-2.js |
| mathWords | 3430 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3494 | 8 | — | 0090-elements-2.js |
| mjLoad | 3508 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3528 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3565 | 7 | — | 0090-elements-2.js |
| showResult | 3572 | 20 | — | 0090-elements-2.js |
| fitLines | 3594 | 27 | — | 0090-elements-2.js |
| mathResult | 3627 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3767 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3768 | 6 | — | 0090-elements-2.js |
| endsOpen | 3775 | 1 | — | 0090-elements-2.js |
| localMessage | 3776 | 13 | — | 0090-elements-2.js |
| sayable | 3797 | 1 | — | 0090-elements-2.js |
| POLE | 3798 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3799 | 1 | — | 0090-elements-2.js |
| typedCall | 3801 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3812 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3825 | 1 | — | 0100-giac-1.js |
| casKind | 3826 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3845 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3857 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3867 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3877 | 10 | — | 0100-giac-1.js |
| casHint | 3889 | 13 | — | 0100-giac-1.js |
| casLoad | 3905 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3909 | 9 | — | 0100-giac-1.js |
| casFailText | 3920 | 1 | — | 0100-giac-1.js |
| casPlain | 3927 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3928 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3933 | 6 | — | 0100-giac-1.js |
| casSame | 3940 | 5 | — | 0100-giac-1.js |
| casNum | 3961 | 6 | — | 0100-giac-1.js |
| casClose | 3969 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3974 | 1 | — | 0100-giac-1.js |
| listOf | 3975 | 1 | — | 0100-giac-1.js |
| casCheck | 3976 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4084 | 5 | — | 0100-giac-1.js |
| casDefinite | 4094 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4146 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4178 | 23 | — | 0100-giac-1.js |
| topSplit | 4202 | 9 | — | 0100-giac-1.js |
| casAngled | 4217 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4223 | 12 | — | 0100-giac-1.js |
| casTry | 4235 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4370 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4389 | 65 | — | 0100-giac-1.js |
| topArgs | 4455 | 10 | — | 0100-giac-1.js |
| engineForm | 4469 | 77 | — | 0100-giac-1.js |
| exactAgain | 4557 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4568 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4605 | 15 | — | 0100-giac-1.js |
| quantityName | 4620 | 1 | — | 0100-giac-1.js |
| dimText | 4622 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4634 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4639 | 25 | — | 0100-giac-1.js |
| showPreview | 4672 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4684 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4685 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4686 | 35 | — | 0100-giac-1.js |
| inchHint | 4724 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4735 | 1 | — | 0100-giac-1.js |
| symbolNote | 4736 | 18 | — | 0100-giac-1.js |
| inchNote | 4754 | 11 | — | 0100-giac-1.js |
| cutMessage | 4766 | 6 | — | 0100-giac-1.js |
| commit | 4785 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4797 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5045 | 1 | — | 0100-giac-1.js |
| keptStale | 5046 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5048 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5052 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5059 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5103 | 19 | — | 0100-giac-1.js |
| releaseKept | 5124 | 31 | kept | 0100-giac-1.js |
| keptCut | 5160 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5208 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5232 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5242 | 16 | — | 0100-giac-1.js |
| definitionMade | 5258 | 27 | — | 0100-giac-1.js |
| setInput | 5286 | 8 | — | 0100-giac-1.js |
| ansResolved | 5300 | 13 | — | 0110-giac-2.js |
| ansAgain | 5318 | 22 | ansLater | 0110-giac-2.js |
| announce | 5363 | 7 | — | 0110-giac-2.js |
| formBoxes | 5396 | 1 | — | 0110-giac-2.js |
| cfRow | 5398 | 1 | — | 0110-giac-2.js |
| cfCol | 5399 | 1 | — | 0110-giac-2.js |
| cfOp | 5400 | 1 | — | 0110-giac-2.js |
| cfBig | 5401 | 1 | — | 0110-giac-2.js |
| cfT | 5402 | 1 | — | 0110-giac-2.js |
| cfLbl | 5403 | 1 | — | 0110-giac-2.js |
| textWidth | 5503 | 1 | — | 0110-giac-2.js |
| cfTeX | 5505 | 1 | — | 0110-giac-2.js |
| renderTeX | 5506 | 4 | — | 0110-giac-2.js |
| scanBox | 5514 | 11 | — | 0110-giac-2.js |
| boxText | 5526 | 5 | — | 0110-giac-2.js |
| isName | 5531 | 1 | — | 0110-giac-2.js |
| asUnknown | 5534 | 5 | — | 0110-giac-2.js |
| formUnknown | 5542 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5544 | 9 | — | 0110-giac-2.js |
| formVar | 5554 | 5 | — | 0110-giac-2.js |
| formValue | 5559 | 10 | — | 0110-giac-2.js |
| eqNames | 5570 | 4 | — | 0110-giac-2.js |
| countEq | 5574 | 1 | — | 0110-giac-2.js |
| formProblems | 5576 | 36 | — | 0110-giac-2.js |
| formMissing | 5613 | 9 | — | 0110-giac-2.js |
| openForm | 5623 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5744 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5806 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5830 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5880 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5884 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5919 | 7 | — | 0110-giac-2.js |
| showCellPos | 5926 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5931 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5959 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5969 | 1 | — | 0110-giac-2.js |
| buildEquations | 5970 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6004 | 2 | — | 0110-giac-2.js |
| removeEquation | 6006 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6017 | 6 | — | 0110-giac-2.js |
| eqSide | 6024 | 5 | — | 0110-giac-2.js |
| solveExpr | 6029 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6043 | 4 | — | 0110-giac-2.js |
| closeForm | 6047 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6059 | 4 | — | 0110-giac-2.js |
| focusBox | 6066 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6075 | 11 | — | 0110-giac-2.js |
| formEnter | 6089 | 17 | — | 0110-giac-2.js |
| formChanged | 6106 | 63 | — | 0110-giac-2.js |
| revealResult | 6173 | 14 | — | 0110-giac-2.js |
| formInsert | 6188 | 17 | — | 0110-giac-2.js |
| formCalculate | 6205 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6230 | 8 | — | 0110-giac-2.js |
| formRestore | 6238 | 8 | — | 0110-giac-2.js |
| formRemember | 6247 | 19 | — | 0110-giac-2.js |
| keepDraft | 6269 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6274 | 5 | — | 0110-giac-2.js |
| formStep | 6280 | 14 | — | 0110-giac-2.js |
| formClear | 6294 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6305 | 23 | — | 0110-giac-2.js |
| matrixCells | 6329 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6339 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6352 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6369 | 6 | — | 0110-giac-2.js |
| pasteValue | 6377 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6385 | 10 | — | 0110-giac-2.js |
| pastedValues | 6396 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6407 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6462 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6470 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6496 | 27 | — | 0110-giac-2.js |
| parseBlock | 6523 | 17 | — | 0110-giac-2.js |
| formPaste | 6540 | 42 | — | 0110-giac-2.js |
| splitTop | 6584 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6595 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6638 | 8 | — | 0110-giac-2.js |
| hasX | 6652 | 1 | — | 0110-giac-2.js |
| hasVar | 6653 | 1 | — | 0110-giac-2.js |
| r6 | 6654 | 1 | — | 0110-giac-2.js |
| eqVars | 6655 | 4 | — | 0110-giac-2.js |
| formGraphable | 6659 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6679 | 11 | — | 0110-giac-2.js |
| around | 6690 | 1 | — | 0110-giac-2.js |
| pairText | 6691 | 1 | — | 0110-giac-2.js |
| formGraph | 6692 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6776 | 11 | — | 0120-giac-3.js |
| plotSystem | 6788 | 15 | — | 0120-giac-3.js |
| matrixRows | 6814 | 15 | — | 0120-giac-3.js |
| graphRoute | 6829 | 32 | — | 0120-giac-3.js |
| graphOf | 6861 | 23 | — | 0120-giac-3.js |
| graphLabel | 6885 | 2 | — | 0120-giac-3.js |
| plottable | 6892 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6901 | 1 | — | 0120-giac-3.js |
| beforeClose | 6903 | 4 | — | 0120-giac-3.js |
| selectBox | 6909 | 17 | — | 0120-giac-3.js |
| firstPart | 6928 | 5 | — | 0120-giac-3.js |
| lineRefs | 6940 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6941 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6963 | 16 | — | 0120-giac-3.js |
| insertText | 6982 | 7 | — | 0120-giac-3.js |
| wrapValue | 6989 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7003 | 7 | — | 0120-giac-3.js |
| roundHowText | 7011 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7017 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7042 | 4 | — | 0120-giac-3.js |
| halfUlp | 7047 | 5 | — | 0120-giac-3.js |
| applyUnc | 7054 | 9 | — | 0120-giac-3.js |
| settlePM | 7067 | 1 | — | 0120-giac-3.js |
| settleUnc | 7072 | 14 | — | 0120-giac-3.js |
| pmRight | 7104 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7105 | 1 | — | 0120-giac-3.js |
| lossKind | 7106 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7121 | 1 | — | 0120-giac-3.js |
| lossFound | 7124 | 17 | — | 0120-giac-3.js |
| settleLoss | 7143 | 31 | — | 0120-giac-3.js |
| lossPreview | 7176 | 6 | — | 0120-giac-3.js |
| decParts | 7183 | 6 | — | 0120-giac-3.js |
| sigDigits | 7190 | 1 | — | 0120-giac-3.js |
| roundSig | 7192 | 12 | — | 0120-giac-3.js |
| decAgree | 7205 | 7 | — | 0120-giac-3.js |
| curPrecision | 7213 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7217 | 1 | — | 0120-giac-3.js |
| ansBack | 7233 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7247 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7249 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7253 | 5 | — | 0120-giac-3.js |
| refApprox | 7259 | 10 | — | 0120-giac-3.js |
| refineRefs | 7273 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7304 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7316 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7322 | 4 | — | 0120-giac-3.js |
| insertResult | 7327 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7361 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7370 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7372 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7378 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7379 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7387 | 1 | — | 0120-giac-3.js |
| renderHistory | 7395 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7434 | 4 | — | 0120-giac-3.js |
| drawOlder | 7438 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7453 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7457 | 12 | — | 0120-giac-3.js |
| historyItem | 7470 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7524 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7550 | 16 | — | 0120-giac-3.js |
| oneItems | 7571 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7572 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7573 | 11 | — | 0120-giac-3.js |
| oneLines | 7584 | 14 | — | 0120-giac-3.js |
| edgeFade | 7600 | 6 | — | 0120-giac-3.js |
| fadeSel | 7610 | 1 | — | 0120-giac-3.js |
| fadesIn | 7611 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7624 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7633 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7659 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7710 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7711 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7719 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7751 | 89 | — | 0120-giac-3.js |
| functionOfX | 7843 | 8 | — | 0120-giac-3.js |
| outerParens | 7852 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7871 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7930 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7940 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7950 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7963 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7967 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7979 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7990 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7993 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8013 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8019 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8020 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8027 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8054 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8074 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8184 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8226 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8415 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8480 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8512 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8532 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9644 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9656 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9679 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9682 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9686 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9703 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9704 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9716 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9727 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9789 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9828 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9941 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9983 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9990 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9991 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10004 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10005 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10006 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10012 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10038 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10046 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10112 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10154 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10163 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10172 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10181 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10191 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10205 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10221 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10226 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10238 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10239 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10240 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10241 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10245 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10248 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10256 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10257 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10269 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10270 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10272 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10300 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10315 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10316 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10326 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10339 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10373 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10385 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10477 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10486 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10503 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10512 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10533 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10539 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10560 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10566 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10576 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10591 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10623 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10628 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10665 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10678 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10722 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10789 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10797 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10817 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10822 | 14 | — | 0160-examples.js |
| runStarter | 10836 | 6 | nextOpts | 0160-examples.js |
| useExample | 10984 | 5 | — | 0160-examples.js |
| openExamples | 10989 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11023 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11058 | 7 | — | 0170-catalogs.js |
| catName | 11102 | 1 | — | 0170-catalogs.js |
| openCatalog | 11237 | 73 | — | 0170-catalogs.js |
| catalogRow | 11310 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11343 | 11 | — | 0170-catalogs.js |
| useItem | 11354 | 5 | — | 0170-catalogs.js |
| unitText | 11396 | 5 | — | 0170-catalogs.js |
| loadSugData | 11401 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11408 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11436 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11447 | 15 | — | 0170-catalogs.js |
| unitsIn | 11464 | 14 | — | 0170-catalogs.js |
| unitNote | 11478 | 1 | — | 0170-catalogs.js |
| conversionChips | 11480 | 13 | — | 0170-catalogs.js |
| nameChips | 11495 | 40 | — | 0170-catalogs.js |
| unitCategory | 11536 | 4 | — | 0170-catalogs.js |
| showSuggest | 11540 | 11 | — | 0170-catalogs.js |
| applySuggest | 11552 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11573 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11613 | 62 | — | 0170-catalogs.js |
| argContext | 11680 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11698 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11733 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11761 | 1 | — | 0180-plot.js |
| topParts | 11763 | 12 | — | 0180-plot.js |
| topEquals | 11776 | 9 | — | 0180-plot.js |
| lineItems | 11788 | 28 | — | 0180-plot.js |
| equal2dKey | 11820 | 1 | — | 0180-plot.js |
| equal2dFor | 11821 | 9 | — | 0180-plot.js |
| plotItems | 11830 | 7 | — | 0180-plot.js |
| boxKind | 11838 | 1 | — | 0180-plot.js |
| tRange | 11840 | 1 | — | 0180-plot.js |
| sampleCurve | 11842 | 27 | — | 0180-plot.js |
| marchCells | 11871 | 48 | — | 0180-plot.js |
| gridAxis | 11919 | 1 | — | 0180-plot.js |
| computeImplicit | 11921 | 45 | — | 0180-plot.js |
| implicitWindow | 11967 | 8 | — | 0180-plot.js |
| shownExpr | 11978 | 1 | — | 0180-plot.js |
| setItems | 11979 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12016 | 1 | — | 0190-sliders.js |
| sliderLetters | 12018 | 13 | — | 0190-sliders.js |
| withSliders | 12032 | 4 | — | 0190-sliders.js |
| sliderOf | 12039 | 9 | — | 0190-sliders.js |
| sliderSet | 12048 | 5 | — | 0190-sliders.js |
| sliderNum | 12054 | 5 | — | 0190-sliders.js |
| sliderValues | 12059 | 5 | — | 0190-sliders.js |
| sliderShown | 12064 | 1 | — | 0190-sliders.js |
| sliderBox | 12067 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12193 | 22 | — | 0190-sliders.js |
| sliderGif | 12217 | 39 | — | 0190-sliders.js |
| frameWithBand | 12257 | 12 | — | 0190-sliders.js |
| closedCurve | 12271 | 6 | — | 0190-sliders.js |
| selfCrossings | 12283 | 35 | — | 0190-sliders.js |
| crossesItself | 12318 | 38 | — | 0190-sliders.js |
| overlapShare | 12359 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12395 | 1 | — | 0190-sliders.js |
| curveValue | 12396 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12410 | 23 | — | 0190-sliders.js |
| computeCurves | 12433 | 9 | — | 0190-sliders.js |
| curvesBox | 12443 | 8 | — | 0190-sliders.js |
| drawCurves | 12451 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12471 | 10 | — | 0190-sliders.js |
| openPlot | 12481 | 174 | — | 0190-sliders.js |
| openPlotWith | 12663 | 30 | — | 0190-sliders.js |
| askEngine | 12699 | 4 | — | 0190-sliders.js |
| numValue | 12707 | 4 | — | 0190-sliders.js |
| exactText | 12712 | 4 | — | 0190-sliders.js |
| applyPending | 12717 | 35 | — | 0190-sliders.js |
| compute | 12752 | 84 | — | 0190-sliders.js |
| autoView | 12836 | 50 | — | 0190-sliders.js |
| ctlRoom | 12887 | 4 | — | 0190-sliders.js |
| withoutRoom | 12892 | 5 | — | 0190-sliders.js |
| gifRoom | 12898 | 5 | — | 0190-sliders.js |
| niceStep | 12903 | 6 | — | 0190-sliders.js |
| engineNum | 12910 | 3 | — | 0190-sliders.js |
| fmt | 12914 | 7 | — | 0190-sliders.js |
| gridValues | 12923 | 8 | — | 0190-sliders.js |
| viewOk | 12932 | 4 | — | 0190-sliders.js |
| draw | 12936 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13047 | 27 | — | 0190-sliders.js |
| shortValue | 13076 | 10 | — | 0190-sliders.js |
| zoom | 13086 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13117 | 134 | — | 0190-sliders.js |
| showPoint | 13251 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13277 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13323 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13324 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13329 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13345 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13349 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13350 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13365 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13391 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13398 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13413 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13454 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13459 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13461 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13470 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13481 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13492 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13503 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13527 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13540 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13561 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13575 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13594 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13614 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13627 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13656 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13661 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13674 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13684 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13703 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13726 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13732 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13739 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13758 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13784 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13796 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13809 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13816 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13817 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13819 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13820 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13826 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13843 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13870 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13937 | 56 | — | 0230-area.js |
| syncAreaBox | 13994 | 8 | — | 0230-area.js |
| setAreaOpen | 14004 | 11 | — | 0230-area.js |
| revToggled | 14017 | 11 | — | 0230-area.js |
| revFailed | 14036 | 6 | — | 0230-area.js |
| revLit | 14042 | 1 | — | 0230-area.js |
| revTo3d | 14043 | 25 | — | 0230-area.js |
| revHint | 14070 | 5 | — | 0230-area.js |
| revReady | 14077 | 7 | — | 0230-area.js |
| buildShapes | 14088 | 27 | — | 0230-area.js |
| buildShapes2d | 14115 | 1 | — | 0230-area.js |
| drawShape2d | 14118 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14129 | 19 | — | 0230-area.js |
| areaG | 14148 | 1 | — | 0230-area.js |
| areaTyped | 14152 | 1 | — | 0230-area.js |
| areaPairChanged | 14153 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14220 | 16 | — | 0230-area.js |
| findCrossings | 14238 | 32 | — | 0230-area.js |
| niceNumber | 14272 | 14 | — | 0230-area.js |
| short | 14286 | 1 | — | 0230-area.js |
| numberPart | 14288 | 4 | — | 0230-area.js |
| splitRoots | 14293 | 8 | — | 0230-area.js |
| computeArea | 14304 | 9 | — | 0230-area.js |
| areaKey | 14314 | 4 | — | 0230-area.js |
| showAreaMode | 14318 | 7 | — | 0230-area.js |
| setAreaMode | 14325 | 11 | — | 0230-area.js |
| revealArea | 14337 | 9 | — | 0230-area.js |
| computeAreaOnly | 14347 | 72 | — | 0230-area.js |
| numberPartVec | 14419 | 1 | — | 0230-area.js |
| seriesY | 14422 | 11 | — | 0230-area.js |
| drawArea | 14433 | 88 | — | 0230-area.js |
| fmtK | 14522 | 5 | — | 0230-area.js |
| revState | 14528 | 4 | — | 0230-area.js |
| revUndoable | 14532 | 12 | — | 0230-area.js |
| revRestore | 14544 | 7 | — | 0230-area.js |
| revOpen | 14552 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14571 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14572 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14574 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14577 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14586 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14589 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14601 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14635 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14642 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14650 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14670 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14680 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14684 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14739 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14741 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14879 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14906 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14985 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15127 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15159 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15172 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15188 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15189 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15191 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15203 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15216 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15223 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15227 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15238 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15444 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15461 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15627 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15645 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15648 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15672 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15692 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15699 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15724 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15737 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15803 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15916 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15951 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15964 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15993 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16015 | 1 | — | 0260-volume.js |
| shapeTo3d | 16017 | 7 | — | 0260-volume.js |
| buildVolume3d | 16024 | 141 | — | 0260-volume.js |
| volumeAuto | 16167 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16179 | 5 | — | 0260-volume.js |
| drawSphere | 16186 | 25 | — | 0260-volume.js |
| clearVolume | 16212 | 8 | — | 0260-volume.js |
| setVolumeShade | 16222 | 14 | — | 0260-volume.js |
| solidNow | 16244 | 7 | — | 0260-volume.js |
| showSolidValues | 16251 | 17 | — | 0260-volume.js |
| solidRefresh | 16269 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16274 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16281 | 30 | — | 0260-volume.js |
| volumeSetup | 16312 | 10 | — | 0260-volume.js |
| realRegion | 16332 | 9 | — | 0260-volume.js |
| findRealRegion | 16341 | 58 | — | 0260-volume.js |
| signChanges | 16400 | 9 | — | 0260-volume.js |
| polar | 16409 | 1 | — | 0260-volume.js |
| regionExpr | 16412 | 6 | — | 0260-volume.js |
| regionNumeric | 16420 | 10 | — | 0260-volume.js |
| regionDigits | 16431 | 1 | — | 0260-volume.js |
| regionExact | 16437 | 1 | — | 0260-volume.js |
| regionIntegral | 16440 | 9 | — | 0260-volume.js |
| aboutValue | 16450 | 1 | — | 0260-volume.js |
| computeVolume | 16453 | 32 | — | 0260-volume.js |
| encOffer | 16488 | 9 | — | 0260-volume.js |
| computeSurface | 16499 | 64 | — | 0260-volume.js |
| encD | 16586 | 1 | — | 0260-volume.js |
| encGrid | 16588 | 5 | — | 0260-volume.js |
| encParts | 16594 | 22 | — | 0260-volume.js |
| encEdge | 16618 | 14 | — | 0260-volume.js |
| nearSimples | 16633 | 12 | — | 0260-volume.js |
| nearSimple | 16645 | 1 | — | 0260-volume.js |
| shiftSq | 16647 | 1 | — | 0260-volume.js |
| encValues | 16649 | 1 | — | 0260-volume.js |
| encRound | 16651 | 39 | — | 0260-volume.js |
| encRect | 16692 | 33 | — | 0260-volume.js |
| encSum | 16727 | 28 | — | 0260-volume.js |
| encNumeric | 16757 | 6 | — | 0260-volume.js |
| encText | 16764 | 12 | — | 0260-volume.js |
| encExpr | 16778 | 13 | — | 0260-volume.js |
| encIntegral | 16793 | 20 | — | 0260-volume.js |
| encRegion | 16816 | 34 | — | 0260-volume.js |
| computeEnclosed | 16851 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16940 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16941 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16955 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16972 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16974 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17073 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17145 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17162 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17162 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17164 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17171 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17186 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17194 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17200 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17234 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17244 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17255 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17339 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17345 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17363 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17436 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17438 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17447 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17472 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17503 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17569 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17589 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17602 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17613 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17614 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17620 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17670 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17671 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17677 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17701 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17710 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17741 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17748 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17751 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17758 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17776 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17780 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17795 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17800 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17801 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17976 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17989 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18039 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18047 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18063 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18097 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18115 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18116 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18123 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18129 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18141 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18146 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18161 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18180 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18201 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18251 | 10 | — | 0290-3d-plot-1.js |
| labText | 18262 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18265 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18266 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18277 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18292 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18297 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18316 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18331 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18360 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18362 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18364 | 1 | — | 0290-3d-plot-1.js |
| digits | 18366 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18376 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18380 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18387 | 29 | — | 0290-3d-plot-1.js |
| digText | 18417 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18426 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18428 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18430 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18434 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18446 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18526 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18535 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18551 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18558 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18722 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18749 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18778 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18799 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18811 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18824 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18837 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18897 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18900 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18929 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19007 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19038 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19080 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19126 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19133 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19139 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19148 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19153 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19159 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19160 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19161 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19165 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19166 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19167 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19175 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19227 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19251 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19308 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19338 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19369 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19393 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19400 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19455 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19462 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19673 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19692 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19735 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19738 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19739 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19741 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19745 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19751 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19866 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19914 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19934 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20069 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20082 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20139 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20260 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20425 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20468 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20668 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20689 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20691 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20702 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20721 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20752 | 1 | — | 0310-3d-plot-3.js |
| pp | 20754 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20757 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20764 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20774 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20781 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20819 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20859 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20867 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20874 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20904 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20906 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20913 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20930 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20944 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21019 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21134 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21204 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21233 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21286 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21311 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21370 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21382 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21634 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21638 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22421 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22434 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22455 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22486 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22706 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22707 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22709 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22718 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22719 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22721 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22724 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22725 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22731 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22742 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22743 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22756 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22789 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22801 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22821 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22844 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22868 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22889 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22904 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22924 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22949 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22959 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22982 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23011 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23533 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23539 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23541 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23560 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23618 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23622 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23628 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23636 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23648 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23848 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23851 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23854 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23855 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23856 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23882 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23889 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23901 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23910 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23930 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23953 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23959 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23963 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23982 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24020 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24064 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24098 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24100 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24101 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24107 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24109 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24121 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24134 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24146 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24157 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24176 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24189 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24211 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24218 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24230 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24235 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24280 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24308 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24323 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24360 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24428 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24637 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24662 | 14 | — | 0380-user-definitions.js |
| noteNames | 24677 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24689 | 20 | — | 0380-user-definitions.js |
| openDefs | 24709 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24858 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24866 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24884 | 9 | — | 0390-exchange-rates.js |
| openRates | 24893 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24927 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24934 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24945 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24955 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24990 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25005 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25016 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25027 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 25037 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25073 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25086 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25093 | 12 | — | 0400-history-search-selection.js |
| selMore | 25105 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25135 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25140 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25151 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25155 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25168 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25173 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25198 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25223 | 12 | — | 0410-memory-keys.js |
| showMemory | 25235 | 4 | — | 0410-memory-keys.js |
| memOp | 25239 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25291 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25308 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25318 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25324 | 5 | — | 0420-what-is-new.js |
| closeNews | 25331 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25332 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25377 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25400 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25401 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25404 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25415 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25417 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25446 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25456 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25461 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25470 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25520 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25522 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25538 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25547 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25555 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25572 | 20 | — | 0430-display-digits-per-screen.js |
| decSmall | 25593 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25611 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25618 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25634 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25637 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25643 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25652 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25662 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25673 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25696 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25717 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25718 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25732 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25738 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25744 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25759 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25859 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25887 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25893 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25902 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 25909 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25918 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25923 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25928 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25929 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25930 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25939 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25944 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25955 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25962 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25986 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25989 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26006 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26037 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26044 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26047 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26050 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26054 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26065 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26084 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26299 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26317 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26319 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26327 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26330 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26339 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26346 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26353 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26381 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26382 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26386 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26398 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26412 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26474 | 28 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26506 | 72 | — | 0440-everyday-calculations.js |
| splitExact | 26586 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26599 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26632 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26695 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26697 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26733 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26740 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26742 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26743 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26745 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26745 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26746 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26748 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26749 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26752 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26756 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26756 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26758 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26759 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26760 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26762 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26764 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26777 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26783 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26786 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26787 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26791 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 26850 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26860 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26870 | 94 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26970 | 77 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27049 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27098 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27171 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27211 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27216 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27222 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27280 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27287 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27289 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27309 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27310 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27311 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27313 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27316 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27317 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27363 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27378 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27382 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27388 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27394 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27440 | 1 | — | 0450-conversion.js |
| fuelFrom | 27441 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27444 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27463 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27465 | 5 | — | 0460-statistics-1.js |
| statNum | 27471 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27486 | 5 | — | 0460-statistics-1.js |
| statVal | 27495 | 4 | — | 0460-statistics-1.js |
| statPlain | 27506 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27527 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27539 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27550 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27563 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27570 | 4 | — | 0460-statistics-1.js |
| statMedian | 27580 | 1 | — | 0460-statistics-1.js |
| statSum | 27584 | 5 | — | 0460-statistics-1.js |
| statOne | 27590 | 17 | — | 0460-statistics-1.js |
| allSame | 27610 | 1 | — | 0460-statistics-1.js |
| statLine | 27613 | 17 | — | 0460-statistics-1.js |
| statR2 | 27632 | 10 | — | 0460-statistics-1.js |
| statModels | 27643 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27762 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27772 | 14 | — | 0460-statistics-1.js |
| slipKey | 27814 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27816 | 155 | — | 0460-statistics-1.js |
| importDecode | 27986 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28003 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28024 | 7 | — | 0460-statistics-1.js |
| importParse | 28032 | 33 | — | 0460-statistics-1.js |
| importFailText | 28065 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28076 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28091 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28166 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28191 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28197 | 2 | — | 0460-statistics-1.js |
| noteWord | 28200 | 1 | — | 0460-statistics-1.js |
| noteUses | 28202 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28211 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28862 | 9 | — | 0460-statistics-1.js |
| DISTS | 28872 | 7 | — | 0460-statistics-1.js |
| distCheck | 28881 | 7 | — | 0460-statistics-1.js |
| distPdf | 28889 | 14 | — | 0460-statistics-1.js |
| distMoments | 28904 | 7 | — | 0470-statistics-2.js |
| distRange | 28911 | 8 | — | 0470-statistics-2.js |
| distExpr | 28925 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28942 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28985 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29013 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29029 | 8 | — | 0470-statistics-2.js |
| tickNum | 29037 | 1 | — | 0470-statistics-2.js |
| binStep | 29041 | 10 | — | 0470-statistics-2.js |
| statPoly | 29052 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29073 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29075 | 1 | — | 0470-statistics-2.js |
| statsWith | 29079 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29085 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29785 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30148 | 1 | — | 0480-tools-1.js |
| toolMatches | 30149 | 6 | — | 0480-tools-1.js |
| toolTexts | 30160 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30173 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30182 | 4 | — | 0480-tools-1.js |
| toolMoment | 30191 | 1 | — | 0480-tools-1.js |
| toolCopy | 30192 | 1 | — | 0480-tools-1.js |
| toolKeep | 30193 | 1 | — | 0480-tools-1.js |
| toolMemo | 30195 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30196 | 1 | — | 0480-tools-1.js |
| itApi | 30197 | 8 | — | 0480-tools-1.js |
| loadCAD | 30206 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30212 | 4 | — | 0480-tools-1.js |
| cadApi | 30216 | 12 | — | 0480-tools-1.js |
| openCAD | 30228 | 4 | — | 0480-tools-1.js |
| pickCad | 30234 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30259 | 8 | — | 0480-tools-1.js |
| cadArrived | 30267 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30294 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30297 | 4 | — | 0480-tools-1.js |
| arApi | 30303 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30310 | 3 | — | 0480-tools-1.js |
| loadTech | 30316 | 4 | — | 0480-tools-1.js |
| jsonOf | 30320 | 1 | — | 0480-tools-1.js |
| techApi | 30321 | 23 | — | 0480-tools-1.js |
| openTech | 30344 | 3 | — | 0480-tools-1.js |
| addToolLine | 30349 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30360 | 1 | — | 0480-tools-1.js |
| itKindOf | 30365 | 10 | — | 0480-tools-1.js |
| itWork | 30375 | 4 | — | 0480-tools-1.js |
| itPreview | 30380 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30388 | 6 | — | 0480-tools-1.js |
| updateItBand | 30397 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30413 | 3 | — | 0480-tools-1.js |
| useTool | 30416 | 11 | — | 0480-tools-1.js |
| toolRow | 30427 | 5 | — | 0480-tools-1.js |
| openTools | 30432 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30475 | 2 | — | 0480-tools-1.js |
| PV | 30478 | 23 | — | 0480-tools-1.js |
| PHYS | 30503 | 144 | — | 0480-tools-1.js |
| sigDigits | 30648 | 8 | — | 0480-tools-1.js |
| sigRound | 30658 | 13 | — | 0480-tools-1.js |
| unitShow | 30672 | 1 | — | 0480-tools-1.js |
| supNum | 30673 | 1 | — | 0480-tools-1.js |
| unitDim | 30676 | 8 | — | 0480-tools-1.js |
| physValue | 30686 | 11 | — | 0480-tools-1.js |
| physParse | 30698 | 6 | — | 0480-tools-1.js |
| physSolve | 30705 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30745 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30942 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30943 | 1 | — | 0480-tools-1.js |
| prRng | 30946 | 5 | — | 0480-tools-1.js |
| prGcd | 30951 | 1 | — | 0480-tools-1.js |
| prQ | 30952 | 1 | — | 0480-tools-1.js |
| prQtext | 30953 | 1 | — | 0480-tools-1.js |
| prPoly | 30956 | 9 | — | 0480-tools-1.js |
| prMake | 30966 | 75 | — | 0480-tools-1.js |
| prSteps | 31042 | 1 | — | 0480-tools-1.js |
| prAsk | 31043 | 6 | — | 0480-tools-1.js |
| prAnswer | 31050 | 8 | — | 0480-tools-1.js |
| prParts | 31059 | 7 | — | 0480-tools-1.js |
| prJudge | 31067 | 23 | — | 0480-tools-1.js |
| prHint | 31091 | 11 | — | 0480-tools-1.js |
| prRedo | 31102 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31103 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31104 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31108 | 2 | — | 0480-tools-1.js |
| prIsIT | 31110 | 1 | — | 0480-tools-1.js |
| prSub | 31111 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31112 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31113 | 76 | — | 0480-tools-1.js |
| prAskIT | 31189 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31215 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31227 | 18 | — | 0480-tools-1.js |
| prHintIT | 31246 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31274 | 32 | — | 0480-tools-1.js |
| itGoName | 31422 | 6 | — | 0490-tools-2.js |
| itGo | 31428 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31433 | 23 | — | 0490-tools-2.js |
| openITIndex | 31456 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31470 | 13 | — | 0490-tools-2.js |
| prPrint | 31483 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31493 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31603 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31687 | 1 | — | 0490-tools-2.js |
| cardOf | 31696 | 1 | — | 0490-tools-2.js |
| levelName | 31697 | 1 | — | 0490-tools-2.js |
| openLearn | 31698 | 30 | — | 0490-tools-2.js |
| cardGraph | 31729 | 34 | — | 0490-tools-2.js |
| cardExample | 31764 | 18 | — | 0490-tools-2.js |
| cardSection | 31782 | 1 | — | 0490-tools-2.js |
| symLearned | 31797 | 1 | — | 0490-tools-2.js |
| symDictInto | 31798 | 24 | — | 0490-tools-2.js |
| symExample | 31824 | 5 | — | 0490-tools-2.js |
| symSlider | 31830 | 23 | — | 0490-tools-2.js |
| openSymCard | 31854 | 25 | — | 0490-tools-2.js |
| openSymPractice | 31880 | 22 | — | 0490-tools-2.js |
| openCard | 31903 | 34 | — | 0490-tools-2.js |
| autoArgs | 31938 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31948 | 27 | — | 0490-tools-2.js |
| keyWhere | 31979 | 8 | — | 0490-tools-2.js |
| howShown | 31987 | 1 | — | 0490-tools-2.js |
| howGo | 31988 | 1 | — | 0490-tools-2.js |
| howRow | 31989 | 9 | — | 0490-tools-2.js |
| cardForLine | 31999 | 24 | — | 0490-tools-2.js |
| cardKeys | 32024 | 1 | — | 0490-tools-2.js |
| cardHow | 32029 | 7 | — | 0490-tools-2.js |
| lsE | 32037 | 1 | — | 0490-tools-2.js |
| lsS | 32038 | 1 | — | 0490-tools-2.js |
| lessonFill | 32049 | 10 | — | 0490-tools-2.js |
| prHow | 32060 | 1 | — | 0490-tools-2.js |
| unitSheet | 32063 | 10 | — | 0490-tools-2.js |
| newestLine | 32076 | 1 | — | 0490-tools-2.js |
| openToolId | 32077 | 1 | — | 0490-tools-2.js |
| open3dTry | 32078 | 7 | — | 0490-tools-2.js |
| needLine | 32085 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32086 | 36 | — | 0490-tools-2.js |
| openAppCard | 32122 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32141 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32146 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32154 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32166 | 8 | — | 0500-lists.js |
| openLists | 32174 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32184 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32237 | 2 | — | 0510-result-actions.js |
| copyActs | 32239 | 1 | — | 0510-result-actions.js |
| valueSheet | 32240 | 6 | — | 0510-result-actions.js |
| resultSheet | 32248 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32262 | 7 | — | 0510-result-actions.js |
| keepResult | 32274 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32434 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32636 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32669 | 10 | — | 0520-settings.js |
| fitBar | 32683 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32694 | 10 | — | 0520-settings.js |
| precisionSheet | 32705 | 14 | — | 0520-settings.js |
| cycle | 32719 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32745 | 5 | — | 0530-about.js |
| shareApp | 32751 | 6 | — | 0530-about.js |
| sendFeedback | 32759 | 9 | — | 0530-about.js |
| openAbout | 32768 | 51 | — | 0530-about.js |
| loadLicenses | 32820 | 10 | — | 0530-about.js |
| openLicenses | 32830 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32863 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32900 | 5 | — | 0540-pro.js |
| openTerms | 32908 | 1 | — | 0540-pro.js |
| cautionLine | 32914 | 4 | — | 0540-pro.js |
| joinSentences | 32919 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32924 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32936 | 1 | — | 0540-pro.js |
| PRO_LINE | 32938 | 24 | — | 0540-pro.js |
| PRO_INFO | 32963 | 32 | — | 0540-pro.js |
| proFeatures | 32999 | 7 | — | 0540-pro.js |
| proIco | 33029 | 6 | — | 0540-pro.js |
| freeFeatures | 33036 | 6 | — | 0540-pro.js |
| openPro | 33042 | 7 | — | 0540-pro.js |
| proStrip | 33053 | 18 | — | 0540-pro.js |
| fillPro | 33071 | 78 | — | 0540-pro.js |
| buyPro | 33149 | 4 | — | 0540-pro.js |
| restorePro | 33153 | 5 | — | 0540-pro.js |
| proChanged | 33159 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33175 | 30 | — | 0550-export.js |
| plainNumber | 33206 | 5 | — | 0550-export.js |
| clearHistImport | 33219 | 4 | histImport | 0550-export.js |
| importHistory | 33223 | 6 | histImport | 0550-export.js |
| fitFormOk | 33243 | 1 | — | 0550-export.js |
| histArith | 33244 | 15 | — | 0550-export.js |
| histValueOk | 33259 | 1 | — | 0550-export.js |
| histDec | 33267 | 1 | — | 0550-export.js |
| histKindCell | 33273 | 1 | — | 0550-export.js |
| histSolFits | 33279 | 7 | — | 0550-export.js |
| histValueFits | 33289 | 13 | — | 0550-export.js |
| histToolFromFile | 33306 | 15 | — | 0550-export.js |
| histKeyExpr | 33322 | 1 | — | 0550-export.js |
| histFromComma | 33324 | 7 | — | 0550-export.js |
| histFromFile | 33335 | 6 | — | 0550-export.js |
| histExprFromFile | 33344 | 4 | — | 0550-export.js |
| histMinute | 33350 | 1 | — | 0550-export.js |
| histFileSame | 33363 | 21 | — | 0550-export.js |
| histAnswerKey | 33387 | 6 | — | 0550-export.js |
| histSameLine | 33393 | 7 | — | 0550-export.js |
| renumberRead | 33404 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33417 | 6 | — | 0550-export.js |
| parseHistoryFile | 33424 | 66 | — | 0550-export.js |
| histCsvKey | 33497 | 1 | — | 0550-export.js |
| readHistoryFile | 33506 | 66 | histPinned | 0550-export.js |
| historyFileText | 33576 | 1 | — | 0550-export.js |
| exportHistory | 33579 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33610 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33615 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33623 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33633 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33639 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33648 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33666 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33696 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33719 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33726 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33761 | 7 | — | 0570-back-pause.js |
| resetKeys | 33772 | 20 | — | 0570-back-pause.js |
| resetSheet | 33792 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33817 | 12 | — | 0570-back-pause.js |
| undoReady | 33831 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33835 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33837 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33840 | 7 | — | 0570-back-pause.js |
| resetAll | 33847 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33877 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33883 | 10 | — | 0570-back-pause.js |
| resetUndo | 33893 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33953 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33962 | 9 | — | 0570-back-pause.js |
| plainObj | 33971 | 1 | — | 0570-back-pause.js |
| nameOk | 33973 | 1 | — | 0570-back-pause.js |
| textOk | 33974 | 1 | — | 0570-back-pause.js |
| defVarOk | 33975 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33976 | 1 | — | 0570-back-pause.js |
| symIdsOk | 33979 | 2 | — | 0570-back-pause.js |
| backupValue | 33982 | 50 | — | 0570-back-pause.js |
| backupCheck | 34035 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34084 | 4 | — | 0570-back-pause.js |
| utf8Size | 34109 | 10 | — | 0570-back-pause.js |
| megabytes | 34119 | 1 | — | 0570-back-pause.js |
| groupedInt | 34120 | 1 | — | 0570-back-pause.js |
| backupOver | 34122 | 35 | — | 0570-back-pause.js |
| backupData | 34158 | 23 | — | 0570-back-pause.js |
| backupExport | 34181 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34218 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34232 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34250 | 13 | — | 0570-back-pause.js |
| backupArrived | 34264 | 7 | — | 0570-back-pause.js |
| backupSheet | 34272 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 34298 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34347 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34348 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34381 | 3 | — | 0580-boot.js |
| activeSkin | 34384 | 1 | — | 0580-boot.js |
| skinFace | 34386 | 6 | — | 0580-boot.js |
| openSettingAt | 34393 | 8 | — | 0580-boot.js |
| openThemes | 34402 | 5 | — | 0580-boot.js |
| closeSkinTip | 34412 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34413 | 21 | skinTip | 0580-boot.js |
| tellBars | 34437 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34447 | 7 | — | 0580-boot.js |
| addKeyHint | 34455 | 4 | — | 0580-boot.js |
| syncKeyHints | 34459 | 6 | — | 0580-boot.js |
| fitKeyHints | 34467 | 13 | — | 0580-boot.js |
| applyTheme | 34481 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34512 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34536 | 20 | — | 0580-boot.js |
| chooseLanguage | 34559 | 5 | — | 0580-boot.js |
| langAutoLabel | 34565 | 5 | — | 0580-boot.js |
| langAutoNote | 34570 | 1 | — | 0580-boot.js |
| setLanguage | 34571 | 25 | — | 0580-boot.js |
| boot | 34620 | 28 | — | 0580-boot.js |
| startupMark | 34653 | 8 | — | 0580-boot.js |
| startEngine | 34661 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
