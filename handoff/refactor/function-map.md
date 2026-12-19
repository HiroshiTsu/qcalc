# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,411、ページの関数の一番上の関数 1,505、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21571 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28927 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28062 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22944 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21315 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4736 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25953 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24361 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15171 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32153 | 198 | settings | 0520-settings.js |
| liquidPaint | 20401 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23581 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8162 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30587 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19395 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12414 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17734 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15394 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18491 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20193 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29627 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27667 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24642 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30345 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15957 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14918 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14674 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13050 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19867 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4180 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10421 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1304 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2252 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26183 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1203 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9893 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1311 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1758 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1993 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24816 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7330 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2217 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24922 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27940 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1308 | 43 | 2 | keepLine, releaseKept |
| histSel | 1284 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1313 | 7 | 2 | liveCell, liveCellOff |
| page | 1593 | 7 | 2 | setPage, settingsChanged |
| sugData | 11306 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34039 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1284 | 4 | 2 | closeNews, showNews |
| fromBand | 1314 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 446 | 3 | 2 | ansAgain, ansBack |
| committing | 4713 | 3 | 2 | commit, commitWork |
| skinTip | 34104 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1284 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1313 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1384 | 2 | 2 | autoFold, foldKeys |
| stopping | 4713 | 2 | 2 | commit, commitWork |
| refitT | 567 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 629 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1284 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1312 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4713 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10752 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11306 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11306 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32931 | 1 | 2 | clearHistImport, importHistory |
| S | 599 | 79 | 1 | openSettings |
| NF | 669 | 45 | 1 | applyNumFmt |
| commaMode | 669 | 36 | 1 | applyNumFmt |
| engineReady | 2776 | 11 | 1 | startEngine |
| ansNos | 1219 | 8 | 1 | setAnsNos |
| PRO | 820 | 6 | 1 | proChanged |
| keysFolded | 1802 | 6 | 1 | foldKeys |
| dualKeys | 1758 | 5 | 1 | applyDualKeys |
| histTouching | 1327 | 4 | 1 | histTouchEnd |
| rpnKeys | 1711 | 4 | 1 | buildKeypad |
| digitsSeen | 25453 | 4 | 1 | digitsMark |
| histReveal | 1317 | 3 | 1 | revealHistLine |
| pinch | 1444 | 3 | 1 | bindPinch |
| olderJob | 7330 | 3 | 1 | renderHistory |
| engineName | 32450 | 3 | 1 | startEngine |
| toastTimer | 287 | 2 | 1 | toast |
| ansFromPage | 456 | 2 | 1 | setAnsFromPage |
| memory | 1286 | 2 | 1 | memOp |
| liveRes | 1312 | 2 | 1 | showPreview |
| progEl | 1930 | 2 | 1 | progBand |
| previewTimer | 2776 | 2 | 1 | exprChanged |
| busyTimer | 4713 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 272 | 1 | — | 0020-helpers.js |
| trf | 275 | 1 | — | 0020-helpers.js |
| debounce | 280 | 1 | — | 0020-helpers.js |
| vibrate | 281 | 1 | — | 0020-helpers.js |
| own | 285 | 1 | — | 0020-helpers.js |
| toast | 290 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 303 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 308 | 4 | — | 0020-helpers.js |
| copyText | 314 | 4 | — | 0020-helpers.js |
| openUrl | 318 | 4 | — | 0020-helpers.js |
| manualLang | 332 | 1 | — | 0020-helpers.js |
| manualUrl | 333 | 1 | — | 0020-helpers.js |
| manualPdf | 334 | 1 | — | 0020-helpers.js |
| loadManual | 335 | 11 | — | 0020-helpers.js |
| openManualWeb | 347 | 4 | — | 0020-helpers.js |
| openManual | 352 | 13 | — | 0020-helpers.js |
| renderManual | 365 | 32 | — | 0020-helpers.js |
| manualGo | 397 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 462 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 545 | 1 | — | 0040-settings.js |
| clampText | 546 | 1 | — | 0040-settings.js |
| textFactor | 547 | 1 | — | 0040-settings.js |
| textScale | 548 | 1 | — | 0040-settings.js |
| histScale | 549 | 1 | — | 0040-settings.js |
| wrapMode | 557 | 1 | — | 0040-settings.js |
| wrapChars | 558 | 1 | — | 0040-settings.js |
| applyWrap | 559 | 5 | — | 0040-settings.js |
| applyTextSize | 568 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 584 | 5 | refitT | 0040-settings.js |
| setTextFactor | 591 | 8 | — | 0040-settings.js |
| saveSettings | 630 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 651 | 4 | — | 0050-number-format.js |
| localeFormat | 658 | 11 | — | 0050-number-format.js |
| groupLike | 676 | 14 | — | 0050-number-format.js |
| applyNumFmt | 691 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 710 | 13 | — | 0050-number-format.js |
| isDigit | 723 | 1 | — | 0050-number-format.js |
| ungroupDots | 729 | 4 | — | 0050-number-format.js |
| toInternal | 733 | 10 | — | 0050-number-format.js |
| toDisplay | 744 | 8 | — | 0050-number-format.js |
| mathSource | 755 | 13 | — | 0050-number-format.js |
| commaMath | 769 | 17 | — | 0050-number-format.js |
| decSign | 787 | 1 | — | 0050-number-format.js |
| formatProblem | 789 | 19 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 821 | 8 | — | 0060-pro.js |
| proOffered | 829 | 1 | — | 0060-pro.js |
| hasPro | 830 | 1 | — | 0060-pro.js |
| proGate | 901 | 6 | — | 0060-pro.js |
| maxPrecision | 907 | 1 | — | 0060-pro.js |
| try3dLeft | 917 | 4 | — | 0060-pro.js |
| can3d | 921 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 923 | 1 | — | 0060-pro.js |
| may3d | 925 | 1 | — | 0060-pro.js |
| open3dOk | 927 | 6 | — | 0060-pro.js |
| startTry3d | 933 | 6 | — | 0060-pro.js |
| endTry3d | 940 | 7 | — | 0060-pro.js |
| showTry3d | 947 | 1 | — | 0060-pro.js |
| trycadLeft | 952 | 1 | — | 0060-pro.js |
| trycadMark | 956 | 1 | — | 0060-pro.js |
| trycadWasOn | 957 | 1 | — | 0060-pro.js |
| cadOk | 958 | 12 | — | 0060-pro.js |
| endTrycad | 970 | 6 | — | 0060-pro.js |
| left3d | 978 | 6 | — | 0060-pro.js |
| reviewApi | 1008 | 4 | — | 0060-pro.js |
| reviewRec | 1012 | 1 | — | 0060-pro.js |
| installTime | 1020 | 6 | — | 0060-pro.js |
| reviewWhy | 1027 | 17 | — | 0060-pro.js |
| reviewMoment | 1045 | 6 | — | 0060-pro.js |
| askReview | 1051 | 6 | — | 0060-pro.js |
| reviewNote | 1057 | 1 | — | 0060-pro.js |
| noteUse | 1063 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1068 | 8 | — | 0060-pro.js |
| reviewDone | 1077 | 7 | — | 0060-pro.js |
| decimalsOnly | 1091 | 1 | — | 0060-pro.js |
| optsFor | 1092 | 4 | — | 0060-pro.js |
| addNotes | 1099 | 4 | — | 0060-pro.js |
| exactBeside | 1106 | 4 | — | 0060-pro.js |
| plainerForms | 1110 | 16 | — | 0060-pro.js |
| engineOpts | 1126 | 7 | — | 0060-pro.js |
| timeLimit | 1136 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1156 | 14 | — | 0070-history.js |
| histLineCheck | 1191 | 1 | — | 0070-history.js |
| numberLines | 1204 | 6 | histNo | 0070-history.js |
| ansSkip | 1218 | 1 | — | 0070-history.js |
| setAnsNos | 1227 | 4 | ansNos | 0070-history.js |
| ansOf | 1233 | 13 | — | 0070-history.js |
| ansFollowHistory | 1248 | 12 | — | 0070-history.js |
| ansNowIndex | 1261 | 6 | — | 0070-history.js |
| saveHistoryNow | 1274 | 1 | — | 0070-history.js |
| trimHistory | 1277 | 6 | — | 0070-history.js |
| clip | 1289 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1338 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1344 | 1 | — | 0080-elements-1.js |
| histUser | 1345 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1346 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1372 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1387 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1398 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1420 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1426 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1445 | 1 | — | 0080-elements-1.js |
| pinchApply | 1448 | 9 | — | 0080-elements-1.js |
| freezeLong | 1461 | 9 | — | 0080-elements-1.js |
| thawLong | 1470 | 1 | — | 0080-elements-1.js |
| bindPinch | 1471 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1579 | 1 | — | 0080-elements-1.js |
| makeKey | 1618 | 43 | — | 0080-elements-1.js |
| bindPress | 1664 | 26 | — | 0080-elements-1.js |
| openVarPop | 1693 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1707 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1712 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1760 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1783 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1784 | 12 | — | 0080-elements-1.js |
| foldKeys | 1803 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1819 | 35 | — | 0080-elements-1.js |
| setPage | 1854 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1867 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1880 | 9 | — | 0080-elements-1.js |
| progOn | 1900 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1901 | 4 | — | 0080-elements-1.js |
| progType | 1906 | 7 | — | 0080-elements-1.js |
| progInt | 1914 | 5 | — | 0080-elements-1.js |
| progParts | 1919 | 11 | — | 0080-elements-1.js |
| progBand | 1931 | 10 | progEl | 0080-elements-1.js |
| progSave | 1941 | 1 | — | 0080-elements-1.js |
| rpnClean | 1957 | 9 | — | 0080-elements-1.js |
| rpnItem | 1967 | 8 | — | 0080-elements-1.js |
| rpnLine | 1976 | 1 | — | 0080-elements-1.js |
| rpnFill | 1978 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1985 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1992 | 1 | — | 0080-elements-1.js |
| rpnSave | 1994 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1995 | 1 | — | 0080-elements-1.js |
| rpnKey | 1999 | 7 | — | 0080-elements-1.js |
| rpnArg | 2009 | 14 | — | 0080-elements-1.js |
| rpnWork | 2026 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2036 | 1 | — | 0080-elements-1.js |
| rpnTake | 2037 | 15 | — | 0080-elements-1.js |
| rpnOp | 2052 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2077 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2088 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2099 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2105 | 7 | — | 0080-elements-1.js |
| rpnShown | 2116 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2129 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2160 | 6 | — | 0080-elements-1.js |
| progRefresh | 2167 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2172 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2218 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2223 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2241 | 8 | — | 0080-elements-1.js |
| tgt | 2253 | 1 | — | 0080-elements-1.js |
| targetChanged | 2254 | 1 | — | 0080-elements-1.js |
| boxSelected | 2256 | 1 | — | 0080-elements-1.js |
| insert | 2257 | 32 | — | 0080-elements-1.js |
| naturalKey | 2294 | 17 | — | 0080-elements-1.js |
| naturalMove | 2313 | 11 | — | 0080-elements-1.js |
| mlOn | 2331 | 1 | — | 0080-elements-1.js |
| mlLoad | 2332 | 10 | — | 0080-elements-1.js |
| mlSetup | 2343 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2372 | 1 | — | 0080-elements-1.js |
| mlFromField | 2375 | 12 | — | 0080-elements-1.js |
| mlChanged | 2388 | 12 | — | 0080-elements-1.js |
| mlTidy | 2403 | 5 | — | 0080-elements-1.js |
| mlWords | 2409 | 5 | — | 0080-elements-1.js |
| mlTeX | 2419 | 15 | — | 0080-elements-1.js |
| mlInsert | 2435 | 11 | — | 0080-elements-1.js |
| mlAction | 2447 | 9 | — | 0080-elements-1.js |
| action | 2456 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2543 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2656 | 14 | — | 0080-elements-1.js |
| autosize | 2670 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2692 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2699 | 15 | — | 0080-elements-1.js |
| revealX | 2714 | 15 | — | 0080-elements-1.js |
| focusExpr | 2729 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2743 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2759 | 7 | — | 0090-elements-2.js |
| normalizeField | 2766 | 7 | — | 0090-elements-2.js |
| noteField | 2783 | 9 | — | 0090-elements-2.js |
| stepField | 2792 | 13 | — | 0090-elements-2.js |
| syncTyping | 2807 | 1 | — | 0090-elements-2.js |
| exprChanged | 2808 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2829 | 1 | — | 0090-elements-2.js |
| updateMathView | 2833 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2863 | 8 | — | 0090-elements-2.js |
| mathMarks | 2874 | 9 | — | 0090-elements-2.js |
| naturalSource | 2886 | 8 | — | 0090-elements-2.js |
| revealAt | 2894 | 10 | — | 0090-elements-2.js |
| revealIn | 2905 | 5 | — | 0090-elements-2.js |
| inputNotes | 2939 | 72 | — | 0090-elements-2.js |
| withNotes | 3012 | 10 | — | 0090-elements-2.js |
| previewFor | 3024 | 26 | — | 0090-elements-2.js |
| runPreview | 3050 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3088 | 16 | — | 0090-elements-2.js |
| shownText | 3105 | 6 | — | 0090-elements-2.js |
| displayResult | 3111 | 6 | — | 0090-elements-2.js |
| copyResultText | 3119 | 5 | — | 0090-elements-2.js |
| latexOf | 3127 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3161 | 20 | — | 0090-elements-2.js |
| ungroupText | 3183 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3189 | 4 | — | 0090-elements-2.js |
| resultText | 3193 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3204 | 40 | — | 0090-elements-2.js |
| supText | 3257 | 1 | — | 0090-elements-2.js |
| topApprox | 3259 | 13 | — | 0090-elements-2.js |
| resultLines | 3273 | 7 | — | 0090-elements-2.js |
| hasUnits | 3281 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3286 | 7 | — | 0090-elements-2.js |
| numberNodes | 3296 | 41 | — | 0090-elements-2.js |
| plainInto | 3338 | 13 | — | 0090-elements-2.js |
| groupText | 3357 | 14 | — | 0090-elements-2.js |
| mathWords | 3375 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3439 | 8 | — | 0090-elements-2.js |
| mjLoad | 3453 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3473 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3510 | 7 | — | 0090-elements-2.js |
| showResult | 3517 | 20 | — | 0090-elements-2.js |
| fitLines | 3539 | 27 | — | 0090-elements-2.js |
| mathResult | 3572 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3712 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3713 | 6 | — | 0090-elements-2.js |
| endsOpen | 3720 | 1 | — | 0090-elements-2.js |
| localMessage | 3721 | 13 | — | 0090-elements-2.js |
| sayable | 3742 | 1 | — | 0090-elements-2.js |
| POLE | 3743 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3744 | 1 | — | 0090-elements-2.js |
| typedCall | 3746 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3757 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3770 | 1 | — | 0100-giac-1.js |
| casKind | 3771 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3790 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3802 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3812 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3822 | 10 | — | 0100-giac-1.js |
| casHint | 3834 | 13 | — | 0100-giac-1.js |
| casLoad | 3850 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3854 | 9 | — | 0100-giac-1.js |
| casFailText | 3865 | 1 | — | 0100-giac-1.js |
| casPlain | 3872 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3873 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3878 | 6 | — | 0100-giac-1.js |
| casSame | 3885 | 5 | — | 0100-giac-1.js |
| casNum | 3906 | 6 | — | 0100-giac-1.js |
| casClose | 3914 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3919 | 1 | — | 0100-giac-1.js |
| listOf | 3920 | 1 | — | 0100-giac-1.js |
| casCheck | 3921 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4029 | 5 | — | 0100-giac-1.js |
| casDefinite | 4039 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4091 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4123 | 23 | — | 0100-giac-1.js |
| topSplit | 4147 | 9 | — | 0100-giac-1.js |
| casAngled | 4162 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4168 | 12 | — | 0100-giac-1.js |
| casTry | 4180 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4315 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4334 | 65 | — | 0100-giac-1.js |
| topArgs | 4400 | 10 | — | 0100-giac-1.js |
| engineForm | 4414 | 77 | — | 0100-giac-1.js |
| exactAgain | 4502 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4513 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4550 | 15 | — | 0100-giac-1.js |
| quantityName | 4565 | 1 | — | 0100-giac-1.js |
| dimText | 4567 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4579 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4584 | 25 | — | 0100-giac-1.js |
| showPreview | 4617 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4629 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4630 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4631 | 35 | — | 0100-giac-1.js |
| inchHint | 4669 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4680 | 1 | — | 0100-giac-1.js |
| symbolNote | 4681 | 12 | — | 0100-giac-1.js |
| inchNote | 4693 | 11 | — | 0100-giac-1.js |
| cutMessage | 4705 | 6 | — | 0100-giac-1.js |
| commit | 4724 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4736 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4984 | 1 | — | 0100-giac-1.js |
| keptStale | 4985 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4987 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4991 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4998 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5042 | 19 | — | 0100-giac-1.js |
| releaseKept | 5063 | 31 | kept | 0100-giac-1.js |
| keptCut | 5099 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5147 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5168 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5178 | 16 | — | 0100-giac-1.js |
| definitionMade | 5194 | 27 | — | 0100-giac-1.js |
| setInput | 5222 | 8 | — | 0100-giac-1.js |
| ansResolved | 5236 | 13 | — | 0110-giac-2.js |
| ansAgain | 5254 | 22 | ansLater | 0110-giac-2.js |
| announce | 5299 | 7 | — | 0110-giac-2.js |
| formBoxes | 5332 | 1 | — | 0110-giac-2.js |
| cfRow | 5334 | 1 | — | 0110-giac-2.js |
| cfCol | 5335 | 1 | — | 0110-giac-2.js |
| cfOp | 5336 | 1 | — | 0110-giac-2.js |
| cfBig | 5337 | 1 | — | 0110-giac-2.js |
| cfT | 5338 | 1 | — | 0110-giac-2.js |
| cfLbl | 5339 | 1 | — | 0110-giac-2.js |
| textWidth | 5439 | 1 | — | 0110-giac-2.js |
| cfTeX | 5441 | 1 | — | 0110-giac-2.js |
| renderTeX | 5442 | 4 | — | 0110-giac-2.js |
| scanBox | 5450 | 11 | — | 0110-giac-2.js |
| boxText | 5462 | 5 | — | 0110-giac-2.js |
| isName | 5467 | 1 | — | 0110-giac-2.js |
| asUnknown | 5470 | 5 | — | 0110-giac-2.js |
| formUnknown | 5478 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5480 | 9 | — | 0110-giac-2.js |
| formVar | 5490 | 5 | — | 0110-giac-2.js |
| formValue | 5495 | 10 | — | 0110-giac-2.js |
| eqNames | 5506 | 4 | — | 0110-giac-2.js |
| countEq | 5510 | 1 | — | 0110-giac-2.js |
| formProblems | 5512 | 36 | — | 0110-giac-2.js |
| formMissing | 5549 | 9 | — | 0110-giac-2.js |
| openForm | 5559 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5680 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5742 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5766 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5816 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5820 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5855 | 7 | — | 0110-giac-2.js |
| showCellPos | 5862 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5867 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5895 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5905 | 1 | — | 0110-giac-2.js |
| buildEquations | 5906 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5940 | 2 | — | 0110-giac-2.js |
| removeEquation | 5942 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5953 | 6 | — | 0110-giac-2.js |
| eqSide | 5960 | 5 | — | 0110-giac-2.js |
| solveExpr | 5965 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5979 | 4 | — | 0110-giac-2.js |
| closeForm | 5983 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5995 | 4 | — | 0110-giac-2.js |
| focusBox | 6002 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6011 | 11 | — | 0110-giac-2.js |
| formEnter | 6025 | 17 | — | 0110-giac-2.js |
| formChanged | 6042 | 63 | — | 0110-giac-2.js |
| revealResult | 6109 | 14 | — | 0110-giac-2.js |
| formInsert | 6124 | 17 | — | 0110-giac-2.js |
| formCalculate | 6141 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6166 | 8 | — | 0110-giac-2.js |
| formRestore | 6174 | 8 | — | 0110-giac-2.js |
| formRemember | 6183 | 19 | — | 0110-giac-2.js |
| keepDraft | 6205 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6210 | 5 | — | 0110-giac-2.js |
| formStep | 6216 | 14 | — | 0110-giac-2.js |
| formClear | 6230 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6241 | 23 | — | 0110-giac-2.js |
| matrixCells | 6265 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6275 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6288 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6305 | 6 | — | 0110-giac-2.js |
| pasteValue | 6313 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6321 | 10 | — | 0110-giac-2.js |
| pastedValues | 6332 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6343 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6398 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6406 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6432 | 27 | — | 0110-giac-2.js |
| parseBlock | 6459 | 17 | — | 0110-giac-2.js |
| formPaste | 6476 | 42 | — | 0110-giac-2.js |
| splitTop | 6520 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6531 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6574 | 8 | — | 0110-giac-2.js |
| hasX | 6588 | 1 | — | 0110-giac-2.js |
| hasVar | 6589 | 1 | — | 0110-giac-2.js |
| r6 | 6590 | 1 | — | 0110-giac-2.js |
| eqVars | 6591 | 4 | — | 0110-giac-2.js |
| formGraphable | 6595 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6615 | 11 | — | 0110-giac-2.js |
| around | 6626 | 1 | — | 0110-giac-2.js |
| pairText | 6627 | 1 | — | 0110-giac-2.js |
| formGraph | 6628 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6712 | 11 | — | 0120-giac-3.js |
| plotSystem | 6724 | 15 | — | 0120-giac-3.js |
| matrixRows | 6750 | 15 | — | 0120-giac-3.js |
| graphRoute | 6765 | 32 | — | 0120-giac-3.js |
| graphOf | 6797 | 23 | — | 0120-giac-3.js |
| graphLabel | 6821 | 2 | — | 0120-giac-3.js |
| plottable | 6828 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6837 | 1 | — | 0120-giac-3.js |
| beforeClose | 6839 | 4 | — | 0120-giac-3.js |
| selectBox | 6845 | 17 | — | 0120-giac-3.js |
| firstPart | 6864 | 5 | — | 0120-giac-3.js |
| lineRefs | 6876 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6877 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6899 | 16 | — | 0120-giac-3.js |
| insertText | 6918 | 7 | — | 0120-giac-3.js |
| wrapValue | 6925 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6939 | 7 | — | 0120-giac-3.js |
| roundHowText | 6947 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6953 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6978 | 4 | — | 0120-giac-3.js |
| halfUlp | 6983 | 5 | — | 0120-giac-3.js |
| applyUnc | 6990 | 9 | — | 0120-giac-3.js |
| settlePM | 7003 | 1 | — | 0120-giac-3.js |
| settleUnc | 7008 | 14 | — | 0120-giac-3.js |
| pmRight | 7040 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7041 | 1 | — | 0120-giac-3.js |
| lossKind | 7042 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7057 | 1 | — | 0120-giac-3.js |
| lossFound | 7060 | 17 | — | 0120-giac-3.js |
| settleLoss | 7079 | 31 | — | 0120-giac-3.js |
| lossPreview | 7112 | 6 | — | 0120-giac-3.js |
| decParts | 7119 | 6 | — | 0120-giac-3.js |
| sigDigits | 7126 | 1 | — | 0120-giac-3.js |
| roundSig | 7128 | 12 | — | 0120-giac-3.js |
| decAgree | 7141 | 7 | — | 0120-giac-3.js |
| curPrecision | 7149 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7153 | 1 | — | 0120-giac-3.js |
| ansBack | 7169 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7183 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7185 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7189 | 5 | — | 0120-giac-3.js |
| refApprox | 7195 | 10 | — | 0120-giac-3.js |
| refineRefs | 7209 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7240 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7252 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7258 | 4 | — | 0120-giac-3.js |
| insertResult | 7263 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7297 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7306 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7308 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7314 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7315 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7323 | 1 | — | 0120-giac-3.js |
| renderHistory | 7331 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7370 | 4 | — | 0120-giac-3.js |
| drawOlder | 7374 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7389 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7393 | 12 | — | 0120-giac-3.js |
| historyItem | 7406 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7460 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7486 | 16 | — | 0120-giac-3.js |
| oneItems | 7507 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7508 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7509 | 11 | — | 0120-giac-3.js |
| oneLines | 7520 | 14 | — | 0120-giac-3.js |
| edgeFade | 7536 | 6 | — | 0120-giac-3.js |
| fadeSel | 7546 | 1 | — | 0120-giac-3.js |
| fadesIn | 7547 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7560 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7569 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7595 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7646 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7647 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7655 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7687 | 89 | — | 0120-giac-3.js |
| functionOfX | 7779 | 8 | — | 0120-giac-3.js |
| outerParens | 7788 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7807 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7866 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7876 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7886 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7899 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7903 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7915 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7926 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7929 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7949 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7955 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7956 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7963 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7990 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8010 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8120 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8162 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8351 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8416 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8448 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8468 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9580 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9592 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9615 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9618 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9622 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9639 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9640 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9652 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9663 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9725 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9764 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9877 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9919 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9926 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9927 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9940 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9941 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9942 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9948 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9974 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9982 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10048 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10090 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10099 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10108 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10117 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10127 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10141 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10157 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10162 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10174 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10175 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10176 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10177 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10181 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10184 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10192 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10193 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10205 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10206 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10208 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10236 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10251 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10252 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10262 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10275 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10309 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10321 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10413 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10422 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10439 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10448 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10469 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10475 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10496 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10502 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10512 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10527 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10559 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10564 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10601 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10614 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10658 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10725 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10733 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10753 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10758 | 14 | — | 0160-examples.js |
| runStarter | 10772 | 6 | nextOpts | 0160-examples.js |
| useExample | 10920 | 5 | — | 0160-examples.js |
| openExamples | 10925 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10959 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10994 | 7 | — | 0170-catalogs.js |
| catName | 11038 | 1 | — | 0170-catalogs.js |
| openCatalog | 11173 | 73 | — | 0170-catalogs.js |
| catalogRow | 11246 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11279 | 11 | — | 0170-catalogs.js |
| useItem | 11290 | 5 | — | 0170-catalogs.js |
| unitText | 11332 | 5 | — | 0170-catalogs.js |
| loadSugData | 11337 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11344 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11372 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11383 | 15 | — | 0170-catalogs.js |
| unitsIn | 11400 | 14 | — | 0170-catalogs.js |
| unitNote | 11414 | 1 | — | 0170-catalogs.js |
| conversionChips | 11416 | 13 | — | 0170-catalogs.js |
| nameChips | 11431 | 38 | — | 0170-catalogs.js |
| unitCategory | 11470 | 4 | — | 0170-catalogs.js |
| showSuggest | 11474 | 11 | — | 0170-catalogs.js |
| applySuggest | 11486 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11506 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11546 | 62 | — | 0170-catalogs.js |
| argContext | 11613 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11631 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11666 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11694 | 1 | — | 0180-plot.js |
| topParts | 11696 | 12 | — | 0180-plot.js |
| topEquals | 11709 | 9 | — | 0180-plot.js |
| lineItems | 11721 | 28 | — | 0180-plot.js |
| equal2dKey | 11753 | 1 | — | 0180-plot.js |
| equal2dFor | 11754 | 9 | — | 0180-plot.js |
| plotItems | 11763 | 7 | — | 0180-plot.js |
| boxKind | 11771 | 1 | — | 0180-plot.js |
| tRange | 11773 | 1 | — | 0180-plot.js |
| sampleCurve | 11775 | 27 | — | 0180-plot.js |
| marchCells | 11804 | 48 | — | 0180-plot.js |
| gridAxis | 11852 | 1 | — | 0180-plot.js |
| computeImplicit | 11854 | 45 | — | 0180-plot.js |
| implicitWindow | 11900 | 8 | — | 0180-plot.js |
| shownExpr | 11911 | 1 | — | 0180-plot.js |
| setItems | 11912 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11949 | 1 | — | 0190-sliders.js |
| sliderLetters | 11951 | 13 | — | 0190-sliders.js |
| withSliders | 11965 | 4 | — | 0190-sliders.js |
| sliderOf | 11972 | 9 | — | 0190-sliders.js |
| sliderSet | 11981 | 5 | — | 0190-sliders.js |
| sliderNum | 11987 | 5 | — | 0190-sliders.js |
| sliderValues | 11992 | 5 | — | 0190-sliders.js |
| sliderShown | 11997 | 1 | — | 0190-sliders.js |
| sliderBox | 12000 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12126 | 22 | — | 0190-sliders.js |
| sliderGif | 12150 | 39 | — | 0190-sliders.js |
| frameWithBand | 12190 | 12 | — | 0190-sliders.js |
| closedCurve | 12204 | 6 | — | 0190-sliders.js |
| selfCrossings | 12216 | 35 | — | 0190-sliders.js |
| crossesItself | 12251 | 38 | — | 0190-sliders.js |
| overlapShare | 12292 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12328 | 1 | — | 0190-sliders.js |
| curveValue | 12329 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12343 | 23 | — | 0190-sliders.js |
| computeCurves | 12366 | 9 | — | 0190-sliders.js |
| curvesBox | 12376 | 8 | — | 0190-sliders.js |
| drawCurves | 12384 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12404 | 10 | — | 0190-sliders.js |
| openPlot | 12414 | 174 | — | 0190-sliders.js |
| openPlotWith | 12596 | 30 | — | 0190-sliders.js |
| askEngine | 12632 | 4 | — | 0190-sliders.js |
| numValue | 12640 | 4 | — | 0190-sliders.js |
| exactText | 12645 | 4 | — | 0190-sliders.js |
| applyPending | 12650 | 35 | — | 0190-sliders.js |
| compute | 12685 | 84 | — | 0190-sliders.js |
| autoView | 12769 | 50 | — | 0190-sliders.js |
| ctlRoom | 12820 | 4 | — | 0190-sliders.js |
| withoutRoom | 12825 | 5 | — | 0190-sliders.js |
| gifRoom | 12831 | 5 | — | 0190-sliders.js |
| niceStep | 12836 | 6 | — | 0190-sliders.js |
| engineNum | 12843 | 3 | — | 0190-sliders.js |
| fmt | 12847 | 7 | — | 0190-sliders.js |
| gridValues | 12856 | 8 | — | 0190-sliders.js |
| viewOk | 12865 | 4 | — | 0190-sliders.js |
| draw | 12869 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12980 | 27 | — | 0190-sliders.js |
| shortValue | 13009 | 10 | — | 0190-sliders.js |
| zoom | 13019 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13050 | 134 | — | 0190-sliders.js |
| showPoint | 13184 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13210 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13256 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13257 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13262 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13278 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13282 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13283 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13298 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13324 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13331 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13346 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13387 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13392 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13394 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13403 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13414 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13425 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13436 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13460 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13473 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13494 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13501 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13508 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13527 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13545 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13547 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13560 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13587 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13589 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13594 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13607 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13615 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13617 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13636 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13659 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13665 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13672 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13691 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13717 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13729 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13742 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13749 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13750 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13752 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13753 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13759 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13776 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13803 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13870 | 56 | — | 0230-area.js |
| syncAreaBox | 13927 | 8 | — | 0230-area.js |
| setAreaOpen | 13937 | 11 | — | 0230-area.js |
| revToggled | 13950 | 11 | — | 0230-area.js |
| revFailed | 13969 | 6 | — | 0230-area.js |
| revLit | 13975 | 1 | — | 0230-area.js |
| revTo3d | 13976 | 25 | — | 0230-area.js |
| revHint | 14003 | 5 | — | 0230-area.js |
| revReady | 14010 | 7 | — | 0230-area.js |
| buildShapes | 14021 | 27 | — | 0230-area.js |
| buildShapes2d | 14048 | 1 | — | 0230-area.js |
| drawShape2d | 14051 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14062 | 19 | — | 0230-area.js |
| areaG | 14081 | 1 | — | 0230-area.js |
| areaTyped | 14085 | 1 | — | 0230-area.js |
| areaPairChanged | 14086 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14153 | 16 | — | 0230-area.js |
| findCrossings | 14171 | 32 | — | 0230-area.js |
| niceNumber | 14205 | 14 | — | 0230-area.js |
| short | 14219 | 1 | — | 0230-area.js |
| numberPart | 14221 | 4 | — | 0230-area.js |
| splitRoots | 14226 | 8 | — | 0230-area.js |
| computeArea | 14237 | 9 | — | 0230-area.js |
| areaKey | 14247 | 4 | — | 0230-area.js |
| showAreaMode | 14251 | 7 | — | 0230-area.js |
| setAreaMode | 14258 | 11 | — | 0230-area.js |
| revealArea | 14270 | 9 | — | 0230-area.js |
| computeAreaOnly | 14280 | 72 | — | 0230-area.js |
| numberPartVec | 14352 | 1 | — | 0230-area.js |
| seriesY | 14355 | 11 | — | 0230-area.js |
| drawArea | 14366 | 88 | — | 0230-area.js |
| fmtK | 14455 | 5 | — | 0230-area.js |
| revState | 14461 | 4 | — | 0230-area.js |
| revUndoable | 14465 | 12 | — | 0230-area.js |
| revRestore | 14477 | 7 | — | 0230-area.js |
| revOpen | 14485 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14504 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14505 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14507 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14510 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14519 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14522 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14534 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14568 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14575 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14583 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14603 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14613 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14617 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14672 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14674 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14812 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14839 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14918 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15060 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15092 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15105 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15121 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15122 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15124 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15136 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15149 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15156 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15160 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15171 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15377 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15394 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15560 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15578 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15581 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15605 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15625 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15632 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15657 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15670 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15736 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15849 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15884 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15897 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15926 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15948 | 1 | — | 0260-volume.js |
| shapeTo3d | 15950 | 7 | — | 0260-volume.js |
| buildVolume3d | 15957 | 141 | — | 0260-volume.js |
| volumeAuto | 16100 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16112 | 5 | — | 0260-volume.js |
| drawSphere | 16119 | 25 | — | 0260-volume.js |
| clearVolume | 16145 | 8 | — | 0260-volume.js |
| setVolumeShade | 16155 | 14 | — | 0260-volume.js |
| solidNow | 16177 | 7 | — | 0260-volume.js |
| showSolidValues | 16184 | 17 | — | 0260-volume.js |
| solidRefresh | 16202 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16207 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16214 | 30 | — | 0260-volume.js |
| volumeSetup | 16245 | 10 | — | 0260-volume.js |
| realRegion | 16265 | 9 | — | 0260-volume.js |
| findRealRegion | 16274 | 58 | — | 0260-volume.js |
| signChanges | 16333 | 9 | — | 0260-volume.js |
| polar | 16342 | 1 | — | 0260-volume.js |
| regionExpr | 16345 | 6 | — | 0260-volume.js |
| regionNumeric | 16353 | 10 | — | 0260-volume.js |
| regionDigits | 16364 | 1 | — | 0260-volume.js |
| regionExact | 16370 | 1 | — | 0260-volume.js |
| regionIntegral | 16373 | 9 | — | 0260-volume.js |
| aboutValue | 16383 | 1 | — | 0260-volume.js |
| computeVolume | 16386 | 32 | — | 0260-volume.js |
| encOffer | 16421 | 9 | — | 0260-volume.js |
| computeSurface | 16432 | 64 | — | 0260-volume.js |
| encD | 16519 | 1 | — | 0260-volume.js |
| encGrid | 16521 | 5 | — | 0260-volume.js |
| encParts | 16527 | 22 | — | 0260-volume.js |
| encEdge | 16551 | 14 | — | 0260-volume.js |
| nearSimples | 16566 | 12 | — | 0260-volume.js |
| nearSimple | 16578 | 1 | — | 0260-volume.js |
| shiftSq | 16580 | 1 | — | 0260-volume.js |
| encValues | 16582 | 1 | — | 0260-volume.js |
| encRound | 16584 | 39 | — | 0260-volume.js |
| encRect | 16625 | 33 | — | 0260-volume.js |
| encSum | 16660 | 28 | — | 0260-volume.js |
| encNumeric | 16690 | 6 | — | 0260-volume.js |
| encText | 16697 | 12 | — | 0260-volume.js |
| encExpr | 16711 | 13 | — | 0260-volume.js |
| encIntegral | 16726 | 20 | — | 0260-volume.js |
| encRegion | 16749 | 34 | — | 0260-volume.js |
| computeEnclosed | 16784 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16873 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16874 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16888 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16905 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16907 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17006 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17078 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17095 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17095 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17097 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17104 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17119 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17127 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17133 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17167 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17177 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17188 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17272 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17278 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17296 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17369 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17371 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17380 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17405 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17436 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17502 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17522 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17535 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17546 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17547 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17553 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17603 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17604 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17610 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17634 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17643 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17674 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17681 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17684 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17691 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17709 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17713 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17728 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17733 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17734 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17909 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17922 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17972 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17980 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17996 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18030 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18048 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18049 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18056 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18062 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18074 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18079 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18094 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18113 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18134 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18184 | 10 | — | 0290-3d-plot-1.js |
| labText | 18195 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18198 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18199 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18210 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18225 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18230 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18249 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18264 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18293 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18295 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18297 | 1 | — | 0290-3d-plot-1.js |
| digits | 18299 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18309 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18313 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18320 | 29 | — | 0290-3d-plot-1.js |
| digText | 18350 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18359 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18361 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18363 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18367 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18379 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18459 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18468 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18484 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18491 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18655 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18682 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18711 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18732 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18744 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18757 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18770 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18830 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18833 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18862 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18940 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18971 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19013 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19059 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19066 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19072 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19081 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19086 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19092 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19093 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19094 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19098 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19099 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19100 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19108 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19160 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19184 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19241 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19271 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19302 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19326 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19333 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19388 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19395 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19606 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19625 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19668 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19671 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19672 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19674 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19678 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19684 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19799 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19847 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19867 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20002 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20015 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20072 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20193 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20358 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20401 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20601 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20622 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20624 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20635 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20654 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20685 | 1 | — | 0310-3d-plot-3.js |
| pp | 20687 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20690 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20697 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20707 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20714 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20752 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20792 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20800 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20807 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20837 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20839 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20846 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20863 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20877 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20952 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21067 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21137 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21166 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21219 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21244 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21303 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21315 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21567 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21571 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22354 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22367 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22388 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22419 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22639 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22640 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22642 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22651 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22652 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22654 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22657 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22658 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22664 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22675 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22676 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22689 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22722 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22734 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22754 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22777 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22801 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22822 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22837 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22857 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22882 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22892 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22915 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22944 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23466 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23472 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23474 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23493 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23551 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23555 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23561 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23569 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23581 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23781 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23784 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23787 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23788 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23789 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23815 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23822 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23834 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23843 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23863 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23886 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23892 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23896 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23915 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23953 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23997 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24031 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24033 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24034 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24040 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24042 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24054 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24067 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24079 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24090 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24109 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24122 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24144 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24151 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24163 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24168 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24213 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24241 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24256 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24293 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24361 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24570 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24595 | 14 | — | 0380-user-definitions.js |
| noteNames | 24610 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24622 | 20 | — | 0380-user-definitions.js |
| openDefs | 24642 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24791 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24799 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24817 | 9 | — | 0390-exchange-rates.js |
| openRates | 24826 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24860 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24867 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24878 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24888 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24923 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24938 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24949 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24960 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24970 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25006 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25019 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25026 | 12 | — | 0400-history-search-selection.js |
| selMore | 25038 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25068 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25073 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25084 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25088 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25101 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25106 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25131 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25156 | 12 | — | 0410-memory-keys.js |
| showMemory | 25168 | 4 | — | 0410-memory-keys.js |
| memOp | 25172 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25222 | 6 | — | 0420-what-is-new.js |
| NEWS | 25231 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 25241 | 5 | — | 0420-what-is-new.js |
| closeNews | 25248 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25249 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25284 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25307 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25308 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25311 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25322 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25324 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25353 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25363 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25368 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25377 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25427 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25429 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25445 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25454 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25462 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25474 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25489 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25496 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25512 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25515 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25521 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25530 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25540 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25551 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25574 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25595 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25596 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25610 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25616 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25622 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25637 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25737 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25765 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25771 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25780 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25789 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25794 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25799 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25800 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25801 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25810 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25815 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25826 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25833 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25857 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25860 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25877 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 25908 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25913 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25916 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25919 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25923 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25934 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25953 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26168 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26186 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26188 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26196 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26199 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26208 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26215 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26222 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26250 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26251 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26255 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26267 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26281 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26343 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26372 | 69 | — | 0440-everyday-calculations.js |
| splitExact | 26449 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26462 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26495 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26558 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26560 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26596 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26603 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26605 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26606 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26607 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26609 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26610 | 1 | — | 0445-everyday-calculations-2.js |
| boxDec | 26614 | 4 | — | 0445-everyday-calculations-2.js |
| decExpr | 26620 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26624 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26624 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26626 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26627 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26628 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26630 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26632 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26645 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26651 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26654 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26655 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26659 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 26718 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26728 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26738 | 89 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26833 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26907 | 45 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26954 | 70 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27025 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27065 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27070 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27076 | 51 | — | 0445-everyday-calculations-2.js |
| eraOf | 27131 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27138 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27140 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27160 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27161 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27162 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27164 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27167 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27168 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27214 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27229 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27233 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27239 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27245 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27291 | 1 | — | 0450-conversion.js |
| fuelFrom | 27292 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27295 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27314 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27316 | 5 | — | 0460-statistics-1.js |
| statNum | 27322 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27337 | 5 | — | 0460-statistics-1.js |
| statVal | 27346 | 4 | — | 0460-statistics-1.js |
| statPlain | 27357 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27378 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27390 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27401 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27414 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27421 | 4 | — | 0460-statistics-1.js |
| statMedian | 27431 | 1 | — | 0460-statistics-1.js |
| statSum | 27435 | 5 | — | 0460-statistics-1.js |
| statOne | 27441 | 17 | — | 0460-statistics-1.js |
| allSame | 27461 | 1 | — | 0460-statistics-1.js |
| statLine | 27464 | 17 | — | 0460-statistics-1.js |
| statR2 | 27483 | 10 | — | 0460-statistics-1.js |
| statModels | 27494 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27613 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27623 | 14 | — | 0460-statistics-1.js |
| slipKey | 27665 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27667 | 155 | — | 0460-statistics-1.js |
| importDecode | 27837 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27854 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27875 | 7 | — | 0460-statistics-1.js |
| importParse | 27883 | 33 | — | 0460-statistics-1.js |
| importFailText | 27916 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27927 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27942 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28017 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28042 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28048 | 2 | — | 0460-statistics-1.js |
| noteWord | 28051 | 1 | — | 0460-statistics-1.js |
| noteUses | 28053 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28062 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28713 | 9 | — | 0460-statistics-1.js |
| DISTS | 28723 | 7 | — | 0460-statistics-1.js |
| distCheck | 28732 | 7 | — | 0460-statistics-1.js |
| distPdf | 28740 | 14 | — | 0460-statistics-1.js |
| distMoments | 28755 | 7 | — | 0470-statistics-2.js |
| distRange | 28762 | 8 | — | 0470-statistics-2.js |
| distExpr | 28776 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28793 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28836 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28864 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28880 | 8 | — | 0470-statistics-2.js |
| tickNum | 28888 | 1 | — | 0470-statistics-2.js |
| binStep | 28892 | 10 | — | 0470-statistics-2.js |
| statPoly | 28903 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28924 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28926 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28927 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29627 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29990 | 1 | — | 0480-tools-1.js |
| toolMatches | 29991 | 6 | — | 0480-tools-1.js |
| toolTexts | 30002 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30015 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30024 | 4 | — | 0480-tools-1.js |
| toolMoment | 30033 | 1 | — | 0480-tools-1.js |
| toolCopy | 30034 | 1 | — | 0480-tools-1.js |
| toolKeep | 30035 | 1 | — | 0480-tools-1.js |
| toolMemo | 30037 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30038 | 1 | — | 0480-tools-1.js |
| itApi | 30039 | 8 | — | 0480-tools-1.js |
| loadCAD | 30048 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30054 | 4 | — | 0480-tools-1.js |
| cadApi | 30058 | 12 | — | 0480-tools-1.js |
| openCAD | 30070 | 4 | — | 0480-tools-1.js |
| pickCad | 30076 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30101 | 8 | — | 0480-tools-1.js |
| cadArrived | 30109 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30136 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30139 | 4 | — | 0480-tools-1.js |
| arApi | 30145 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30152 | 3 | — | 0480-tools-1.js |
| loadTech | 30158 | 4 | — | 0480-tools-1.js |
| jsonOf | 30162 | 1 | — | 0480-tools-1.js |
| techApi | 30163 | 23 | — | 0480-tools-1.js |
| openTech | 30186 | 3 | — | 0480-tools-1.js |
| addToolLine | 30191 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30202 | 1 | — | 0480-tools-1.js |
| itKindOf | 30207 | 10 | — | 0480-tools-1.js |
| itWork | 30217 | 4 | — | 0480-tools-1.js |
| itPreview | 30222 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30230 | 6 | — | 0480-tools-1.js |
| updateItBand | 30239 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30255 | 3 | — | 0480-tools-1.js |
| useTool | 30258 | 11 | — | 0480-tools-1.js |
| toolRow | 30269 | 5 | — | 0480-tools-1.js |
| openTools | 30274 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30317 | 2 | — | 0480-tools-1.js |
| PV | 30320 | 23 | — | 0480-tools-1.js |
| PHYS | 30345 | 144 | — | 0480-tools-1.js |
| sigDigits | 30490 | 8 | — | 0480-tools-1.js |
| sigRound | 30500 | 13 | — | 0480-tools-1.js |
| unitShow | 30514 | 1 | — | 0480-tools-1.js |
| supNum | 30515 | 1 | — | 0480-tools-1.js |
| unitDim | 30518 | 8 | — | 0480-tools-1.js |
| physValue | 30528 | 11 | — | 0480-tools-1.js |
| physParse | 30540 | 6 | — | 0480-tools-1.js |
| physSolve | 30547 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30587 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30784 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30785 | 1 | — | 0480-tools-1.js |
| prRng | 30788 | 5 | — | 0480-tools-1.js |
| prGcd | 30793 | 1 | — | 0480-tools-1.js |
| prQ | 30794 | 1 | — | 0480-tools-1.js |
| prQtext | 30795 | 1 | — | 0480-tools-1.js |
| prPoly | 30798 | 9 | — | 0480-tools-1.js |
| prMake | 30808 | 75 | — | 0480-tools-1.js |
| prSteps | 30884 | 1 | — | 0480-tools-1.js |
| prAsk | 30885 | 6 | — | 0480-tools-1.js |
| prAnswer | 30892 | 8 | — | 0480-tools-1.js |
| prParts | 30901 | 7 | — | 0480-tools-1.js |
| prJudge | 30909 | 23 | — | 0480-tools-1.js |
| prHint | 30933 | 11 | — | 0480-tools-1.js |
| prRedo | 30944 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30945 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30946 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30950 | 2 | — | 0480-tools-1.js |
| prIsIT | 30952 | 1 | — | 0480-tools-1.js |
| prSub | 30953 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30954 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30955 | 76 | — | 0480-tools-1.js |
| prAskIT | 31031 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31057 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31069 | 18 | — | 0480-tools-1.js |
| prHintIT | 31088 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31116 | 32 | — | 0480-tools-1.js |
| itGoName | 31264 | 6 | — | 0490-tools-2.js |
| itGo | 31270 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31275 | 23 | — | 0490-tools-2.js |
| openITIndex | 31298 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31312 | 13 | — | 0490-tools-2.js |
| prPrint | 31325 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31335 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31445 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31529 | 1 | — | 0490-tools-2.js |
| cardOf | 31538 | 1 | — | 0490-tools-2.js |
| levelName | 31539 | 1 | — | 0490-tools-2.js |
| openLearn | 31540 | 29 | — | 0490-tools-2.js |
| cardGraph | 31570 | 34 | — | 0490-tools-2.js |
| cardExample | 31605 | 18 | — | 0490-tools-2.js |
| cardSection | 31623 | 1 | — | 0490-tools-2.js |
| openCard | 31625 | 34 | — | 0490-tools-2.js |
| autoArgs | 31660 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31670 | 27 | — | 0490-tools-2.js |
| keyWhere | 31701 | 8 | — | 0490-tools-2.js |
| howShown | 31709 | 1 | — | 0490-tools-2.js |
| howGo | 31710 | 1 | — | 0490-tools-2.js |
| howRow | 31711 | 9 | — | 0490-tools-2.js |
| cardForLine | 31721 | 24 | — | 0490-tools-2.js |
| cardKeys | 31746 | 1 | — | 0490-tools-2.js |
| cardHow | 31751 | 7 | — | 0490-tools-2.js |
| lsE | 31759 | 1 | — | 0490-tools-2.js |
| lsS | 31760 | 1 | — | 0490-tools-2.js |
| lessonFill | 31771 | 10 | — | 0490-tools-2.js |
| prHow | 31782 | 1 | — | 0490-tools-2.js |
| unitSheet | 31785 | 10 | — | 0490-tools-2.js |
| newestLine | 31798 | 1 | — | 0490-tools-2.js |
| openToolId | 31799 | 1 | — | 0490-tools-2.js |
| open3dTry | 31800 | 7 | — | 0490-tools-2.js |
| needLine | 31807 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31808 | 36 | — | 0490-tools-2.js |
| openAppCard | 31844 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31863 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31868 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31876 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31888 | 8 | — | 0500-lists.js |
| openLists | 31896 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31906 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31959 | 2 | — | 0510-result-actions.js |
| copyActs | 31961 | 1 | — | 0510-result-actions.js |
| valueSheet | 31962 | 6 | — | 0510-result-actions.js |
| resultSheet | 31970 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31984 | 7 | — | 0510-result-actions.js |
| keepResult | 31996 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32153 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32351 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32384 | 10 | — | 0520-settings.js |
| fitBar | 32398 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32409 | 10 | — | 0520-settings.js |
| precisionSheet | 32420 | 14 | — | 0520-settings.js |
| cycle | 32434 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32460 | 5 | — | 0530-about.js |
| shareApp | 32466 | 6 | — | 0530-about.js |
| sendFeedback | 32474 | 9 | — | 0530-about.js |
| openAbout | 32483 | 51 | — | 0530-about.js |
| loadLicenses | 32535 | 10 | — | 0530-about.js |
| openLicenses | 32545 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32578 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32615 | 5 | — | 0540-pro.js |
| openTerms | 32623 | 1 | — | 0540-pro.js |
| cautionLine | 32629 | 4 | — | 0540-pro.js |
| joinSentences | 32634 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32639 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32651 | 1 | — | 0540-pro.js |
| PRO_LINE | 32653 | 24 | — | 0540-pro.js |
| PRO_INFO | 32678 | 32 | — | 0540-pro.js |
| proFeatures | 32714 | 7 | — | 0540-pro.js |
| proIco | 32744 | 6 | — | 0540-pro.js |
| freeFeatures | 32751 | 6 | — | 0540-pro.js |
| openPro | 32757 | 7 | — | 0540-pro.js |
| proStrip | 32768 | 18 | — | 0540-pro.js |
| fillPro | 32786 | 78 | — | 0540-pro.js |
| buyPro | 32864 | 4 | — | 0540-pro.js |
| restorePro | 32868 | 5 | — | 0540-pro.js |
| proChanged | 32874 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32890 | 30 | — | 0550-export.js |
| plainNumber | 32921 | 5 | — | 0550-export.js |
| clearHistImport | 32934 | 4 | histImport | 0550-export.js |
| importHistory | 32938 | 6 | histImport | 0550-export.js |
| fitFormOk | 32958 | 1 | — | 0550-export.js |
| histArith | 32959 | 15 | — | 0550-export.js |
| histValueOk | 32974 | 1 | — | 0550-export.js |
| histDec | 32982 | 1 | — | 0550-export.js |
| histKindCell | 32988 | 1 | — | 0550-export.js |
| histSolFits | 32994 | 7 | — | 0550-export.js |
| histValueFits | 33004 | 13 | — | 0550-export.js |
| histToolFromFile | 33021 | 15 | — | 0550-export.js |
| histKeyExpr | 33037 | 1 | — | 0550-export.js |
| histFromComma | 33039 | 7 | — | 0550-export.js |
| histFromFile | 33050 | 6 | — | 0550-export.js |
| histExprFromFile | 33059 | 4 | — | 0550-export.js |
| histMinute | 33065 | 1 | — | 0550-export.js |
| histFileSame | 33078 | 21 | — | 0550-export.js |
| histAnswerKey | 33102 | 6 | — | 0550-export.js |
| histSameLine | 33108 | 7 | — | 0550-export.js |
| renumberRead | 33119 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33132 | 6 | — | 0550-export.js |
| parseHistoryFile | 33139 | 66 | — | 0550-export.js |
| histCsvKey | 33212 | 1 | — | 0550-export.js |
| readHistoryFile | 33221 | 66 | histPinned | 0550-export.js |
| historyFileText | 33291 | 1 | — | 0550-export.js |
| exportHistory | 33294 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33325 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33330 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33338 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33348 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33354 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33363 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33381 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33411 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33434 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33441 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33476 | 7 | — | 0570-back-pause.js |
| resetKeys | 33487 | 14 | — | 0570-back-pause.js |
| resetSheet | 33501 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33526 | 12 | — | 0570-back-pause.js |
| undoReady | 33540 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33544 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33546 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33549 | 7 | — | 0570-back-pause.js |
| resetAll | 33556 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33586 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33592 | 10 | — | 0570-back-pause.js |
| resetUndo | 33602 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33662 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33671 | 9 | — | 0570-back-pause.js |
| plainObj | 33680 | 1 | — | 0570-back-pause.js |
| nameOk | 33682 | 1 | — | 0570-back-pause.js |
| textOk | 33683 | 1 | — | 0570-back-pause.js |
| defVarOk | 33684 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33685 | 1 | — | 0570-back-pause.js |
| backupValue | 33687 | 38 | — | 0570-back-pause.js |
| backupCheck | 33728 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33777 | 4 | — | 0570-back-pause.js |
| utf8Size | 33802 | 10 | — | 0570-back-pause.js |
| megabytes | 33812 | 1 | — | 0570-back-pause.js |
| groupedInt | 33813 | 1 | — | 0570-back-pause.js |
| backupOver | 33815 | 35 | — | 0570-back-pause.js |
| backupData | 33851 | 23 | — | 0570-back-pause.js |
| backupExport | 33874 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33911 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33925 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33943 | 13 | — | 0570-back-pause.js |
| backupArrived | 33957 | 7 | — | 0570-back-pause.js |
| backupSheet | 33965 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33991 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34040 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34041 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34074 | 3 | — | 0580-boot.js |
| activeSkin | 34077 | 1 | — | 0580-boot.js |
| skinFace | 34079 | 6 | — | 0580-boot.js |
| openSettingAt | 34086 | 8 | — | 0580-boot.js |
| openThemes | 34095 | 5 | — | 0580-boot.js |
| closeSkinTip | 34105 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34106 | 21 | skinTip | 0580-boot.js |
| tellBars | 34130 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34140 | 7 | — | 0580-boot.js |
| addKeyHint | 34148 | 4 | — | 0580-boot.js |
| syncKeyHints | 34152 | 6 | — | 0580-boot.js |
| fitKeyHints | 34160 | 13 | — | 0580-boot.js |
| applyTheme | 34174 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34205 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34229 | 20 | — | 0580-boot.js |
| chooseLanguage | 34252 | 5 | — | 0580-boot.js |
| langAutoLabel | 34258 | 5 | — | 0580-boot.js |
| langAutoNote | 34263 | 1 | — | 0580-boot.js |
| setLanguage | 34264 | 25 | — | 0580-boot.js |
| boot | 34313 | 28 | — | 0580-boot.js |
| startupMark | 34346 | 8 | — | 0580-boot.js |
| startEngine | 34354 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
