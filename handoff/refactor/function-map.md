# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,838、ページの関数の一番上の関数 1,526、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21674 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29166 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28292 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23047 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21418 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4833 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26151 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24464 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15274 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32537 | 202 | settings | 0520-settings.js |
| liquidPaint | 20504 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23684 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8262 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30831 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19498 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12517 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17837 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15497 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18594 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20296 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29866 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27897 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24766 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30589 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16060 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15021 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14777 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13153 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19970 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4271 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10521 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1314 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2304 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26381 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1213 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9993 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1321 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1810 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2045 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24938 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7430 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2269 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25044 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28170 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1318 | 45 | 2 | keepLine, releaseKept |
| histSel | 1294 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1323 | 7 | 2 | liveCell, liveCellOff |
| page | 1605 | 7 | 2 | setPage, settingsChanged |
| sugData | 11406 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34466 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1294 | 4 | 2 | closeNews, showNews |
| fromBand | 1324 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4810 | 3 | 2 | commit, commitWork |
| skinTip | 34531 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1294 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1323 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1394 | 2 | 2 | autoFold, foldKeys |
| stopping | 4810 | 2 | 2 | commit, commitWork |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1294 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1322 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4810 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10852 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11406 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11406 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33319 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 673 | 45 | 1 | applyNumFmt |
| commaMode | 673 | 36 | 1 | applyNumFmt |
| engineReady | 2867 | 11 | 1 | startEngine |
| ansNos | 1229 | 8 | 1 | setAnsNos |
| PRO | 824 | 6 | 1 | proChanged |
| keysFolded | 1854 | 6 | 1 | foldKeys |
| dualKeys | 1810 | 5 | 1 | applyDualKeys |
| histTouching | 1337 | 4 | 1 | histTouchEnd |
| rpnKeys | 1763 | 4 | 1 | buildKeypad |
| digitsSeen | 25601 | 4 | 1 | digitsMark |
| histReveal | 1327 | 3 | 1 | revealHistLine |
| pinch | 1454 | 3 | 1 | bindPinch |
| olderJob | 7430 | 3 | 1 | renderHistory |
| engineName | 32838 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1296 | 2 | 1 | memOp |
| liveRes | 1322 | 2 | 1 | showPreview |
| progEl | 1982 | 2 | 1 | progBand |
| previewTimer | 2867 | 2 | 1 | exprChanged |
| busyTimer | 4810 | 2 | 1 | commitWork |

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
| fitKeyTabs | 2804 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2836 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2852 | 5 | — | 0090-elements-2.js |
| normalizeField | 2857 | 7 | — | 0090-elements-2.js |
| noteField | 2874 | 9 | — | 0090-elements-2.js |
| stepField | 2883 | 13 | — | 0090-elements-2.js |
| syncTyping | 2898 | 1 | — | 0090-elements-2.js |
| exprChanged | 2899 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2920 | 1 | — | 0090-elements-2.js |
| updateMathView | 2924 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2954 | 8 | — | 0090-elements-2.js |
| mathMarks | 2965 | 9 | — | 0090-elements-2.js |
| naturalSource | 2977 | 8 | — | 0090-elements-2.js |
| revealAt | 2985 | 10 | — | 0090-elements-2.js |
| revealIn | 2996 | 5 | — | 0090-elements-2.js |
| inputNotes | 3030 | 72 | — | 0090-elements-2.js |
| withNotes | 3103 | 10 | — | 0090-elements-2.js |
| previewFor | 3115 | 26 | — | 0090-elements-2.js |
| runPreview | 3141 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3179 | 16 | — | 0090-elements-2.js |
| shownText | 3196 | 6 | — | 0090-elements-2.js |
| displayResult | 3202 | 6 | — | 0090-elements-2.js |
| copyResultText | 3210 | 5 | — | 0090-elements-2.js |
| latexOf | 3218 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3252 | 20 | — | 0090-elements-2.js |
| ungroupText | 3274 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3280 | 4 | — | 0090-elements-2.js |
| resultText | 3284 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3295 | 40 | — | 0090-elements-2.js |
| supText | 3348 | 1 | — | 0090-elements-2.js |
| topApprox | 3350 | 13 | — | 0090-elements-2.js |
| resultLines | 3364 | 7 | — | 0090-elements-2.js |
| hasUnits | 3372 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3377 | 7 | — | 0090-elements-2.js |
| numberNodes | 3387 | 41 | — | 0090-elements-2.js |
| plainInto | 3429 | 13 | — | 0090-elements-2.js |
| groupText | 3448 | 14 | — | 0090-elements-2.js |
| mathWords | 3466 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3530 | 8 | — | 0090-elements-2.js |
| mjLoad | 3544 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3564 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3601 | 7 | — | 0090-elements-2.js |
| showResult | 3608 | 20 | — | 0090-elements-2.js |
| fitLines | 3630 | 27 | — | 0090-elements-2.js |
| mathResult | 3663 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3803 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3804 | 6 | — | 0090-elements-2.js |
| endsOpen | 3811 | 1 | — | 0090-elements-2.js |
| localMessage | 3812 | 13 | — | 0090-elements-2.js |
| sayable | 3833 | 1 | — | 0090-elements-2.js |
| POLE | 3834 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3835 | 1 | — | 0090-elements-2.js |
| typedCall | 3837 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3848 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3861 | 1 | — | 0100-giac-1.js |
| casKind | 3862 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3881 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3893 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3903 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3913 | 10 | — | 0100-giac-1.js |
| casHint | 3925 | 13 | — | 0100-giac-1.js |
| casLoad | 3941 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3945 | 9 | — | 0100-giac-1.js |
| casFailText | 3956 | 1 | — | 0100-giac-1.js |
| casPlain | 3963 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3964 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3969 | 6 | — | 0100-giac-1.js |
| casSame | 3976 | 5 | — | 0100-giac-1.js |
| casNum | 3997 | 6 | — | 0100-giac-1.js |
| casClose | 4005 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4010 | 1 | — | 0100-giac-1.js |
| listOf | 4011 | 1 | — | 0100-giac-1.js |
| casCheck | 4012 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4120 | 5 | — | 0100-giac-1.js |
| casDefinite | 4130 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4182 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4214 | 23 | — | 0100-giac-1.js |
| topSplit | 4238 | 9 | — | 0100-giac-1.js |
| casAngled | 4253 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4259 | 12 | — | 0100-giac-1.js |
| casTry | 4271 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4406 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4425 | 65 | — | 0100-giac-1.js |
| topArgs | 4491 | 10 | — | 0100-giac-1.js |
| engineForm | 4505 | 77 | — | 0100-giac-1.js |
| exactAgain | 4593 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4604 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4641 | 15 | — | 0100-giac-1.js |
| quantityName | 4656 | 1 | — | 0100-giac-1.js |
| dimText | 4658 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4670 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4675 | 25 | — | 0100-giac-1.js |
| showPreview | 4708 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4720 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4721 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4722 | 35 | — | 0100-giac-1.js |
| inchHint | 4760 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4771 | 1 | — | 0100-giac-1.js |
| symbolNote | 4772 | 18 | — | 0100-giac-1.js |
| inchNote | 4790 | 11 | — | 0100-giac-1.js |
| cutMessage | 4802 | 6 | — | 0100-giac-1.js |
| commit | 4821 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4833 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5081 | 1 | — | 0100-giac-1.js |
| keptStale | 5082 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5084 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5088 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5095 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5139 | 19 | — | 0100-giac-1.js |
| releaseKept | 5160 | 31 | kept | 0100-giac-1.js |
| keptCut | 5196 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5244 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5268 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5278 | 16 | — | 0100-giac-1.js |
| definitionMade | 5294 | 27 | — | 0100-giac-1.js |
| setInput | 5322 | 8 | — | 0100-giac-1.js |
| ansResolved | 5336 | 13 | — | 0110-giac-2.js |
| ansAgain | 5354 | 22 | ansLater | 0110-giac-2.js |
| announce | 5399 | 7 | — | 0110-giac-2.js |
| formBoxes | 5432 | 1 | — | 0110-giac-2.js |
| cfRow | 5434 | 1 | — | 0110-giac-2.js |
| cfCol | 5435 | 1 | — | 0110-giac-2.js |
| cfOp | 5436 | 1 | — | 0110-giac-2.js |
| cfBig | 5437 | 1 | — | 0110-giac-2.js |
| cfT | 5438 | 1 | — | 0110-giac-2.js |
| cfLbl | 5439 | 1 | — | 0110-giac-2.js |
| textWidth | 5539 | 1 | — | 0110-giac-2.js |
| cfTeX | 5541 | 1 | — | 0110-giac-2.js |
| renderTeX | 5542 | 4 | — | 0110-giac-2.js |
| scanBox | 5550 | 11 | — | 0110-giac-2.js |
| boxText | 5562 | 5 | — | 0110-giac-2.js |
| isName | 5567 | 1 | — | 0110-giac-2.js |
| asUnknown | 5570 | 5 | — | 0110-giac-2.js |
| formUnknown | 5578 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5580 | 9 | — | 0110-giac-2.js |
| formVar | 5590 | 5 | — | 0110-giac-2.js |
| formValue | 5595 | 10 | — | 0110-giac-2.js |
| eqNames | 5606 | 4 | — | 0110-giac-2.js |
| countEq | 5610 | 1 | — | 0110-giac-2.js |
| formProblems | 5612 | 36 | — | 0110-giac-2.js |
| formMissing | 5649 | 9 | — | 0110-giac-2.js |
| openForm | 5659 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5780 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5842 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5866 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5916 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5920 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5955 | 7 | — | 0110-giac-2.js |
| showCellPos | 5962 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5967 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5995 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6005 | 1 | — | 0110-giac-2.js |
| buildEquations | 6006 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6040 | 2 | — | 0110-giac-2.js |
| removeEquation | 6042 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6053 | 6 | — | 0110-giac-2.js |
| eqSide | 6060 | 5 | — | 0110-giac-2.js |
| solveExpr | 6065 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6079 | 4 | — | 0110-giac-2.js |
| closeForm | 6083 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6095 | 4 | — | 0110-giac-2.js |
| focusBox | 6102 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6111 | 11 | — | 0110-giac-2.js |
| formEnter | 6125 | 17 | — | 0110-giac-2.js |
| formChanged | 6142 | 63 | — | 0110-giac-2.js |
| revealResult | 6209 | 14 | — | 0110-giac-2.js |
| formInsert | 6224 | 17 | — | 0110-giac-2.js |
| formCalculate | 6241 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6266 | 8 | — | 0110-giac-2.js |
| formRestore | 6274 | 8 | — | 0110-giac-2.js |
| formRemember | 6283 | 19 | — | 0110-giac-2.js |
| keepDraft | 6305 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6310 | 5 | — | 0110-giac-2.js |
| formStep | 6316 | 14 | — | 0110-giac-2.js |
| formClear | 6330 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6341 | 23 | — | 0110-giac-2.js |
| matrixCells | 6365 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6375 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6388 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6405 | 6 | — | 0110-giac-2.js |
| pasteValue | 6413 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6421 | 10 | — | 0110-giac-2.js |
| pastedValues | 6432 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6443 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6498 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6506 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6532 | 27 | — | 0110-giac-2.js |
| parseBlock | 6559 | 17 | — | 0110-giac-2.js |
| formPaste | 6576 | 42 | — | 0110-giac-2.js |
| splitTop | 6620 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6631 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6674 | 8 | — | 0110-giac-2.js |
| hasX | 6688 | 1 | — | 0110-giac-2.js |
| hasVar | 6689 | 1 | — | 0110-giac-2.js |
| r6 | 6690 | 1 | — | 0110-giac-2.js |
| eqVars | 6691 | 4 | — | 0110-giac-2.js |
| formGraphable | 6695 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6715 | 11 | — | 0110-giac-2.js |
| around | 6726 | 1 | — | 0110-giac-2.js |
| pairText | 6727 | 1 | — | 0110-giac-2.js |
| formGraph | 6728 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6812 | 11 | — | 0120-giac-3.js |
| plotSystem | 6824 | 15 | — | 0120-giac-3.js |
| matrixRows | 6850 | 15 | — | 0120-giac-3.js |
| graphRoute | 6865 | 32 | — | 0120-giac-3.js |
| graphOf | 6897 | 23 | — | 0120-giac-3.js |
| graphLabel | 6921 | 2 | — | 0120-giac-3.js |
| plottable | 6928 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6937 | 1 | — | 0120-giac-3.js |
| beforeClose | 6939 | 4 | — | 0120-giac-3.js |
| selectBox | 6945 | 17 | — | 0120-giac-3.js |
| firstPart | 6964 | 5 | — | 0120-giac-3.js |
| lineRefs | 6976 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6977 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6999 | 16 | — | 0120-giac-3.js |
| insertText | 7018 | 7 | — | 0120-giac-3.js |
| wrapValue | 7025 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7039 | 7 | — | 0120-giac-3.js |
| roundHowText | 7047 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7053 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7078 | 4 | — | 0120-giac-3.js |
| halfUlp | 7083 | 5 | — | 0120-giac-3.js |
| applyUnc | 7090 | 9 | — | 0120-giac-3.js |
| settlePM | 7103 | 1 | — | 0120-giac-3.js |
| settleUnc | 7108 | 14 | — | 0120-giac-3.js |
| pmRight | 7140 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7141 | 1 | — | 0120-giac-3.js |
| lossKind | 7142 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7157 | 1 | — | 0120-giac-3.js |
| lossFound | 7160 | 17 | — | 0120-giac-3.js |
| settleLoss | 7179 | 31 | — | 0120-giac-3.js |
| lossPreview | 7212 | 6 | — | 0120-giac-3.js |
| decParts | 7219 | 6 | — | 0120-giac-3.js |
| sigDigits | 7226 | 1 | — | 0120-giac-3.js |
| roundSig | 7228 | 12 | — | 0120-giac-3.js |
| decAgree | 7241 | 7 | — | 0120-giac-3.js |
| curPrecision | 7249 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7253 | 1 | — | 0120-giac-3.js |
| ansBack | 7269 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7283 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7285 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7289 | 5 | — | 0120-giac-3.js |
| refApprox | 7295 | 10 | — | 0120-giac-3.js |
| refineRefs | 7309 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7340 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7352 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7358 | 4 | — | 0120-giac-3.js |
| insertResult | 7363 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7397 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7406 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7408 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7414 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7415 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7423 | 1 | — | 0120-giac-3.js |
| renderHistory | 7431 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7470 | 4 | — | 0120-giac-3.js |
| drawOlder | 7474 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7489 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7493 | 12 | — | 0120-giac-3.js |
| historyItem | 7506 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7560 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7586 | 16 | — | 0120-giac-3.js |
| oneItems | 7607 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7608 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7609 | 11 | — | 0120-giac-3.js |
| oneLines | 7620 | 14 | — | 0120-giac-3.js |
| edgeFade | 7636 | 6 | — | 0120-giac-3.js |
| fadeSel | 7646 | 1 | — | 0120-giac-3.js |
| fadesIn | 7647 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7660 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7669 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7695 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7746 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7747 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7755 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7787 | 89 | — | 0120-giac-3.js |
| functionOfX | 7879 | 8 | — | 0120-giac-3.js |
| outerParens | 7888 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7907 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7966 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7976 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7986 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7999 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8003 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8015 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8026 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8029 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8049 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8055 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8056 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8063 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8090 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8110 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8220 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8262 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8451 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8516 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8548 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8568 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9680 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9692 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9715 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9718 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9722 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9739 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9740 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9752 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9763 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9825 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9864 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9977 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10019 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10026 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10027 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10040 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10041 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10042 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10048 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10074 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10082 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10148 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10190 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10199 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10208 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10217 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10227 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10241 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10257 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10262 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10274 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10275 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10276 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10277 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10281 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10284 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10292 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10293 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10305 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10306 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10308 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10336 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10351 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10352 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10362 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10375 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10409 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10421 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10513 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10522 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10539 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10548 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10569 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10575 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10596 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10602 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10612 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10627 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10659 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10664 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10701 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10714 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10758 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10825 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10833 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10853 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10858 | 14 | — | 0160-examples.js |
| runStarter | 10872 | 6 | nextOpts | 0160-examples.js |
| useExample | 11020 | 5 | — | 0160-examples.js |
| openExamples | 11025 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11059 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11094 | 7 | — | 0170-catalogs.js |
| catName | 11138 | 1 | — | 0170-catalogs.js |
| openCatalog | 11273 | 73 | — | 0170-catalogs.js |
| catalogRow | 11346 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11379 | 11 | — | 0170-catalogs.js |
| useItem | 11390 | 5 | — | 0170-catalogs.js |
| unitText | 11432 | 5 | — | 0170-catalogs.js |
| loadSugData | 11437 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11444 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11472 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11483 | 15 | — | 0170-catalogs.js |
| unitsIn | 11500 | 14 | — | 0170-catalogs.js |
| unitNote | 11514 | 1 | — | 0170-catalogs.js |
| conversionChips | 11516 | 13 | — | 0170-catalogs.js |
| nameChips | 11531 | 40 | — | 0170-catalogs.js |
| unitCategory | 11572 | 4 | — | 0170-catalogs.js |
| showSuggest | 11576 | 11 | — | 0170-catalogs.js |
| applySuggest | 11588 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11609 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11649 | 62 | — | 0170-catalogs.js |
| argContext | 11716 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11734 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11769 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11797 | 1 | — | 0180-plot.js |
| topParts | 11799 | 12 | — | 0180-plot.js |
| topEquals | 11812 | 9 | — | 0180-plot.js |
| lineItems | 11824 | 28 | — | 0180-plot.js |
| equal2dKey | 11856 | 1 | — | 0180-plot.js |
| equal2dFor | 11857 | 9 | — | 0180-plot.js |
| plotItems | 11866 | 7 | — | 0180-plot.js |
| boxKind | 11874 | 1 | — | 0180-plot.js |
| tRange | 11876 | 1 | — | 0180-plot.js |
| sampleCurve | 11878 | 27 | — | 0180-plot.js |
| marchCells | 11907 | 48 | — | 0180-plot.js |
| gridAxis | 11955 | 1 | — | 0180-plot.js |
| computeImplicit | 11957 | 45 | — | 0180-plot.js |
| implicitWindow | 12003 | 8 | — | 0180-plot.js |
| shownExpr | 12014 | 1 | — | 0180-plot.js |
| setItems | 12015 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12052 | 1 | — | 0190-sliders.js |
| sliderLetters | 12054 | 13 | — | 0190-sliders.js |
| withSliders | 12068 | 4 | — | 0190-sliders.js |
| sliderOf | 12075 | 9 | — | 0190-sliders.js |
| sliderSet | 12084 | 5 | — | 0190-sliders.js |
| sliderNum | 12090 | 5 | — | 0190-sliders.js |
| sliderValues | 12095 | 5 | — | 0190-sliders.js |
| sliderShown | 12100 | 1 | — | 0190-sliders.js |
| sliderBox | 12103 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12229 | 22 | — | 0190-sliders.js |
| sliderGif | 12253 | 39 | — | 0190-sliders.js |
| frameWithBand | 12293 | 12 | — | 0190-sliders.js |
| closedCurve | 12307 | 6 | — | 0190-sliders.js |
| selfCrossings | 12319 | 35 | — | 0190-sliders.js |
| crossesItself | 12354 | 38 | — | 0190-sliders.js |
| overlapShare | 12395 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12431 | 1 | — | 0190-sliders.js |
| curveValue | 12432 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12446 | 23 | — | 0190-sliders.js |
| computeCurves | 12469 | 9 | — | 0190-sliders.js |
| curvesBox | 12479 | 8 | — | 0190-sliders.js |
| drawCurves | 12487 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12507 | 10 | — | 0190-sliders.js |
| openPlot | 12517 | 174 | — | 0190-sliders.js |
| openPlotWith | 12699 | 30 | — | 0190-sliders.js |
| askEngine | 12735 | 4 | — | 0190-sliders.js |
| numValue | 12743 | 4 | — | 0190-sliders.js |
| exactText | 12748 | 4 | — | 0190-sliders.js |
| applyPending | 12753 | 35 | — | 0190-sliders.js |
| compute | 12788 | 84 | — | 0190-sliders.js |
| autoView | 12872 | 50 | — | 0190-sliders.js |
| ctlRoom | 12923 | 4 | — | 0190-sliders.js |
| withoutRoom | 12928 | 5 | — | 0190-sliders.js |
| gifRoom | 12934 | 5 | — | 0190-sliders.js |
| niceStep | 12939 | 6 | — | 0190-sliders.js |
| engineNum | 12946 | 3 | — | 0190-sliders.js |
| fmt | 12950 | 7 | — | 0190-sliders.js |
| gridValues | 12959 | 8 | — | 0190-sliders.js |
| viewOk | 12968 | 4 | — | 0190-sliders.js |
| draw | 12972 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13083 | 27 | — | 0190-sliders.js |
| shortValue | 13112 | 10 | — | 0190-sliders.js |
| zoom | 13122 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13153 | 134 | — | 0190-sliders.js |
| showPoint | 13287 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13313 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13359 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13360 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13365 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13381 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13385 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13386 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13401 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13427 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13434 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13449 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13497 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13506 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13517 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13528 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13539 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13563 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13576 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13597 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13604 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13611 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13630 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13648 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13650 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13663 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13690 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13692 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13697 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13710 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13718 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13720 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13739 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13762 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13768 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13775 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13794 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13820 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13832 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13845 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13852 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13853 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13855 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13856 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13862 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13879 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13906 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13973 | 56 | — | 0230-area.js |
| syncAreaBox | 14030 | 8 | — | 0230-area.js |
| setAreaOpen | 14040 | 11 | — | 0230-area.js |
| revToggled | 14053 | 11 | — | 0230-area.js |
| revFailed | 14072 | 6 | — | 0230-area.js |
| revLit | 14078 | 1 | — | 0230-area.js |
| revTo3d | 14079 | 25 | — | 0230-area.js |
| revHint | 14106 | 5 | — | 0230-area.js |
| revReady | 14113 | 7 | — | 0230-area.js |
| buildShapes | 14124 | 27 | — | 0230-area.js |
| buildShapes2d | 14151 | 1 | — | 0230-area.js |
| drawShape2d | 14154 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14165 | 19 | — | 0230-area.js |
| areaG | 14184 | 1 | — | 0230-area.js |
| areaTyped | 14188 | 1 | — | 0230-area.js |
| areaPairChanged | 14189 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14256 | 16 | — | 0230-area.js |
| findCrossings | 14274 | 32 | — | 0230-area.js |
| niceNumber | 14308 | 14 | — | 0230-area.js |
| short | 14322 | 1 | — | 0230-area.js |
| numberPart | 14324 | 4 | — | 0230-area.js |
| splitRoots | 14329 | 8 | — | 0230-area.js |
| computeArea | 14340 | 9 | — | 0230-area.js |
| areaKey | 14350 | 4 | — | 0230-area.js |
| showAreaMode | 14354 | 7 | — | 0230-area.js |
| setAreaMode | 14361 | 11 | — | 0230-area.js |
| revealArea | 14373 | 9 | — | 0230-area.js |
| computeAreaOnly | 14383 | 72 | — | 0230-area.js |
| numberPartVec | 14455 | 1 | — | 0230-area.js |
| seriesY | 14458 | 11 | — | 0230-area.js |
| drawArea | 14469 | 88 | — | 0230-area.js |
| fmtK | 14558 | 5 | — | 0230-area.js |
| revState | 14564 | 4 | — | 0230-area.js |
| revUndoable | 14568 | 12 | — | 0230-area.js |
| revRestore | 14580 | 7 | — | 0230-area.js |
| revOpen | 14588 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14607 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14608 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14610 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14613 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14622 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14625 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14637 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14671 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14678 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14686 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14706 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14716 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14720 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14775 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14777 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14915 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14942 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15021 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15163 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15195 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15208 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15224 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15225 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15227 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15239 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15252 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15259 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15263 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15274 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15480 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15497 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15663 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15681 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15684 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15708 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15728 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15735 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15760 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15773 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15839 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15952 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15987 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16000 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16029 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16051 | 1 | — | 0260-volume.js |
| shapeTo3d | 16053 | 7 | — | 0260-volume.js |
| buildVolume3d | 16060 | 141 | — | 0260-volume.js |
| volumeAuto | 16203 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16215 | 5 | — | 0260-volume.js |
| drawSphere | 16222 | 25 | — | 0260-volume.js |
| clearVolume | 16248 | 8 | — | 0260-volume.js |
| setVolumeShade | 16258 | 14 | — | 0260-volume.js |
| solidNow | 16280 | 7 | — | 0260-volume.js |
| showSolidValues | 16287 | 17 | — | 0260-volume.js |
| solidRefresh | 16305 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16310 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16317 | 30 | — | 0260-volume.js |
| volumeSetup | 16348 | 10 | — | 0260-volume.js |
| realRegion | 16368 | 9 | — | 0260-volume.js |
| findRealRegion | 16377 | 58 | — | 0260-volume.js |
| signChanges | 16436 | 9 | — | 0260-volume.js |
| polar | 16445 | 1 | — | 0260-volume.js |
| regionExpr | 16448 | 6 | — | 0260-volume.js |
| regionNumeric | 16456 | 10 | — | 0260-volume.js |
| regionDigits | 16467 | 1 | — | 0260-volume.js |
| regionExact | 16473 | 1 | — | 0260-volume.js |
| regionIntegral | 16476 | 9 | — | 0260-volume.js |
| aboutValue | 16486 | 1 | — | 0260-volume.js |
| computeVolume | 16489 | 32 | — | 0260-volume.js |
| encOffer | 16524 | 9 | — | 0260-volume.js |
| computeSurface | 16535 | 64 | — | 0260-volume.js |
| encD | 16622 | 1 | — | 0260-volume.js |
| encGrid | 16624 | 5 | — | 0260-volume.js |
| encParts | 16630 | 22 | — | 0260-volume.js |
| encEdge | 16654 | 14 | — | 0260-volume.js |
| nearSimples | 16669 | 12 | — | 0260-volume.js |
| nearSimple | 16681 | 1 | — | 0260-volume.js |
| shiftSq | 16683 | 1 | — | 0260-volume.js |
| encValues | 16685 | 1 | — | 0260-volume.js |
| encRound | 16687 | 39 | — | 0260-volume.js |
| encRect | 16728 | 33 | — | 0260-volume.js |
| encSum | 16763 | 28 | — | 0260-volume.js |
| encNumeric | 16793 | 6 | — | 0260-volume.js |
| encText | 16800 | 12 | — | 0260-volume.js |
| encExpr | 16814 | 13 | — | 0260-volume.js |
| encIntegral | 16829 | 20 | — | 0260-volume.js |
| encRegion | 16852 | 34 | — | 0260-volume.js |
| computeEnclosed | 16887 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16976 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16977 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16991 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17008 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17010 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17109 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17181 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17198 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17198 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17200 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17207 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17222 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17230 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17236 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17270 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17280 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17291 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17375 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17381 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17399 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17472 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17474 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17483 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17508 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17539 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17605 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17625 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17638 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17649 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17650 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17656 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17706 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17707 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17713 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17737 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17746 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17777 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17784 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17787 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17794 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17812 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17816 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17831 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17836 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17837 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18012 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18025 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18075 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18083 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18099 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18133 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18151 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18152 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18159 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18165 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18177 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18182 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18197 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18216 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18237 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18287 | 10 | — | 0290-3d-plot-1.js |
| labText | 18298 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18301 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18302 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18313 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18328 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18333 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18352 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18367 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18396 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18398 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18400 | 1 | — | 0290-3d-plot-1.js |
| digits | 18402 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18412 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18416 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18423 | 29 | — | 0290-3d-plot-1.js |
| digText | 18453 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18462 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18464 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18466 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18470 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18482 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18562 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18571 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18587 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18594 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18758 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18785 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18814 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18835 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18847 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18860 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18873 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18933 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18936 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18965 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19043 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19074 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19116 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19162 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19169 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19175 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19184 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19189 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19195 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19196 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19197 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19201 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19202 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19203 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19211 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19263 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19287 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19344 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19374 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19405 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19429 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19436 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19491 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19498 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19709 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19728 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19771 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19774 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19775 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19777 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19781 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19787 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19902 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19950 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19970 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20105 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20118 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20175 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20296 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20461 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20504 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20704 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20725 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20727 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20738 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20757 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20788 | 1 | — | 0310-3d-plot-3.js |
| pp | 20790 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20793 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20800 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20810 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20817 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20855 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20895 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20903 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20910 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20940 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20942 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20949 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20966 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20980 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21055 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21170 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21240 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21269 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21322 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21347 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21406 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21418 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21670 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21674 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22457 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22470 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22491 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22522 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22742 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22743 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22745 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22754 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22755 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22757 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22760 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22761 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22767 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22778 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22779 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22792 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22825 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22837 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22857 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22880 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22904 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22925 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22940 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22960 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22985 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22995 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23018 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23047 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23569 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23575 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23577 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23596 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23654 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23658 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23664 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23672 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23684 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23884 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23887 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23890 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23891 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23892 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23918 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23925 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23937 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23946 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23966 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23989 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23995 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23999 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24018 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24056 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24100 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24134 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24136 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24137 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24143 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24145 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24157 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24170 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24182 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24193 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24212 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24225 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24247 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24254 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24266 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24271 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24316 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24344 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24359 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24396 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24464 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24673 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24698 | 14 | — | 0380-user-definitions.js |
| noteNames | 24713 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24729 | 23 | — | 0380-user-definitions.js |
| renameDef | 24756 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24765 | 1 | — | 0380-user-definitions.js |
| openDefs | 24766 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 24913 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24921 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24939 | 9 | — | 0390-exchange-rates.js |
| openRates | 24948 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24982 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24989 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25000 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25010 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25045 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25060 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25071 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25082 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 25092 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25128 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25141 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25148 | 12 | — | 0400-history-search-selection.js |
| selMore | 25160 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25190 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25195 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25206 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25210 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25223 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25228 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25253 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25278 | 12 | — | 0410-memory-keys.js |
| showMemory | 25290 | 4 | — | 0410-memory-keys.js |
| memOp | 25294 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25346 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25363 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25373 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25379 | 5 | — | 0420-what-is-new.js |
| closeNews | 25386 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25387 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25432 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25455 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25456 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25459 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25470 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25472 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25501 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25511 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25516 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25525 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25575 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25577 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25593 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25602 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25610 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25627 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25649 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25667 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25674 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25690 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25693 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25699 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25708 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25718 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25729 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25752 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25773 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25774 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25788 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25794 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25800 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25815 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 25919 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 25926 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25954 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25960 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25969 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 25976 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25985 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25990 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25995 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25996 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25997 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26006 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26011 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26022 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26029 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26053 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26056 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26073 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26104 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26111 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26114 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26117 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26121 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26132 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26151 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26366 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26384 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26386 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26394 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26397 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26406 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26413 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26420 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26448 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26449 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26453 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26465 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26479 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26541 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26574 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26663 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26676 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26709 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26772 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26774 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26810 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26817 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26819 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26820 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26822 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26822 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26823 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 26825 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26827 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26828 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26831 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26835 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26835 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26837 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26838 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26839 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26841 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26843 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26856 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26862 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26865 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26866 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26870 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 26931 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26941 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26951 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27054 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27129 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27179 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27252 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27292 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27297 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27303 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27361 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27368 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27370 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27390 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27391 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27392 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27394 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27397 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27398 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27444 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27459 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27463 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27469 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27475 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27521 | 1 | — | 0450-conversion.js |
| fuelFrom | 27522 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27525 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27544 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27546 | 5 | — | 0460-statistics-1.js |
| statNum | 27552 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27567 | 5 | — | 0460-statistics-1.js |
| statVal | 27576 | 4 | — | 0460-statistics-1.js |
| statPlain | 27587 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27608 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27620 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27631 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27644 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27651 | 4 | — | 0460-statistics-1.js |
| statMedian | 27661 | 1 | — | 0460-statistics-1.js |
| statSum | 27665 | 5 | — | 0460-statistics-1.js |
| statOne | 27671 | 17 | — | 0460-statistics-1.js |
| allSame | 27691 | 1 | — | 0460-statistics-1.js |
| statLine | 27694 | 17 | — | 0460-statistics-1.js |
| statR2 | 27713 | 10 | — | 0460-statistics-1.js |
| statModels | 27724 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27843 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27853 | 14 | — | 0460-statistics-1.js |
| slipKey | 27895 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27897 | 155 | — | 0460-statistics-1.js |
| importDecode | 28067 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28084 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28105 | 7 | — | 0460-statistics-1.js |
| importParse | 28113 | 33 | — | 0460-statistics-1.js |
| importFailText | 28146 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28157 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28172 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28247 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28272 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28278 | 2 | — | 0460-statistics-1.js |
| noteWord | 28281 | 1 | — | 0460-statistics-1.js |
| noteUses | 28283 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28292 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28943 | 9 | — | 0460-statistics-1.js |
| DISTS | 28953 | 7 | — | 0460-statistics-1.js |
| distCheck | 28962 | 7 | — | 0460-statistics-1.js |
| distPdf | 28970 | 14 | — | 0460-statistics-1.js |
| distMoments | 28985 | 7 | — | 0470-statistics-2.js |
| distRange | 28992 | 8 | — | 0470-statistics-2.js |
| distExpr | 29006 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29023 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29066 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29094 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29110 | 8 | — | 0470-statistics-2.js |
| tickNum | 29118 | 1 | — | 0470-statistics-2.js |
| binStep | 29122 | 10 | — | 0470-statistics-2.js |
| statPoly | 29133 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29154 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29156 | 1 | — | 0470-statistics-2.js |
| statsWith | 29160 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29166 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29866 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30229 | 1 | — | 0480-tools-1.js |
| toolMatches | 30230 | 6 | — | 0480-tools-1.js |
| toolTexts | 30241 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30254 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30263 | 4 | — | 0480-tools-1.js |
| toolMoment | 30272 | 1 | — | 0480-tools-1.js |
| toolCopy | 30273 | 1 | — | 0480-tools-1.js |
| toolKeep | 30274 | 1 | — | 0480-tools-1.js |
| toolMemo | 30276 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30277 | 1 | — | 0480-tools-1.js |
| itApi | 30278 | 8 | — | 0480-tools-1.js |
| loadCAD | 30287 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30293 | 4 | — | 0480-tools-1.js |
| cadApi | 30297 | 12 | — | 0480-tools-1.js |
| openCAD | 30309 | 4 | — | 0480-tools-1.js |
| pickCad | 30315 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30340 | 8 | — | 0480-tools-1.js |
| cadArrived | 30348 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30375 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30378 | 4 | — | 0480-tools-1.js |
| arApi | 30384 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30391 | 3 | — | 0480-tools-1.js |
| loadTech | 30397 | 4 | — | 0480-tools-1.js |
| jsonOf | 30401 | 1 | — | 0480-tools-1.js |
| techApi | 30402 | 23 | — | 0480-tools-1.js |
| openTech | 30425 | 3 | — | 0480-tools-1.js |
| addToolLine | 30430 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30441 | 1 | — | 0480-tools-1.js |
| itKindOf | 30446 | 15 | — | 0480-tools-1.js |
| itWork | 30461 | 4 | — | 0480-tools-1.js |
| itPreview | 30466 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30474 | 6 | — | 0480-tools-1.js |
| updateItBand | 30483 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30499 | 3 | — | 0480-tools-1.js |
| useTool | 30502 | 11 | — | 0480-tools-1.js |
| toolRow | 30513 | 5 | — | 0480-tools-1.js |
| openTools | 30518 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30561 | 2 | — | 0480-tools-1.js |
| PV | 30564 | 23 | — | 0480-tools-1.js |
| PHYS | 30589 | 144 | — | 0480-tools-1.js |
| sigDigits | 30734 | 8 | — | 0480-tools-1.js |
| sigRound | 30744 | 13 | — | 0480-tools-1.js |
| unitShow | 30758 | 1 | — | 0480-tools-1.js |
| supNum | 30759 | 1 | — | 0480-tools-1.js |
| unitDim | 30762 | 8 | — | 0480-tools-1.js |
| physValue | 30772 | 11 | — | 0480-tools-1.js |
| physParse | 30784 | 6 | — | 0480-tools-1.js |
| physSolve | 30791 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30831 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31028 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31029 | 1 | — | 0480-tools-1.js |
| prRng | 31032 | 5 | — | 0480-tools-1.js |
| prGcd | 31037 | 1 | — | 0480-tools-1.js |
| prQ | 31038 | 1 | — | 0480-tools-1.js |
| prQtext | 31039 | 1 | — | 0480-tools-1.js |
| prPoly | 31042 | 9 | — | 0480-tools-1.js |
| prMake | 31052 | 75 | — | 0480-tools-1.js |
| prSteps | 31128 | 1 | — | 0480-tools-1.js |
| prAsk | 31129 | 6 | — | 0480-tools-1.js |
| prAnswer | 31136 | 8 | — | 0480-tools-1.js |
| prParts | 31145 | 7 | — | 0480-tools-1.js |
| prJudge | 31153 | 23 | — | 0480-tools-1.js |
| prHint | 31177 | 11 | — | 0480-tools-1.js |
| prRedo | 31188 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31189 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31190 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31194 | 2 | — | 0480-tools-1.js |
| prIsIT | 31196 | 1 | — | 0480-tools-1.js |
| prSub | 31197 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31198 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31199 | 76 | — | 0480-tools-1.js |
| prAskIT | 31275 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31301 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31313 | 18 | — | 0480-tools-1.js |
| prHintIT | 31332 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31360 | 32 | — | 0480-tools-1.js |
| itGoName | 31508 | 6 | — | 0490-tools-2.js |
| itGo | 31514 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31519 | 23 | — | 0490-tools-2.js |
| openITIndex | 31542 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31556 | 13 | — | 0490-tools-2.js |
| prPrint | 31569 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31579 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31689 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31773 | 1 | — | 0490-tools-2.js |
| cardOf | 31782 | 1 | — | 0490-tools-2.js |
| levelName | 31783 | 1 | — | 0490-tools-2.js |
| openLearn | 31784 | 30 | — | 0490-tools-2.js |
| cardGraph | 31815 | 34 | — | 0490-tools-2.js |
| cardExample | 31850 | 18 | — | 0490-tools-2.js |
| cardSection | 31868 | 1 | — | 0490-tools-2.js |
| symLearned | 31885 | 1 | — | 0490-tools-2.js |
| symDictInto | 31886 | 26 | — | 0490-tools-2.js |
| symExample | 31914 | 5 | — | 0490-tools-2.js |
| symSlider | 31920 | 23 | — | 0490-tools-2.js |
| openSymCard | 31944 | 25 | — | 0490-tools-2.js |
| openSymPractice | 31971 | 33 | — | 0490-tools-2.js |
| openCard | 32005 | 34 | — | 0490-tools-2.js |
| autoArgs | 32040 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32050 | 27 | — | 0490-tools-2.js |
| keyWhere | 32081 | 8 | — | 0490-tools-2.js |
| howShown | 32089 | 1 | — | 0490-tools-2.js |
| howGo | 32090 | 1 | — | 0490-tools-2.js |
| howRow | 32091 | 9 | — | 0490-tools-2.js |
| cardForLine | 32101 | 24 | — | 0490-tools-2.js |
| cardKeys | 32126 | 1 | — | 0490-tools-2.js |
| cardHow | 32131 | 7 | — | 0490-tools-2.js |
| lsE | 32139 | 1 | — | 0490-tools-2.js |
| lsS | 32140 | 1 | — | 0490-tools-2.js |
| lessonFill | 32151 | 10 | — | 0490-tools-2.js |
| prHow | 32162 | 1 | — | 0490-tools-2.js |
| unitSheet | 32165 | 10 | — | 0490-tools-2.js |
| newestLine | 32178 | 1 | — | 0490-tools-2.js |
| openToolId | 32179 | 1 | — | 0490-tools-2.js |
| open3dTry | 32180 | 7 | — | 0490-tools-2.js |
| needLine | 32187 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32188 | 36 | — | 0490-tools-2.js |
| openAppCard | 32224 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32243 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32248 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32256 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32268 | 8 | — | 0500-lists.js |
| openLists | 32276 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32286 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32339 | 2 | — | 0510-result-actions.js |
| copyActs | 32341 | 1 | — | 0510-result-actions.js |
| valueSheet | 32342 | 6 | — | 0510-result-actions.js |
| resultSheet | 32350 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32364 | 7 | — | 0510-result-actions.js |
| keepResult | 32376 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32537 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32739 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32772 | 10 | — | 0520-settings.js |
| fitBar | 32786 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32797 | 10 | — | 0520-settings.js |
| precisionSheet | 32808 | 14 | — | 0520-settings.js |
| cycle | 32822 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32848 | 5 | — | 0530-about.js |
| shareApp | 32854 | 6 | — | 0530-about.js |
| sendFeedback | 32862 | 9 | — | 0530-about.js |
| openAbout | 32871 | 51 | — | 0530-about.js |
| loadLicenses | 32923 | 10 | — | 0530-about.js |
| openLicenses | 32933 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32966 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33003 | 5 | — | 0540-pro.js |
| openTerms | 33011 | 1 | — | 0540-pro.js |
| cautionLine | 33017 | 4 | — | 0540-pro.js |
| joinSentences | 33022 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33027 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33039 | 1 | — | 0540-pro.js |
| PRO_LINE | 33041 | 24 | — | 0540-pro.js |
| PRO_INFO | 33066 | 32 | — | 0540-pro.js |
| proFeatures | 33102 | 7 | — | 0540-pro.js |
| proIco | 33132 | 6 | — | 0540-pro.js |
| freeFeatures | 33139 | 6 | — | 0540-pro.js |
| openPro | 33145 | 7 | — | 0540-pro.js |
| proStrip | 33156 | 18 | — | 0540-pro.js |
| fillPro | 33174 | 78 | — | 0540-pro.js |
| buyPro | 33252 | 4 | — | 0540-pro.js |
| restorePro | 33256 | 5 | — | 0540-pro.js |
| proChanged | 33262 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33278 | 30 | — | 0550-export.js |
| plainNumber | 33309 | 5 | — | 0550-export.js |
| clearHistImport | 33322 | 4 | histImport | 0550-export.js |
| importHistory | 33326 | 6 | histImport | 0550-export.js |
| fitFormOk | 33346 | 1 | — | 0550-export.js |
| histArith | 33347 | 16 | — | 0550-export.js |
| histValueOk | 33363 | 1 | — | 0550-export.js |
| histDec | 33371 | 1 | — | 0550-export.js |
| histKindCell | 33377 | 1 | — | 0550-export.js |
| histSolFits | 33383 | 7 | — | 0550-export.js |
| histValueFits | 33393 | 14 | — | 0550-export.js |
| histToolFromFile | 33411 | 15 | — | 0550-export.js |
| histKeyExpr | 33427 | 1 | — | 0550-export.js |
| histFromComma | 33429 | 7 | — | 0550-export.js |
| histFromFile | 33440 | 6 | — | 0550-export.js |
| histExprFromFile | 33449 | 4 | — | 0550-export.js |
| histMinute | 33455 | 1 | — | 0550-export.js |
| histFileSame | 33468 | 21 | — | 0550-export.js |
| histAnswerKey | 33492 | 6 | — | 0550-export.js |
| histSameLine | 33498 | 7 | — | 0550-export.js |
| renumberRead | 33509 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33522 | 6 | — | 0550-export.js |
| parseHistoryFile | 33529 | 66 | — | 0550-export.js |
| histCsvKey | 33602 | 1 | — | 0550-export.js |
| readHistoryFile | 33611 | 66 | histPinned | 0550-export.js |
| historyFileText | 33681 | 1 | — | 0550-export.js |
| exportHistory | 33684 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33715 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33720 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33728 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33738 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33744 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33753 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33771 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33801 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33824 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33831 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33866 | 7 | — | 0570-back-pause.js |
| resetKeys | 33877 | 20 | — | 0570-back-pause.js |
| resetSheet | 33897 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33922 | 12 | — | 0570-back-pause.js |
| undoReady | 33936 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33940 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33942 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33945 | 7 | — | 0570-back-pause.js |
| resetAll | 33952 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33982 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33988 | 10 | — | 0570-back-pause.js |
| resetUndo | 33998 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34058 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34067 | 9 | — | 0570-back-pause.js |
| plainObj | 34076 | 1 | — | 0570-back-pause.js |
| nameOk | 34078 | 1 | — | 0570-back-pause.js |
| textOk | 34079 | 1 | — | 0570-back-pause.js |
| defVarOk | 34080 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34081 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34084 | 2 | — | 0570-back-pause.js |
| backupValue | 34087 | 50 | — | 0570-back-pause.js |
| backupCheck | 34140 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34189 | 4 | — | 0570-back-pause.js |
| utf8Size | 34214 | 10 | — | 0570-back-pause.js |
| megabytes | 34224 | 1 | — | 0570-back-pause.js |
| groupedInt | 34225 | 1 | — | 0570-back-pause.js |
| backupOver | 34227 | 35 | — | 0570-back-pause.js |
| backupData | 34263 | 23 | — | 0570-back-pause.js |
| backupExport | 34286 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34323 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34337 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34355 | 13 | — | 0570-back-pause.js |
| backupArrived | 34369 | 7 | — | 0570-back-pause.js |
| backupSheet | 34377 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34407 | 12 | — | 0570-back-pause.js |
| backupApply | 34419 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34467 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34468 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34501 | 3 | — | 0580-boot.js |
| activeSkin | 34504 | 1 | — | 0580-boot.js |
| skinFace | 34506 | 6 | — | 0580-boot.js |
| openSettingAt | 34513 | 8 | — | 0580-boot.js |
| openThemes | 34522 | 5 | — | 0580-boot.js |
| closeSkinTip | 34532 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34533 | 21 | skinTip | 0580-boot.js |
| tellBars | 34557 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34567 | 7 | — | 0580-boot.js |
| addKeyHint | 34575 | 4 | — | 0580-boot.js |
| syncKeyHints | 34579 | 6 | — | 0580-boot.js |
| fitKeyHints | 34587 | 13 | — | 0580-boot.js |
| applyTheme | 34601 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34632 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34656 | 20 | — | 0580-boot.js |
| chooseLanguage | 34679 | 5 | — | 0580-boot.js |
| langAutoLabel | 34685 | 5 | — | 0580-boot.js |
| langAutoNote | 34690 | 1 | — | 0580-boot.js |
| setLanguage | 34691 | 25 | — | 0580-boot.js |
| boot | 34740 | 28 | — | 0580-boot.js |
| startupMark | 34773 | 8 | — | 0580-boot.js |
| startEngine | 34781 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
