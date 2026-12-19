# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,407、ページの関数の一番上の関数 1,505、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21567 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28923 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28058 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22940 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21311 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4732 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25949 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24357 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15167 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32149 | 198 | settings | 0520-settings.js |
| liquidPaint | 20397 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23577 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8158 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30583 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19391 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12410 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17730 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15390 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18487 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20189 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29623 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27663 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24638 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30341 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15953 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14914 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14670 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13046 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19863 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4176 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10417 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1304 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2252 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26179 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1203 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9889 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1311 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1758 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1993 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24812 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7326 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2217 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24918 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27936 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1308 | 43 | 2 | keepLine, releaseKept |
| histSel | 1284 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1313 | 7 | 2 | liveCell, liveCellOff |
| page | 1593 | 7 | 2 | setPage, settingsChanged |
| sugData | 11302 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34035 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1284 | 4 | 2 | closeNews, showNews |
| fromBand | 1314 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 446 | 3 | 2 | ansAgain, ansBack |
| committing | 4709 | 3 | 2 | commit, commitWork |
| skinTip | 34100 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1284 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1313 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1384 | 2 | 2 | autoFold, foldKeys |
| stopping | 4709 | 2 | 2 | commit, commitWork |
| refitT | 567 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 629 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1284 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1312 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4709 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10748 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11302 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11302 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32927 | 1 | 2 | clearHistImport, importHistory |
| S | 599 | 79 | 1 | openSettings |
| NF | 669 | 45 | 1 | applyNumFmt |
| commaMode | 669 | 36 | 1 | applyNumFmt |
| engineReady | 2772 | 11 | 1 | startEngine |
| ansNos | 1219 | 8 | 1 | setAnsNos |
| PRO | 820 | 6 | 1 | proChanged |
| keysFolded | 1802 | 6 | 1 | foldKeys |
| dualKeys | 1758 | 5 | 1 | applyDualKeys |
| histTouching | 1327 | 4 | 1 | histTouchEnd |
| rpnKeys | 1711 | 4 | 1 | buildKeypad |
| digitsSeen | 25449 | 4 | 1 | digitsMark |
| histReveal | 1317 | 3 | 1 | revealHistLine |
| pinch | 1444 | 3 | 1 | bindPinch |
| olderJob | 7326 | 3 | 1 | renderHistory |
| engineName | 32446 | 3 | 1 | startEngine |
| toastTimer | 287 | 2 | 1 | toast |
| ansFromPage | 456 | 2 | 1 | setAnsFromPage |
| memory | 1286 | 2 | 1 | memOp |
| liveRes | 1312 | 2 | 1 | showPreview |
| progEl | 1930 | 2 | 1 | progBand |
| previewTimer | 2772 | 2 | 1 | exprChanged |
| busyTimer | 4709 | 2 | 1 | commitWork |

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
| normalizeExpr | 2750 | 12 | — | 0090-elements-2.js |
| normalizeField | 2762 | 7 | — | 0090-elements-2.js |
| noteField | 2779 | 9 | — | 0090-elements-2.js |
| stepField | 2788 | 13 | — | 0090-elements-2.js |
| syncTyping | 2803 | 1 | — | 0090-elements-2.js |
| exprChanged | 2804 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2825 | 1 | — | 0090-elements-2.js |
| updateMathView | 2829 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2859 | 8 | — | 0090-elements-2.js |
| mathMarks | 2870 | 9 | — | 0090-elements-2.js |
| naturalSource | 2882 | 8 | — | 0090-elements-2.js |
| revealAt | 2890 | 10 | — | 0090-elements-2.js |
| revealIn | 2901 | 5 | — | 0090-elements-2.js |
| inputNotes | 2935 | 72 | — | 0090-elements-2.js |
| withNotes | 3008 | 10 | — | 0090-elements-2.js |
| previewFor | 3020 | 26 | — | 0090-elements-2.js |
| runPreview | 3046 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3084 | 16 | — | 0090-elements-2.js |
| shownText | 3101 | 6 | — | 0090-elements-2.js |
| displayResult | 3107 | 6 | — | 0090-elements-2.js |
| copyResultText | 3115 | 5 | — | 0090-elements-2.js |
| latexOf | 3123 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3157 | 20 | — | 0090-elements-2.js |
| ungroupText | 3179 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3185 | 4 | — | 0090-elements-2.js |
| resultText | 3189 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3200 | 40 | — | 0090-elements-2.js |
| supText | 3253 | 1 | — | 0090-elements-2.js |
| topApprox | 3255 | 13 | — | 0090-elements-2.js |
| resultLines | 3269 | 7 | — | 0090-elements-2.js |
| hasUnits | 3277 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3282 | 7 | — | 0090-elements-2.js |
| numberNodes | 3292 | 41 | — | 0090-elements-2.js |
| plainInto | 3334 | 13 | — | 0090-elements-2.js |
| groupText | 3353 | 14 | — | 0090-elements-2.js |
| mathWords | 3371 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3435 | 8 | — | 0090-elements-2.js |
| mjLoad | 3449 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3469 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3506 | 7 | — | 0090-elements-2.js |
| showResult | 3513 | 20 | — | 0090-elements-2.js |
| fitLines | 3535 | 27 | — | 0090-elements-2.js |
| mathResult | 3568 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3708 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3709 | 6 | — | 0090-elements-2.js |
| endsOpen | 3716 | 1 | — | 0090-elements-2.js |
| localMessage | 3717 | 13 | — | 0090-elements-2.js |
| sayable | 3738 | 1 | — | 0090-elements-2.js |
| POLE | 3739 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3740 | 1 | — | 0090-elements-2.js |
| typedCall | 3742 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3753 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3766 | 1 | — | 0100-giac-1.js |
| casKind | 3767 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3786 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3798 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3808 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3818 | 10 | — | 0100-giac-1.js |
| casHint | 3830 | 13 | — | 0100-giac-1.js |
| casLoad | 3846 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3850 | 9 | — | 0100-giac-1.js |
| casFailText | 3861 | 1 | — | 0100-giac-1.js |
| casPlain | 3868 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3869 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3874 | 6 | — | 0100-giac-1.js |
| casSame | 3881 | 5 | — | 0100-giac-1.js |
| casNum | 3902 | 6 | — | 0100-giac-1.js |
| casClose | 3910 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3915 | 1 | — | 0100-giac-1.js |
| listOf | 3916 | 1 | — | 0100-giac-1.js |
| casCheck | 3917 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4025 | 5 | — | 0100-giac-1.js |
| casDefinite | 4035 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4087 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4119 | 23 | — | 0100-giac-1.js |
| topSplit | 4143 | 9 | — | 0100-giac-1.js |
| casAngled | 4158 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4164 | 12 | — | 0100-giac-1.js |
| casTry | 4176 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4311 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4330 | 65 | — | 0100-giac-1.js |
| topArgs | 4396 | 10 | — | 0100-giac-1.js |
| engineForm | 4410 | 77 | — | 0100-giac-1.js |
| exactAgain | 4498 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4509 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4546 | 15 | — | 0100-giac-1.js |
| quantityName | 4561 | 1 | — | 0100-giac-1.js |
| dimText | 4563 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4575 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4580 | 25 | — | 0100-giac-1.js |
| showPreview | 4613 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4625 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4626 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4627 | 35 | — | 0100-giac-1.js |
| inchHint | 4665 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4676 | 1 | — | 0100-giac-1.js |
| symbolNote | 4677 | 12 | — | 0100-giac-1.js |
| inchNote | 4689 | 11 | — | 0100-giac-1.js |
| cutMessage | 4701 | 6 | — | 0100-giac-1.js |
| commit | 4720 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4732 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4980 | 1 | — | 0100-giac-1.js |
| keptStale | 4981 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4983 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4987 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4994 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5038 | 19 | — | 0100-giac-1.js |
| releaseKept | 5059 | 31 | kept | 0100-giac-1.js |
| keptCut | 5095 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5143 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5164 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5174 | 16 | — | 0100-giac-1.js |
| definitionMade | 5190 | 27 | — | 0100-giac-1.js |
| setInput | 5218 | 8 | — | 0100-giac-1.js |
| ansResolved | 5232 | 13 | — | 0110-giac-2.js |
| ansAgain | 5250 | 22 | ansLater | 0110-giac-2.js |
| announce | 5295 | 7 | — | 0110-giac-2.js |
| formBoxes | 5328 | 1 | — | 0110-giac-2.js |
| cfRow | 5330 | 1 | — | 0110-giac-2.js |
| cfCol | 5331 | 1 | — | 0110-giac-2.js |
| cfOp | 5332 | 1 | — | 0110-giac-2.js |
| cfBig | 5333 | 1 | — | 0110-giac-2.js |
| cfT | 5334 | 1 | — | 0110-giac-2.js |
| cfLbl | 5335 | 1 | — | 0110-giac-2.js |
| textWidth | 5435 | 1 | — | 0110-giac-2.js |
| cfTeX | 5437 | 1 | — | 0110-giac-2.js |
| renderTeX | 5438 | 4 | — | 0110-giac-2.js |
| scanBox | 5446 | 11 | — | 0110-giac-2.js |
| boxText | 5458 | 5 | — | 0110-giac-2.js |
| isName | 5463 | 1 | — | 0110-giac-2.js |
| asUnknown | 5466 | 5 | — | 0110-giac-2.js |
| formUnknown | 5474 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5476 | 9 | — | 0110-giac-2.js |
| formVar | 5486 | 5 | — | 0110-giac-2.js |
| formValue | 5491 | 10 | — | 0110-giac-2.js |
| eqNames | 5502 | 4 | — | 0110-giac-2.js |
| countEq | 5506 | 1 | — | 0110-giac-2.js |
| formProblems | 5508 | 36 | — | 0110-giac-2.js |
| formMissing | 5545 | 9 | — | 0110-giac-2.js |
| openForm | 5555 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5676 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5738 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5762 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5812 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5816 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5851 | 7 | — | 0110-giac-2.js |
| showCellPos | 5858 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5863 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5891 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5901 | 1 | — | 0110-giac-2.js |
| buildEquations | 5902 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5936 | 2 | — | 0110-giac-2.js |
| removeEquation | 5938 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5949 | 6 | — | 0110-giac-2.js |
| eqSide | 5956 | 5 | — | 0110-giac-2.js |
| solveExpr | 5961 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5975 | 4 | — | 0110-giac-2.js |
| closeForm | 5979 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5991 | 4 | — | 0110-giac-2.js |
| focusBox | 5998 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6007 | 11 | — | 0110-giac-2.js |
| formEnter | 6021 | 17 | — | 0110-giac-2.js |
| formChanged | 6038 | 63 | — | 0110-giac-2.js |
| revealResult | 6105 | 14 | — | 0110-giac-2.js |
| formInsert | 6120 | 17 | — | 0110-giac-2.js |
| formCalculate | 6137 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6162 | 8 | — | 0110-giac-2.js |
| formRestore | 6170 | 8 | — | 0110-giac-2.js |
| formRemember | 6179 | 19 | — | 0110-giac-2.js |
| keepDraft | 6201 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6206 | 5 | — | 0110-giac-2.js |
| formStep | 6212 | 14 | — | 0110-giac-2.js |
| formClear | 6226 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6237 | 23 | — | 0110-giac-2.js |
| matrixCells | 6261 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6271 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6284 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6301 | 6 | — | 0110-giac-2.js |
| pasteValue | 6309 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6317 | 10 | — | 0110-giac-2.js |
| pastedValues | 6328 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6339 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6394 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6402 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6428 | 27 | — | 0110-giac-2.js |
| parseBlock | 6455 | 17 | — | 0110-giac-2.js |
| formPaste | 6472 | 42 | — | 0110-giac-2.js |
| splitTop | 6516 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6527 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6570 | 8 | — | 0110-giac-2.js |
| hasX | 6584 | 1 | — | 0110-giac-2.js |
| hasVar | 6585 | 1 | — | 0110-giac-2.js |
| r6 | 6586 | 1 | — | 0110-giac-2.js |
| eqVars | 6587 | 4 | — | 0110-giac-2.js |
| formGraphable | 6591 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6611 | 11 | — | 0110-giac-2.js |
| around | 6622 | 1 | — | 0110-giac-2.js |
| pairText | 6623 | 1 | — | 0110-giac-2.js |
| formGraph | 6624 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6708 | 11 | — | 0120-giac-3.js |
| plotSystem | 6720 | 15 | — | 0120-giac-3.js |
| matrixRows | 6746 | 15 | — | 0120-giac-3.js |
| graphRoute | 6761 | 32 | — | 0120-giac-3.js |
| graphOf | 6793 | 23 | — | 0120-giac-3.js |
| graphLabel | 6817 | 2 | — | 0120-giac-3.js |
| plottable | 6824 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6833 | 1 | — | 0120-giac-3.js |
| beforeClose | 6835 | 4 | — | 0120-giac-3.js |
| selectBox | 6841 | 17 | — | 0120-giac-3.js |
| firstPart | 6860 | 5 | — | 0120-giac-3.js |
| lineRefs | 6872 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6873 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6895 | 16 | — | 0120-giac-3.js |
| insertText | 6914 | 7 | — | 0120-giac-3.js |
| wrapValue | 6921 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6935 | 7 | — | 0120-giac-3.js |
| roundHowText | 6943 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6949 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6974 | 4 | — | 0120-giac-3.js |
| halfUlp | 6979 | 5 | — | 0120-giac-3.js |
| applyUnc | 6986 | 9 | — | 0120-giac-3.js |
| settlePM | 6999 | 1 | — | 0120-giac-3.js |
| settleUnc | 7004 | 14 | — | 0120-giac-3.js |
| pmRight | 7036 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7037 | 1 | — | 0120-giac-3.js |
| lossKind | 7038 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7053 | 1 | — | 0120-giac-3.js |
| lossFound | 7056 | 17 | — | 0120-giac-3.js |
| settleLoss | 7075 | 31 | — | 0120-giac-3.js |
| lossPreview | 7108 | 6 | — | 0120-giac-3.js |
| decParts | 7115 | 6 | — | 0120-giac-3.js |
| sigDigits | 7122 | 1 | — | 0120-giac-3.js |
| roundSig | 7124 | 12 | — | 0120-giac-3.js |
| decAgree | 7137 | 7 | — | 0120-giac-3.js |
| curPrecision | 7145 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7149 | 1 | — | 0120-giac-3.js |
| ansBack | 7165 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7179 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7181 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7185 | 5 | — | 0120-giac-3.js |
| refApprox | 7191 | 10 | — | 0120-giac-3.js |
| refineRefs | 7205 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7236 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7248 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7254 | 4 | — | 0120-giac-3.js |
| insertResult | 7259 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7293 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7302 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7304 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7310 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7311 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7319 | 1 | — | 0120-giac-3.js |
| renderHistory | 7327 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7366 | 4 | — | 0120-giac-3.js |
| drawOlder | 7370 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7385 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7389 | 12 | — | 0120-giac-3.js |
| historyItem | 7402 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7456 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7482 | 16 | — | 0120-giac-3.js |
| oneItems | 7503 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7504 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7505 | 11 | — | 0120-giac-3.js |
| oneLines | 7516 | 14 | — | 0120-giac-3.js |
| edgeFade | 7532 | 6 | — | 0120-giac-3.js |
| fadeSel | 7542 | 1 | — | 0120-giac-3.js |
| fadesIn | 7543 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7556 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7565 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7591 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7642 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7643 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7651 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7683 | 89 | — | 0120-giac-3.js |
| functionOfX | 7775 | 8 | — | 0120-giac-3.js |
| outerParens | 7784 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7803 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7862 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7872 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7882 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7895 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7899 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7911 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7922 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7925 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7945 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7951 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7952 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7959 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7986 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8006 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8116 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8158 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8347 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8412 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8444 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8464 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9576 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9588 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9611 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9614 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9618 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9635 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9636 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9648 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9659 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9721 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9760 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9873 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9915 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9922 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9923 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9936 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9937 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9938 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9944 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9970 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9978 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10044 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10086 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10095 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10104 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10113 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10123 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10137 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10153 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10158 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10170 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10171 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10172 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10173 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10177 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10180 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10188 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10189 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10201 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10202 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10204 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10232 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10247 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10248 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10258 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10271 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10305 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10317 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10409 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10418 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10435 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10444 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10465 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10471 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10492 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10498 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10508 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10523 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10555 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10560 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10597 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10610 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10654 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10721 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10729 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10749 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10754 | 14 | — | 0160-examples.js |
| runStarter | 10768 | 6 | nextOpts | 0160-examples.js |
| useExample | 10916 | 5 | — | 0160-examples.js |
| openExamples | 10921 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10955 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10990 | 7 | — | 0170-catalogs.js |
| catName | 11034 | 1 | — | 0170-catalogs.js |
| openCatalog | 11169 | 73 | — | 0170-catalogs.js |
| catalogRow | 11242 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11275 | 11 | — | 0170-catalogs.js |
| useItem | 11286 | 5 | — | 0170-catalogs.js |
| unitText | 11328 | 5 | — | 0170-catalogs.js |
| loadSugData | 11333 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11340 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11368 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11379 | 15 | — | 0170-catalogs.js |
| unitsIn | 11396 | 14 | — | 0170-catalogs.js |
| unitNote | 11410 | 1 | — | 0170-catalogs.js |
| conversionChips | 11412 | 13 | — | 0170-catalogs.js |
| nameChips | 11427 | 38 | — | 0170-catalogs.js |
| unitCategory | 11466 | 4 | — | 0170-catalogs.js |
| showSuggest | 11470 | 11 | — | 0170-catalogs.js |
| applySuggest | 11482 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11502 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11542 | 62 | — | 0170-catalogs.js |
| argContext | 11609 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11627 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11662 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11690 | 1 | — | 0180-plot.js |
| topParts | 11692 | 12 | — | 0180-plot.js |
| topEquals | 11705 | 9 | — | 0180-plot.js |
| lineItems | 11717 | 28 | — | 0180-plot.js |
| equal2dKey | 11749 | 1 | — | 0180-plot.js |
| equal2dFor | 11750 | 9 | — | 0180-plot.js |
| plotItems | 11759 | 7 | — | 0180-plot.js |
| boxKind | 11767 | 1 | — | 0180-plot.js |
| tRange | 11769 | 1 | — | 0180-plot.js |
| sampleCurve | 11771 | 27 | — | 0180-plot.js |
| marchCells | 11800 | 48 | — | 0180-plot.js |
| gridAxis | 11848 | 1 | — | 0180-plot.js |
| computeImplicit | 11850 | 45 | — | 0180-plot.js |
| implicitWindow | 11896 | 8 | — | 0180-plot.js |
| shownExpr | 11907 | 1 | — | 0180-plot.js |
| setItems | 11908 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11945 | 1 | — | 0190-sliders.js |
| sliderLetters | 11947 | 13 | — | 0190-sliders.js |
| withSliders | 11961 | 4 | — | 0190-sliders.js |
| sliderOf | 11968 | 9 | — | 0190-sliders.js |
| sliderSet | 11977 | 5 | — | 0190-sliders.js |
| sliderNum | 11983 | 5 | — | 0190-sliders.js |
| sliderValues | 11988 | 5 | — | 0190-sliders.js |
| sliderShown | 11993 | 1 | — | 0190-sliders.js |
| sliderBox | 11996 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12122 | 22 | — | 0190-sliders.js |
| sliderGif | 12146 | 39 | — | 0190-sliders.js |
| frameWithBand | 12186 | 12 | — | 0190-sliders.js |
| closedCurve | 12200 | 6 | — | 0190-sliders.js |
| selfCrossings | 12212 | 35 | — | 0190-sliders.js |
| crossesItself | 12247 | 38 | — | 0190-sliders.js |
| overlapShare | 12288 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12324 | 1 | — | 0190-sliders.js |
| curveValue | 12325 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12339 | 23 | — | 0190-sliders.js |
| computeCurves | 12362 | 9 | — | 0190-sliders.js |
| curvesBox | 12372 | 8 | — | 0190-sliders.js |
| drawCurves | 12380 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12400 | 10 | — | 0190-sliders.js |
| openPlot | 12410 | 174 | — | 0190-sliders.js |
| openPlotWith | 12592 | 30 | — | 0190-sliders.js |
| askEngine | 12628 | 4 | — | 0190-sliders.js |
| numValue | 12636 | 4 | — | 0190-sliders.js |
| exactText | 12641 | 4 | — | 0190-sliders.js |
| applyPending | 12646 | 35 | — | 0190-sliders.js |
| compute | 12681 | 84 | — | 0190-sliders.js |
| autoView | 12765 | 50 | — | 0190-sliders.js |
| ctlRoom | 12816 | 4 | — | 0190-sliders.js |
| withoutRoom | 12821 | 5 | — | 0190-sliders.js |
| gifRoom | 12827 | 5 | — | 0190-sliders.js |
| niceStep | 12832 | 6 | — | 0190-sliders.js |
| engineNum | 12839 | 3 | — | 0190-sliders.js |
| fmt | 12843 | 7 | — | 0190-sliders.js |
| gridValues | 12852 | 8 | — | 0190-sliders.js |
| viewOk | 12861 | 4 | — | 0190-sliders.js |
| draw | 12865 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12976 | 27 | — | 0190-sliders.js |
| shortValue | 13005 | 10 | — | 0190-sliders.js |
| zoom | 13015 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13046 | 134 | — | 0190-sliders.js |
| showPoint | 13180 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13206 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13252 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13253 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13258 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13274 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13278 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13279 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13294 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13320 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13327 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13342 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13387 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13390 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13399 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13410 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13421 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13432 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13456 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13469 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13490 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13504 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13523 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13541 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13543 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13556 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13583 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13585 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13590 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13611 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13613 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13632 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13655 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13661 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13668 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13687 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13713 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13725 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13738 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13745 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13746 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13748 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13749 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13755 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13772 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13799 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13866 | 56 | — | 0230-area.js |
| syncAreaBox | 13923 | 8 | — | 0230-area.js |
| setAreaOpen | 13933 | 11 | — | 0230-area.js |
| revToggled | 13946 | 11 | — | 0230-area.js |
| revFailed | 13965 | 6 | — | 0230-area.js |
| revLit | 13971 | 1 | — | 0230-area.js |
| revTo3d | 13972 | 25 | — | 0230-area.js |
| revHint | 13999 | 5 | — | 0230-area.js |
| revReady | 14006 | 7 | — | 0230-area.js |
| buildShapes | 14017 | 27 | — | 0230-area.js |
| buildShapes2d | 14044 | 1 | — | 0230-area.js |
| drawShape2d | 14047 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14058 | 19 | — | 0230-area.js |
| areaG | 14077 | 1 | — | 0230-area.js |
| areaTyped | 14081 | 1 | — | 0230-area.js |
| areaPairChanged | 14082 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14149 | 16 | — | 0230-area.js |
| findCrossings | 14167 | 32 | — | 0230-area.js |
| niceNumber | 14201 | 14 | — | 0230-area.js |
| short | 14215 | 1 | — | 0230-area.js |
| numberPart | 14217 | 4 | — | 0230-area.js |
| splitRoots | 14222 | 8 | — | 0230-area.js |
| computeArea | 14233 | 9 | — | 0230-area.js |
| areaKey | 14243 | 4 | — | 0230-area.js |
| showAreaMode | 14247 | 7 | — | 0230-area.js |
| setAreaMode | 14254 | 11 | — | 0230-area.js |
| revealArea | 14266 | 9 | — | 0230-area.js |
| computeAreaOnly | 14276 | 72 | — | 0230-area.js |
| numberPartVec | 14348 | 1 | — | 0230-area.js |
| seriesY | 14351 | 11 | — | 0230-area.js |
| drawArea | 14362 | 88 | — | 0230-area.js |
| fmtK | 14451 | 5 | — | 0230-area.js |
| revState | 14457 | 4 | — | 0230-area.js |
| revUndoable | 14461 | 12 | — | 0230-area.js |
| revRestore | 14473 | 7 | — | 0230-area.js |
| revOpen | 14481 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14500 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14501 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14503 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14506 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14515 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14518 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14530 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14564 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14571 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14579 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14599 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14609 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14613 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14668 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14670 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14808 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14835 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14914 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15056 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15088 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15101 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15117 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15118 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15120 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15132 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15145 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15152 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15156 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15167 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15373 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15390 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15556 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15574 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15577 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15601 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15621 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15628 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15653 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15666 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15732 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15845 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15880 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15893 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15922 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15944 | 1 | — | 0260-volume.js |
| shapeTo3d | 15946 | 7 | — | 0260-volume.js |
| buildVolume3d | 15953 | 141 | — | 0260-volume.js |
| volumeAuto | 16096 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16108 | 5 | — | 0260-volume.js |
| drawSphere | 16115 | 25 | — | 0260-volume.js |
| clearVolume | 16141 | 8 | — | 0260-volume.js |
| setVolumeShade | 16151 | 14 | — | 0260-volume.js |
| solidNow | 16173 | 7 | — | 0260-volume.js |
| showSolidValues | 16180 | 17 | — | 0260-volume.js |
| solidRefresh | 16198 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16203 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16210 | 30 | — | 0260-volume.js |
| volumeSetup | 16241 | 10 | — | 0260-volume.js |
| realRegion | 16261 | 9 | — | 0260-volume.js |
| findRealRegion | 16270 | 58 | — | 0260-volume.js |
| signChanges | 16329 | 9 | — | 0260-volume.js |
| polar | 16338 | 1 | — | 0260-volume.js |
| regionExpr | 16341 | 6 | — | 0260-volume.js |
| regionNumeric | 16349 | 10 | — | 0260-volume.js |
| regionDigits | 16360 | 1 | — | 0260-volume.js |
| regionExact | 16366 | 1 | — | 0260-volume.js |
| regionIntegral | 16369 | 9 | — | 0260-volume.js |
| aboutValue | 16379 | 1 | — | 0260-volume.js |
| computeVolume | 16382 | 32 | — | 0260-volume.js |
| encOffer | 16417 | 9 | — | 0260-volume.js |
| computeSurface | 16428 | 64 | — | 0260-volume.js |
| encD | 16515 | 1 | — | 0260-volume.js |
| encGrid | 16517 | 5 | — | 0260-volume.js |
| encParts | 16523 | 22 | — | 0260-volume.js |
| encEdge | 16547 | 14 | — | 0260-volume.js |
| nearSimples | 16562 | 12 | — | 0260-volume.js |
| nearSimple | 16574 | 1 | — | 0260-volume.js |
| shiftSq | 16576 | 1 | — | 0260-volume.js |
| encValues | 16578 | 1 | — | 0260-volume.js |
| encRound | 16580 | 39 | — | 0260-volume.js |
| encRect | 16621 | 33 | — | 0260-volume.js |
| encSum | 16656 | 28 | — | 0260-volume.js |
| encNumeric | 16686 | 6 | — | 0260-volume.js |
| encText | 16693 | 12 | — | 0260-volume.js |
| encExpr | 16707 | 13 | — | 0260-volume.js |
| encIntegral | 16722 | 20 | — | 0260-volume.js |
| encRegion | 16745 | 34 | — | 0260-volume.js |
| computeEnclosed | 16780 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16869 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16870 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16884 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16901 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16903 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17002 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17074 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17091 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17091 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17093 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17100 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17115 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17123 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17129 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17163 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17173 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17184 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17268 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17274 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17292 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17365 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17367 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17376 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17401 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17432 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17498 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17518 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17531 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17542 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17543 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17549 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17599 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17600 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17606 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17630 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17639 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17670 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17677 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17680 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17687 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17705 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17709 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17724 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17729 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17730 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17905 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17918 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17968 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17976 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17992 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18026 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18044 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18045 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18052 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18058 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18070 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18075 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18090 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18109 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18130 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18180 | 10 | — | 0290-3d-plot-1.js |
| labText | 18191 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18194 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18195 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18206 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18221 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18226 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18245 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18260 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18289 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18291 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18293 | 1 | — | 0290-3d-plot-1.js |
| digits | 18295 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18305 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18309 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18316 | 29 | — | 0290-3d-plot-1.js |
| digText | 18346 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18355 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18357 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18359 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18363 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18375 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18455 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18464 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18480 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18487 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18651 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18678 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18707 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18728 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18740 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18753 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18766 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18826 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18829 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18858 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18936 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18967 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19009 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19055 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19062 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19068 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19077 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19082 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19088 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19089 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19090 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19094 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19095 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19096 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19104 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19156 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19180 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19237 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19267 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19298 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19322 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19329 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19384 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19391 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19602 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19621 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19664 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19667 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19668 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19670 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19674 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19680 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19795 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19843 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19863 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 19998 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20011 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20068 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20189 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20354 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20397 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20597 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20618 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20620 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20631 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20650 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20681 | 1 | — | 0310-3d-plot-3.js |
| pp | 20683 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20686 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20693 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20703 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20710 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20748 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20788 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20796 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20803 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20833 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20835 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20842 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20859 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20873 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20948 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21063 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21133 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21162 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21215 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21240 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21299 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21311 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21563 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21567 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22350 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22363 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22384 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22415 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22635 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22636 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22638 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22647 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22648 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22650 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22653 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22654 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22660 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22671 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22672 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22685 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22718 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22730 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22750 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22773 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22797 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22818 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22833 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22853 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22878 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22888 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22911 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22940 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23462 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23468 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23470 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23489 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23547 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23551 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23557 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23565 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23577 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23777 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23780 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23783 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23784 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23785 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23811 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23818 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23830 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23839 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23859 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23882 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23888 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23892 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23911 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23949 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23993 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24027 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24029 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24030 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24036 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24038 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24050 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24063 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24075 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24086 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24105 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24118 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24140 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24147 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24159 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24164 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24209 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24237 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24252 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24289 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24357 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24566 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24591 | 14 | — | 0380-user-definitions.js |
| noteNames | 24606 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24618 | 20 | — | 0380-user-definitions.js |
| openDefs | 24638 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24787 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24795 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24813 | 9 | — | 0390-exchange-rates.js |
| openRates | 24822 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24856 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24863 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24874 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24884 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24919 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24934 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24945 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24956 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24966 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25002 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25015 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25022 | 12 | — | 0400-history-search-selection.js |
| selMore | 25034 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25064 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25069 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25080 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25084 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25097 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25102 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25127 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25152 | 12 | — | 0410-memory-keys.js |
| showMemory | 25164 | 4 | — | 0410-memory-keys.js |
| memOp | 25168 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25218 | 6 | — | 0420-what-is-new.js |
| NEWS | 25227 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 25237 | 5 | — | 0420-what-is-new.js |
| closeNews | 25244 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25245 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25280 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25303 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25304 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25307 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25318 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25320 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25349 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25359 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25364 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25373 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25423 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25425 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25441 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25450 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25458 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25470 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25485 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25492 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25508 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25511 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25517 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25526 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25536 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25547 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25570 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25591 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25592 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25606 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25612 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25618 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25633 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25733 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25761 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25767 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25776 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25785 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25790 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25795 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25796 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25797 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25806 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25811 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25822 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25829 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25853 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25856 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25873 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 25904 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25909 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25912 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25915 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25919 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25930 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25949 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26164 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26182 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26184 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26192 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26195 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26204 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26211 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26218 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26246 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26247 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26251 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26263 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26277 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26339 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26368 | 69 | — | 0440-everyday-calculations.js |
| splitExact | 26445 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26458 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26491 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26554 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26556 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26592 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26599 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26601 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26602 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26603 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26605 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26606 | 1 | — | 0445-everyday-calculations-2.js |
| boxDec | 26610 | 4 | — | 0445-everyday-calculations-2.js |
| decExpr | 26616 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26620 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26620 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26622 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26623 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26624 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26626 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26628 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26641 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26647 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26650 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26651 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26655 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 26714 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26724 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26734 | 89 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26829 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26903 | 45 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26950 | 70 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27021 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27061 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27066 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27072 | 51 | — | 0445-everyday-calculations-2.js |
| eraOf | 27127 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27134 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27136 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27156 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27157 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27158 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27160 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27163 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27164 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27210 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27225 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27229 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27235 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27241 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27287 | 1 | — | 0450-conversion.js |
| fuelFrom | 27288 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27291 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27310 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27312 | 5 | — | 0460-statistics-1.js |
| statNum | 27318 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27333 | 5 | — | 0460-statistics-1.js |
| statVal | 27342 | 4 | — | 0460-statistics-1.js |
| statPlain | 27353 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27374 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27386 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27397 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27410 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27417 | 4 | — | 0460-statistics-1.js |
| statMedian | 27427 | 1 | — | 0460-statistics-1.js |
| statSum | 27431 | 5 | — | 0460-statistics-1.js |
| statOne | 27437 | 17 | — | 0460-statistics-1.js |
| allSame | 27457 | 1 | — | 0460-statistics-1.js |
| statLine | 27460 | 17 | — | 0460-statistics-1.js |
| statR2 | 27479 | 10 | — | 0460-statistics-1.js |
| statModels | 27490 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27609 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27619 | 14 | — | 0460-statistics-1.js |
| slipKey | 27661 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27663 | 155 | — | 0460-statistics-1.js |
| importDecode | 27833 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27850 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27871 | 7 | — | 0460-statistics-1.js |
| importParse | 27879 | 33 | — | 0460-statistics-1.js |
| importFailText | 27912 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27923 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27938 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28013 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28038 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28044 | 2 | — | 0460-statistics-1.js |
| noteWord | 28047 | 1 | — | 0460-statistics-1.js |
| noteUses | 28049 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28058 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28709 | 9 | — | 0460-statistics-1.js |
| DISTS | 28719 | 7 | — | 0460-statistics-1.js |
| distCheck | 28728 | 7 | — | 0460-statistics-1.js |
| distPdf | 28736 | 14 | — | 0460-statistics-1.js |
| distMoments | 28751 | 7 | — | 0470-statistics-2.js |
| distRange | 28758 | 8 | — | 0470-statistics-2.js |
| distExpr | 28772 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28789 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28832 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28860 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28876 | 8 | — | 0470-statistics-2.js |
| tickNum | 28884 | 1 | — | 0470-statistics-2.js |
| binStep | 28888 | 10 | — | 0470-statistics-2.js |
| statPoly | 28899 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28920 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28922 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28923 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29623 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29986 | 1 | — | 0480-tools-1.js |
| toolMatches | 29987 | 6 | — | 0480-tools-1.js |
| toolTexts | 29998 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30011 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30020 | 4 | — | 0480-tools-1.js |
| toolMoment | 30029 | 1 | — | 0480-tools-1.js |
| toolCopy | 30030 | 1 | — | 0480-tools-1.js |
| toolKeep | 30031 | 1 | — | 0480-tools-1.js |
| toolMemo | 30033 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30034 | 1 | — | 0480-tools-1.js |
| itApi | 30035 | 8 | — | 0480-tools-1.js |
| loadCAD | 30044 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30050 | 4 | — | 0480-tools-1.js |
| cadApi | 30054 | 12 | — | 0480-tools-1.js |
| openCAD | 30066 | 4 | — | 0480-tools-1.js |
| pickCad | 30072 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30097 | 8 | — | 0480-tools-1.js |
| cadArrived | 30105 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30132 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30135 | 4 | — | 0480-tools-1.js |
| arApi | 30141 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30148 | 3 | — | 0480-tools-1.js |
| loadTech | 30154 | 4 | — | 0480-tools-1.js |
| jsonOf | 30158 | 1 | — | 0480-tools-1.js |
| techApi | 30159 | 23 | — | 0480-tools-1.js |
| openTech | 30182 | 3 | — | 0480-tools-1.js |
| addToolLine | 30187 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30198 | 1 | — | 0480-tools-1.js |
| itKindOf | 30203 | 10 | — | 0480-tools-1.js |
| itWork | 30213 | 4 | — | 0480-tools-1.js |
| itPreview | 30218 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30226 | 6 | — | 0480-tools-1.js |
| updateItBand | 30235 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30251 | 3 | — | 0480-tools-1.js |
| useTool | 30254 | 11 | — | 0480-tools-1.js |
| toolRow | 30265 | 5 | — | 0480-tools-1.js |
| openTools | 30270 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30313 | 2 | — | 0480-tools-1.js |
| PV | 30316 | 23 | — | 0480-tools-1.js |
| PHYS | 30341 | 144 | — | 0480-tools-1.js |
| sigDigits | 30486 | 8 | — | 0480-tools-1.js |
| sigRound | 30496 | 13 | — | 0480-tools-1.js |
| unitShow | 30510 | 1 | — | 0480-tools-1.js |
| supNum | 30511 | 1 | — | 0480-tools-1.js |
| unitDim | 30514 | 8 | — | 0480-tools-1.js |
| physValue | 30524 | 11 | — | 0480-tools-1.js |
| physParse | 30536 | 6 | — | 0480-tools-1.js |
| physSolve | 30543 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30583 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30780 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30781 | 1 | — | 0480-tools-1.js |
| prRng | 30784 | 5 | — | 0480-tools-1.js |
| prGcd | 30789 | 1 | — | 0480-tools-1.js |
| prQ | 30790 | 1 | — | 0480-tools-1.js |
| prQtext | 30791 | 1 | — | 0480-tools-1.js |
| prPoly | 30794 | 9 | — | 0480-tools-1.js |
| prMake | 30804 | 75 | — | 0480-tools-1.js |
| prSteps | 30880 | 1 | — | 0480-tools-1.js |
| prAsk | 30881 | 6 | — | 0480-tools-1.js |
| prAnswer | 30888 | 8 | — | 0480-tools-1.js |
| prParts | 30897 | 7 | — | 0480-tools-1.js |
| prJudge | 30905 | 23 | — | 0480-tools-1.js |
| prHint | 30929 | 11 | — | 0480-tools-1.js |
| prRedo | 30940 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30941 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30942 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30946 | 2 | — | 0480-tools-1.js |
| prIsIT | 30948 | 1 | — | 0480-tools-1.js |
| prSub | 30949 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30950 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30951 | 76 | — | 0480-tools-1.js |
| prAskIT | 31027 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31053 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31065 | 18 | — | 0480-tools-1.js |
| prHintIT | 31084 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31112 | 32 | — | 0480-tools-1.js |
| itGoName | 31260 | 6 | — | 0490-tools-2.js |
| itGo | 31266 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31271 | 23 | — | 0490-tools-2.js |
| openITIndex | 31294 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31308 | 13 | — | 0490-tools-2.js |
| prPrint | 31321 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31331 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31441 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31525 | 1 | — | 0490-tools-2.js |
| cardOf | 31534 | 1 | — | 0490-tools-2.js |
| levelName | 31535 | 1 | — | 0490-tools-2.js |
| openLearn | 31536 | 29 | — | 0490-tools-2.js |
| cardGraph | 31566 | 34 | — | 0490-tools-2.js |
| cardExample | 31601 | 18 | — | 0490-tools-2.js |
| cardSection | 31619 | 1 | — | 0490-tools-2.js |
| openCard | 31621 | 34 | — | 0490-tools-2.js |
| autoArgs | 31656 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31666 | 27 | — | 0490-tools-2.js |
| keyWhere | 31697 | 8 | — | 0490-tools-2.js |
| howShown | 31705 | 1 | — | 0490-tools-2.js |
| howGo | 31706 | 1 | — | 0490-tools-2.js |
| howRow | 31707 | 9 | — | 0490-tools-2.js |
| cardForLine | 31717 | 24 | — | 0490-tools-2.js |
| cardKeys | 31742 | 1 | — | 0490-tools-2.js |
| cardHow | 31747 | 7 | — | 0490-tools-2.js |
| lsE | 31755 | 1 | — | 0490-tools-2.js |
| lsS | 31756 | 1 | — | 0490-tools-2.js |
| lessonFill | 31767 | 10 | — | 0490-tools-2.js |
| prHow | 31778 | 1 | — | 0490-tools-2.js |
| unitSheet | 31781 | 10 | — | 0490-tools-2.js |
| newestLine | 31794 | 1 | — | 0490-tools-2.js |
| openToolId | 31795 | 1 | — | 0490-tools-2.js |
| open3dTry | 31796 | 7 | — | 0490-tools-2.js |
| needLine | 31803 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31804 | 36 | — | 0490-tools-2.js |
| openAppCard | 31840 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31859 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31864 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31872 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31884 | 8 | — | 0500-lists.js |
| openLists | 31892 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31902 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31955 | 2 | — | 0510-result-actions.js |
| copyActs | 31957 | 1 | — | 0510-result-actions.js |
| valueSheet | 31958 | 6 | — | 0510-result-actions.js |
| resultSheet | 31966 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31980 | 7 | — | 0510-result-actions.js |
| keepResult | 31992 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32149 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32347 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32380 | 10 | — | 0520-settings.js |
| fitBar | 32394 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32405 | 10 | — | 0520-settings.js |
| precisionSheet | 32416 | 14 | — | 0520-settings.js |
| cycle | 32430 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32456 | 5 | — | 0530-about.js |
| shareApp | 32462 | 6 | — | 0530-about.js |
| sendFeedback | 32470 | 9 | — | 0530-about.js |
| openAbout | 32479 | 51 | — | 0530-about.js |
| loadLicenses | 32531 | 10 | — | 0530-about.js |
| openLicenses | 32541 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32574 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32611 | 5 | — | 0540-pro.js |
| openTerms | 32619 | 1 | — | 0540-pro.js |
| cautionLine | 32625 | 4 | — | 0540-pro.js |
| joinSentences | 32630 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32635 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32647 | 1 | — | 0540-pro.js |
| PRO_LINE | 32649 | 24 | — | 0540-pro.js |
| PRO_INFO | 32674 | 32 | — | 0540-pro.js |
| proFeatures | 32710 | 7 | — | 0540-pro.js |
| proIco | 32740 | 6 | — | 0540-pro.js |
| freeFeatures | 32747 | 6 | — | 0540-pro.js |
| openPro | 32753 | 7 | — | 0540-pro.js |
| proStrip | 32764 | 18 | — | 0540-pro.js |
| fillPro | 32782 | 78 | — | 0540-pro.js |
| buyPro | 32860 | 4 | — | 0540-pro.js |
| restorePro | 32864 | 5 | — | 0540-pro.js |
| proChanged | 32870 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32886 | 30 | — | 0550-export.js |
| plainNumber | 32917 | 5 | — | 0550-export.js |
| clearHistImport | 32930 | 4 | histImport | 0550-export.js |
| importHistory | 32934 | 6 | histImport | 0550-export.js |
| fitFormOk | 32954 | 1 | — | 0550-export.js |
| histArith | 32955 | 15 | — | 0550-export.js |
| histValueOk | 32970 | 1 | — | 0550-export.js |
| histDec | 32978 | 1 | — | 0550-export.js |
| histKindCell | 32984 | 1 | — | 0550-export.js |
| histSolFits | 32990 | 7 | — | 0550-export.js |
| histValueFits | 33000 | 13 | — | 0550-export.js |
| histToolFromFile | 33017 | 15 | — | 0550-export.js |
| histKeyExpr | 33033 | 1 | — | 0550-export.js |
| histFromComma | 33035 | 7 | — | 0550-export.js |
| histFromFile | 33046 | 6 | — | 0550-export.js |
| histExprFromFile | 33055 | 4 | — | 0550-export.js |
| histMinute | 33061 | 1 | — | 0550-export.js |
| histFileSame | 33074 | 21 | — | 0550-export.js |
| histAnswerKey | 33098 | 6 | — | 0550-export.js |
| histSameLine | 33104 | 7 | — | 0550-export.js |
| renumberRead | 33115 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33128 | 6 | — | 0550-export.js |
| parseHistoryFile | 33135 | 66 | — | 0550-export.js |
| histCsvKey | 33208 | 1 | — | 0550-export.js |
| readHistoryFile | 33217 | 66 | histPinned | 0550-export.js |
| historyFileText | 33287 | 1 | — | 0550-export.js |
| exportHistory | 33290 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33321 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33326 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33334 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33344 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33350 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33359 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33377 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33407 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33430 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33437 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33472 | 7 | — | 0570-back-pause.js |
| resetKeys | 33483 | 14 | — | 0570-back-pause.js |
| resetSheet | 33497 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33522 | 12 | — | 0570-back-pause.js |
| undoReady | 33536 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33540 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33542 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33545 | 7 | — | 0570-back-pause.js |
| resetAll | 33552 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33582 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33588 | 10 | — | 0570-back-pause.js |
| resetUndo | 33598 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33658 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33667 | 9 | — | 0570-back-pause.js |
| plainObj | 33676 | 1 | — | 0570-back-pause.js |
| nameOk | 33678 | 1 | — | 0570-back-pause.js |
| textOk | 33679 | 1 | — | 0570-back-pause.js |
| defVarOk | 33680 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33681 | 1 | — | 0570-back-pause.js |
| backupValue | 33683 | 38 | — | 0570-back-pause.js |
| backupCheck | 33724 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33773 | 4 | — | 0570-back-pause.js |
| utf8Size | 33798 | 10 | — | 0570-back-pause.js |
| megabytes | 33808 | 1 | — | 0570-back-pause.js |
| groupedInt | 33809 | 1 | — | 0570-back-pause.js |
| backupOver | 33811 | 35 | — | 0570-back-pause.js |
| backupData | 33847 | 23 | — | 0570-back-pause.js |
| backupExport | 33870 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33907 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33921 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33939 | 13 | — | 0570-back-pause.js |
| backupArrived | 33953 | 7 | — | 0570-back-pause.js |
| backupSheet | 33961 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33987 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34036 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34037 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34070 | 3 | — | 0580-boot.js |
| activeSkin | 34073 | 1 | — | 0580-boot.js |
| skinFace | 34075 | 6 | — | 0580-boot.js |
| openSettingAt | 34082 | 8 | — | 0580-boot.js |
| openThemes | 34091 | 5 | — | 0580-boot.js |
| closeSkinTip | 34101 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34102 | 21 | skinTip | 0580-boot.js |
| tellBars | 34126 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34136 | 7 | — | 0580-boot.js |
| addKeyHint | 34144 | 4 | — | 0580-boot.js |
| syncKeyHints | 34148 | 6 | — | 0580-boot.js |
| fitKeyHints | 34156 | 13 | — | 0580-boot.js |
| applyTheme | 34170 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34201 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34225 | 20 | — | 0580-boot.js |
| chooseLanguage | 34248 | 5 | — | 0580-boot.js |
| langAutoLabel | 34254 | 5 | — | 0580-boot.js |
| langAutoNote | 34259 | 1 | — | 0580-boot.js |
| setLanguage | 34260 | 25 | — | 0580-boot.js |
| boot | 34309 | 28 | — | 0580-boot.js |
| startupMark | 34342 | 8 | — | 0580-boot.js |
| startEngine | 34350 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
