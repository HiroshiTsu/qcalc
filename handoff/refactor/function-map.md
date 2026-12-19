# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,291、ページの関数の一番上の関数 1,493、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21564 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28812 | 695 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 27950 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22937 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21308 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4729 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25895 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24329 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15164 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32033 | 198 | settings | 0520-settings.js |
| liquidPaint | 20394 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 8155 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30467 | 189 | tools | 0480-tools-1.js |
| openProfileTool | 23556 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| surfacePaint | 19388 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12407 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17727 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15387 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18484 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20186 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29507 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27555 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24606 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30225 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15950 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14911 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14667 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13043 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19860 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4173 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10414 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1304 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2252 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26125 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1203 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9886 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1311 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1758 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1993 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24780 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7323 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2217 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24886 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27828 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1308 | 43 | 2 | keepLine, releaseKept |
| histSel | 1284 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1313 | 7 | 2 | liveCell, liveCellOff |
| page | 1593 | 7 | 2 | setPage, settingsChanged |
| sugData | 11299 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33919 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1284 | 4 | 2 | closeNews, showNews |
| fromBand | 1314 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 446 | 3 | 2 | ansAgain, ansBack |
| committing | 4706 | 3 | 2 | commit, commitWork |
| skinTip | 33984 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1284 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1313 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1384 | 2 | 2 | autoFold, foldKeys |
| stopping | 4706 | 2 | 2 | commit, commitWork |
| refitT | 567 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 629 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1284 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1312 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4706 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10745 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11299 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11299 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32811 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 25417 | 4 | 1 | digitsMark |
| histReveal | 1317 | 3 | 1 | revealHistLine |
| pinch | 1444 | 3 | 1 | bindPinch |
| olderJob | 7323 | 3 | 1 | renderHistory |
| engineName | 32330 | 3 | 1 | startEngine |
| toastTimer | 287 | 2 | 1 | toast |
| ansFromPage | 456 | 2 | 1 | setAnsFromPage |
| memory | 1286 | 2 | 1 | memOp |
| liveRes | 1312 | 2 | 1 | showPreview |
| progEl | 1930 | 2 | 1 | progBand |
| previewTimer | 2772 | 2 | 1 | exprChanged |
| busyTimer | 4706 | 2 | 1 | commitWork |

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
| isMisplaced | 3705 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3706 | 6 | — | 0090-elements-2.js |
| endsOpen | 3713 | 1 | — | 0090-elements-2.js |
| localMessage | 3714 | 13 | — | 0090-elements-2.js |
| sayable | 3735 | 1 | — | 0090-elements-2.js |
| POLE | 3736 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3737 | 1 | — | 0090-elements-2.js |
| typedCall | 3739 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3750 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3763 | 1 | — | 0100-giac-1.js |
| casKind | 3764 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3783 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3795 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3805 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3815 | 10 | — | 0100-giac-1.js |
| casHint | 3827 | 13 | — | 0100-giac-1.js |
| casLoad | 3843 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3847 | 9 | — | 0100-giac-1.js |
| casFailText | 3858 | 1 | — | 0100-giac-1.js |
| casPlain | 3865 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3866 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3871 | 6 | — | 0100-giac-1.js |
| casSame | 3878 | 5 | — | 0100-giac-1.js |
| casNum | 3899 | 6 | — | 0100-giac-1.js |
| casClose | 3907 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3912 | 1 | — | 0100-giac-1.js |
| listOf | 3913 | 1 | — | 0100-giac-1.js |
| casCheck | 3914 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4022 | 5 | — | 0100-giac-1.js |
| casDefinite | 4032 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4084 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4116 | 23 | — | 0100-giac-1.js |
| topSplit | 4140 | 9 | — | 0100-giac-1.js |
| casAngled | 4155 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4161 | 12 | — | 0100-giac-1.js |
| casTry | 4173 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4308 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4327 | 65 | — | 0100-giac-1.js |
| topArgs | 4393 | 10 | — | 0100-giac-1.js |
| engineForm | 4407 | 77 | — | 0100-giac-1.js |
| exactAgain | 4495 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4506 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4543 | 15 | — | 0100-giac-1.js |
| quantityName | 4558 | 1 | — | 0100-giac-1.js |
| dimText | 4560 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4572 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4577 | 25 | — | 0100-giac-1.js |
| showPreview | 4610 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4622 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4623 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4624 | 35 | — | 0100-giac-1.js |
| inchHint | 4662 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4673 | 1 | — | 0100-giac-1.js |
| symbolNote | 4674 | 12 | — | 0100-giac-1.js |
| inchNote | 4686 | 11 | — | 0100-giac-1.js |
| cutMessage | 4698 | 6 | — | 0100-giac-1.js |
| commit | 4717 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4729 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4977 | 1 | — | 0100-giac-1.js |
| keptStale | 4978 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4980 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4984 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4991 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5035 | 19 | — | 0100-giac-1.js |
| releaseKept | 5056 | 31 | kept | 0100-giac-1.js |
| keptCut | 5092 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5140 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5161 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5171 | 16 | — | 0100-giac-1.js |
| definitionMade | 5187 | 27 | — | 0100-giac-1.js |
| setInput | 5215 | 8 | — | 0100-giac-1.js |
| ansResolved | 5229 | 13 | — | 0110-giac-2.js |
| ansAgain | 5247 | 22 | ansLater | 0110-giac-2.js |
| announce | 5292 | 7 | — | 0110-giac-2.js |
| formBoxes | 5325 | 1 | — | 0110-giac-2.js |
| cfRow | 5327 | 1 | — | 0110-giac-2.js |
| cfCol | 5328 | 1 | — | 0110-giac-2.js |
| cfOp | 5329 | 1 | — | 0110-giac-2.js |
| cfBig | 5330 | 1 | — | 0110-giac-2.js |
| cfT | 5331 | 1 | — | 0110-giac-2.js |
| cfLbl | 5332 | 1 | — | 0110-giac-2.js |
| textWidth | 5432 | 1 | — | 0110-giac-2.js |
| cfTeX | 5434 | 1 | — | 0110-giac-2.js |
| renderTeX | 5435 | 4 | — | 0110-giac-2.js |
| scanBox | 5443 | 11 | — | 0110-giac-2.js |
| boxText | 5455 | 5 | — | 0110-giac-2.js |
| isName | 5460 | 1 | — | 0110-giac-2.js |
| asUnknown | 5463 | 5 | — | 0110-giac-2.js |
| formUnknown | 5471 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5473 | 9 | — | 0110-giac-2.js |
| formVar | 5483 | 5 | — | 0110-giac-2.js |
| formValue | 5488 | 10 | — | 0110-giac-2.js |
| eqNames | 5499 | 4 | — | 0110-giac-2.js |
| countEq | 5503 | 1 | — | 0110-giac-2.js |
| formProblems | 5505 | 36 | — | 0110-giac-2.js |
| formMissing | 5542 | 9 | — | 0110-giac-2.js |
| openForm | 5552 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5673 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5735 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5759 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5809 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5813 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5848 | 7 | — | 0110-giac-2.js |
| showCellPos | 5855 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5860 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5888 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5898 | 1 | — | 0110-giac-2.js |
| buildEquations | 5899 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5933 | 2 | — | 0110-giac-2.js |
| removeEquation | 5935 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5946 | 6 | — | 0110-giac-2.js |
| eqSide | 5953 | 5 | — | 0110-giac-2.js |
| solveExpr | 5958 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5972 | 4 | — | 0110-giac-2.js |
| closeForm | 5976 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5988 | 4 | — | 0110-giac-2.js |
| focusBox | 5995 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6004 | 11 | — | 0110-giac-2.js |
| formEnter | 6018 | 17 | — | 0110-giac-2.js |
| formChanged | 6035 | 63 | — | 0110-giac-2.js |
| revealResult | 6102 | 14 | — | 0110-giac-2.js |
| formInsert | 6117 | 17 | — | 0110-giac-2.js |
| formCalculate | 6134 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6159 | 8 | — | 0110-giac-2.js |
| formRestore | 6167 | 8 | — | 0110-giac-2.js |
| formRemember | 6176 | 19 | — | 0110-giac-2.js |
| keepDraft | 6198 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6203 | 5 | — | 0110-giac-2.js |
| formStep | 6209 | 14 | — | 0110-giac-2.js |
| formClear | 6223 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6234 | 23 | — | 0110-giac-2.js |
| matrixCells | 6258 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6268 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6281 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6298 | 6 | — | 0110-giac-2.js |
| pasteValue | 6306 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6314 | 10 | — | 0110-giac-2.js |
| pastedValues | 6325 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6336 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6391 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6399 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6425 | 27 | — | 0110-giac-2.js |
| parseBlock | 6452 | 17 | — | 0110-giac-2.js |
| formPaste | 6469 | 42 | — | 0110-giac-2.js |
| splitTop | 6513 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6524 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6567 | 8 | — | 0110-giac-2.js |
| hasX | 6581 | 1 | — | 0110-giac-2.js |
| hasVar | 6582 | 1 | — | 0110-giac-2.js |
| r6 | 6583 | 1 | — | 0110-giac-2.js |
| eqVars | 6584 | 4 | — | 0110-giac-2.js |
| formGraphable | 6588 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6608 | 11 | — | 0110-giac-2.js |
| around | 6619 | 1 | — | 0110-giac-2.js |
| pairText | 6620 | 1 | — | 0110-giac-2.js |
| formGraph | 6621 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6705 | 11 | — | 0120-giac-3.js |
| plotSystem | 6717 | 15 | — | 0120-giac-3.js |
| matrixRows | 6743 | 15 | — | 0120-giac-3.js |
| graphRoute | 6758 | 32 | — | 0120-giac-3.js |
| graphOf | 6790 | 23 | — | 0120-giac-3.js |
| graphLabel | 6814 | 2 | — | 0120-giac-3.js |
| plottable | 6821 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6830 | 1 | — | 0120-giac-3.js |
| beforeClose | 6832 | 4 | — | 0120-giac-3.js |
| selectBox | 6838 | 17 | — | 0120-giac-3.js |
| firstPart | 6857 | 5 | — | 0120-giac-3.js |
| lineRefs | 6869 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6870 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6892 | 16 | — | 0120-giac-3.js |
| insertText | 6911 | 7 | — | 0120-giac-3.js |
| wrapValue | 6918 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6932 | 7 | — | 0120-giac-3.js |
| roundHowText | 6940 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6946 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6971 | 4 | — | 0120-giac-3.js |
| halfUlp | 6976 | 5 | — | 0120-giac-3.js |
| applyUnc | 6983 | 9 | — | 0120-giac-3.js |
| settlePM | 6996 | 1 | — | 0120-giac-3.js |
| settleUnc | 7001 | 14 | — | 0120-giac-3.js |
| pmRight | 7033 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7034 | 1 | — | 0120-giac-3.js |
| lossKind | 7035 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7050 | 1 | — | 0120-giac-3.js |
| lossFound | 7053 | 17 | — | 0120-giac-3.js |
| settleLoss | 7072 | 31 | — | 0120-giac-3.js |
| lossPreview | 7105 | 6 | — | 0120-giac-3.js |
| decParts | 7112 | 6 | — | 0120-giac-3.js |
| sigDigits | 7119 | 1 | — | 0120-giac-3.js |
| roundSig | 7121 | 12 | — | 0120-giac-3.js |
| decAgree | 7134 | 7 | — | 0120-giac-3.js |
| curPrecision | 7142 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7146 | 1 | — | 0120-giac-3.js |
| ansBack | 7162 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7176 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7178 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7182 | 5 | — | 0120-giac-3.js |
| refApprox | 7188 | 10 | — | 0120-giac-3.js |
| refineRefs | 7202 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7233 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7245 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7251 | 4 | — | 0120-giac-3.js |
| insertResult | 7256 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7290 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7299 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7301 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7307 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7308 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7316 | 1 | — | 0120-giac-3.js |
| renderHistory | 7324 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7363 | 4 | — | 0120-giac-3.js |
| drawOlder | 7367 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7382 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7386 | 12 | — | 0120-giac-3.js |
| historyItem | 7399 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7453 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7479 | 16 | — | 0120-giac-3.js |
| oneItems | 7500 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7501 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7502 | 11 | — | 0120-giac-3.js |
| oneLines | 7513 | 14 | — | 0120-giac-3.js |
| edgeFade | 7529 | 6 | — | 0120-giac-3.js |
| fadeSel | 7539 | 1 | — | 0120-giac-3.js |
| fadesIn | 7540 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7553 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7562 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7588 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7639 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7640 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7648 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7680 | 89 | — | 0120-giac-3.js |
| functionOfX | 7772 | 8 | — | 0120-giac-3.js |
| outerParens | 7781 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7800 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7859 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7869 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7879 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7892 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7896 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7908 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7919 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7922 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7942 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7948 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7949 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7956 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7983 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8003 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8113 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8155 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8344 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8409 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8441 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8461 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9573 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9585 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9608 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9611 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9615 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9632 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9633 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9645 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9656 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9718 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9757 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9870 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9912 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9919 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9920 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9933 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9934 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9935 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9941 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9967 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9975 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10041 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10083 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10092 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10101 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10110 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10120 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10134 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10150 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10155 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10167 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10168 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10169 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10170 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10174 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10177 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10185 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10186 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10198 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10199 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10201 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10229 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10244 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10245 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10255 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10268 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10302 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10314 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10406 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10415 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10432 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10441 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10462 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10468 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10489 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10495 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10505 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10520 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10552 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10557 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10594 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10607 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10651 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10718 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10726 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10746 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10751 | 14 | — | 0160-examples.js |
| runStarter | 10765 | 6 | nextOpts | 0160-examples.js |
| useExample | 10913 | 5 | — | 0160-examples.js |
| openExamples | 10918 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10952 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10987 | 7 | — | 0170-catalogs.js |
| catName | 11031 | 1 | — | 0170-catalogs.js |
| openCatalog | 11166 | 73 | — | 0170-catalogs.js |
| catalogRow | 11239 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11272 | 11 | — | 0170-catalogs.js |
| useItem | 11283 | 5 | — | 0170-catalogs.js |
| unitText | 11325 | 5 | — | 0170-catalogs.js |
| loadSugData | 11330 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11337 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11365 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11376 | 15 | — | 0170-catalogs.js |
| unitsIn | 11393 | 14 | — | 0170-catalogs.js |
| unitNote | 11407 | 1 | — | 0170-catalogs.js |
| conversionChips | 11409 | 13 | — | 0170-catalogs.js |
| nameChips | 11424 | 38 | — | 0170-catalogs.js |
| unitCategory | 11463 | 4 | — | 0170-catalogs.js |
| showSuggest | 11467 | 11 | — | 0170-catalogs.js |
| applySuggest | 11479 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11499 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11539 | 62 | — | 0170-catalogs.js |
| argContext | 11606 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11624 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11659 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11687 | 1 | — | 0180-plot.js |
| topParts | 11689 | 12 | — | 0180-plot.js |
| topEquals | 11702 | 9 | — | 0180-plot.js |
| lineItems | 11714 | 28 | — | 0180-plot.js |
| equal2dKey | 11746 | 1 | — | 0180-plot.js |
| equal2dFor | 11747 | 9 | — | 0180-plot.js |
| plotItems | 11756 | 7 | — | 0180-plot.js |
| boxKind | 11764 | 1 | — | 0180-plot.js |
| tRange | 11766 | 1 | — | 0180-plot.js |
| sampleCurve | 11768 | 27 | — | 0180-plot.js |
| marchCells | 11797 | 48 | — | 0180-plot.js |
| gridAxis | 11845 | 1 | — | 0180-plot.js |
| computeImplicit | 11847 | 45 | — | 0180-plot.js |
| implicitWindow | 11893 | 8 | — | 0180-plot.js |
| shownExpr | 11904 | 1 | — | 0180-plot.js |
| setItems | 11905 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11942 | 1 | — | 0190-sliders.js |
| sliderLetters | 11944 | 13 | — | 0190-sliders.js |
| withSliders | 11958 | 4 | — | 0190-sliders.js |
| sliderOf | 11965 | 9 | — | 0190-sliders.js |
| sliderSet | 11974 | 5 | — | 0190-sliders.js |
| sliderNum | 11980 | 5 | — | 0190-sliders.js |
| sliderValues | 11985 | 5 | — | 0190-sliders.js |
| sliderShown | 11990 | 1 | — | 0190-sliders.js |
| sliderBox | 11993 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12119 | 22 | — | 0190-sliders.js |
| sliderGif | 12143 | 39 | — | 0190-sliders.js |
| frameWithBand | 12183 | 12 | — | 0190-sliders.js |
| closedCurve | 12197 | 6 | — | 0190-sliders.js |
| selfCrossings | 12209 | 35 | — | 0190-sliders.js |
| crossesItself | 12244 | 38 | — | 0190-sliders.js |
| overlapShare | 12285 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12321 | 1 | — | 0190-sliders.js |
| curveValue | 12322 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12336 | 23 | — | 0190-sliders.js |
| computeCurves | 12359 | 9 | — | 0190-sliders.js |
| curvesBox | 12369 | 8 | — | 0190-sliders.js |
| drawCurves | 12377 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12397 | 10 | — | 0190-sliders.js |
| openPlot | 12407 | 174 | — | 0190-sliders.js |
| openPlotWith | 12589 | 30 | — | 0190-sliders.js |
| askEngine | 12625 | 4 | — | 0190-sliders.js |
| numValue | 12633 | 4 | — | 0190-sliders.js |
| exactText | 12638 | 4 | — | 0190-sliders.js |
| applyPending | 12643 | 35 | — | 0190-sliders.js |
| compute | 12678 | 84 | — | 0190-sliders.js |
| autoView | 12762 | 50 | — | 0190-sliders.js |
| ctlRoom | 12813 | 4 | — | 0190-sliders.js |
| withoutRoom | 12818 | 5 | — | 0190-sliders.js |
| gifRoom | 12824 | 5 | — | 0190-sliders.js |
| niceStep | 12829 | 6 | — | 0190-sliders.js |
| engineNum | 12836 | 3 | — | 0190-sliders.js |
| fmt | 12840 | 7 | — | 0190-sliders.js |
| gridValues | 12849 | 8 | — | 0190-sliders.js |
| viewOk | 12858 | 4 | — | 0190-sliders.js |
| draw | 12862 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12973 | 27 | — | 0190-sliders.js |
| shortValue | 13002 | 10 | — | 0190-sliders.js |
| zoom | 13012 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13043 | 134 | — | 0190-sliders.js |
| showPoint | 13177 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13203 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13249 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13250 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13255 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13271 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13275 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13276 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13291 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13317 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13324 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13339 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13380 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13384 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13387 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13396 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13407 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13418 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13429 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13453 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13466 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13487 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13501 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13520 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13538 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13540 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13553 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13580 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13582 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13587 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13600 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13608 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13610 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13629 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13652 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13658 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13665 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13684 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13710 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13722 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13735 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13742 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13743 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13745 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13746 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13752 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13769 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13796 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13863 | 56 | — | 0230-area.js |
| syncAreaBox | 13920 | 8 | — | 0230-area.js |
| setAreaOpen | 13930 | 11 | — | 0230-area.js |
| revToggled | 13943 | 11 | — | 0230-area.js |
| revFailed | 13962 | 6 | — | 0230-area.js |
| revLit | 13968 | 1 | — | 0230-area.js |
| revTo3d | 13969 | 25 | — | 0230-area.js |
| revHint | 13996 | 5 | — | 0230-area.js |
| revReady | 14003 | 7 | — | 0230-area.js |
| buildShapes | 14014 | 27 | — | 0230-area.js |
| buildShapes2d | 14041 | 1 | — | 0230-area.js |
| drawShape2d | 14044 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14055 | 19 | — | 0230-area.js |
| areaG | 14074 | 1 | — | 0230-area.js |
| areaTyped | 14078 | 1 | — | 0230-area.js |
| areaPairChanged | 14079 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14146 | 16 | — | 0230-area.js |
| findCrossings | 14164 | 32 | — | 0230-area.js |
| niceNumber | 14198 | 14 | — | 0230-area.js |
| short | 14212 | 1 | — | 0230-area.js |
| numberPart | 14214 | 4 | — | 0230-area.js |
| splitRoots | 14219 | 8 | — | 0230-area.js |
| computeArea | 14230 | 9 | — | 0230-area.js |
| areaKey | 14240 | 4 | — | 0230-area.js |
| showAreaMode | 14244 | 7 | — | 0230-area.js |
| setAreaMode | 14251 | 11 | — | 0230-area.js |
| revealArea | 14263 | 9 | — | 0230-area.js |
| computeAreaOnly | 14273 | 72 | — | 0230-area.js |
| numberPartVec | 14345 | 1 | — | 0230-area.js |
| seriesY | 14348 | 11 | — | 0230-area.js |
| drawArea | 14359 | 88 | — | 0230-area.js |
| fmtK | 14448 | 5 | — | 0230-area.js |
| revState | 14454 | 4 | — | 0230-area.js |
| revUndoable | 14458 | 12 | — | 0230-area.js |
| revRestore | 14470 | 7 | — | 0230-area.js |
| revOpen | 14478 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14497 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14498 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14500 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14503 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14512 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14515 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14527 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14561 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14568 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14576 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14596 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14606 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14610 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14665 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14667 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14805 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14832 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14911 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15053 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15085 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15098 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15114 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15115 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15117 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15129 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15142 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15149 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15153 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15164 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15370 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15387 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15553 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15571 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15574 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15598 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15618 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15625 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15650 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15663 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15729 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15842 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15877 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15890 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15919 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15941 | 1 | — | 0260-volume.js |
| shapeTo3d | 15943 | 7 | — | 0260-volume.js |
| buildVolume3d | 15950 | 141 | — | 0260-volume.js |
| volumeAuto | 16093 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16105 | 5 | — | 0260-volume.js |
| drawSphere | 16112 | 25 | — | 0260-volume.js |
| clearVolume | 16138 | 8 | — | 0260-volume.js |
| setVolumeShade | 16148 | 14 | — | 0260-volume.js |
| solidNow | 16170 | 7 | — | 0260-volume.js |
| showSolidValues | 16177 | 17 | — | 0260-volume.js |
| solidRefresh | 16195 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16200 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16207 | 30 | — | 0260-volume.js |
| volumeSetup | 16238 | 10 | — | 0260-volume.js |
| realRegion | 16258 | 9 | — | 0260-volume.js |
| findRealRegion | 16267 | 58 | — | 0260-volume.js |
| signChanges | 16326 | 9 | — | 0260-volume.js |
| polar | 16335 | 1 | — | 0260-volume.js |
| regionExpr | 16338 | 6 | — | 0260-volume.js |
| regionNumeric | 16346 | 10 | — | 0260-volume.js |
| regionDigits | 16357 | 1 | — | 0260-volume.js |
| regionExact | 16363 | 1 | — | 0260-volume.js |
| regionIntegral | 16366 | 9 | — | 0260-volume.js |
| aboutValue | 16376 | 1 | — | 0260-volume.js |
| computeVolume | 16379 | 32 | — | 0260-volume.js |
| encOffer | 16414 | 9 | — | 0260-volume.js |
| computeSurface | 16425 | 64 | — | 0260-volume.js |
| encD | 16512 | 1 | — | 0260-volume.js |
| encGrid | 16514 | 5 | — | 0260-volume.js |
| encParts | 16520 | 22 | — | 0260-volume.js |
| encEdge | 16544 | 14 | — | 0260-volume.js |
| nearSimples | 16559 | 12 | — | 0260-volume.js |
| nearSimple | 16571 | 1 | — | 0260-volume.js |
| shiftSq | 16573 | 1 | — | 0260-volume.js |
| encValues | 16575 | 1 | — | 0260-volume.js |
| encRound | 16577 | 39 | — | 0260-volume.js |
| encRect | 16618 | 33 | — | 0260-volume.js |
| encSum | 16653 | 28 | — | 0260-volume.js |
| encNumeric | 16683 | 6 | — | 0260-volume.js |
| encText | 16690 | 12 | — | 0260-volume.js |
| encExpr | 16704 | 13 | — | 0260-volume.js |
| encIntegral | 16719 | 20 | — | 0260-volume.js |
| encRegion | 16742 | 34 | — | 0260-volume.js |
| computeEnclosed | 16777 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16866 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16867 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16881 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16898 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16900 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 16999 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17071 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17088 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17088 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17090 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17097 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17112 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17120 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17126 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17160 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17170 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17181 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17265 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17271 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17289 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17362 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17364 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17373 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17398 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17429 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17495 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17515 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17528 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17539 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17540 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17546 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17596 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17597 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17603 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17627 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17636 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17667 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17674 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17677 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17684 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17702 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17706 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17721 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17726 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17727 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17902 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17915 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17965 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17973 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17989 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18023 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18041 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18042 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18049 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18055 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18067 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18072 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18087 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18106 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18127 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18177 | 10 | — | 0290-3d-plot-1.js |
| labText | 18188 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18191 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18192 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18203 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18218 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18223 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18242 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18257 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18286 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18288 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18290 | 1 | — | 0290-3d-plot-1.js |
| digits | 18292 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18302 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18306 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18313 | 29 | — | 0290-3d-plot-1.js |
| digText | 18343 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18352 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18354 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18356 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18360 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18372 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18452 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18461 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18477 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18484 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18648 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18675 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18704 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18725 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18737 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18750 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18763 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18823 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18826 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18855 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18933 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18964 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19006 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19052 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19059 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19065 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19074 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19079 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19085 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19086 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19087 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19091 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19092 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19093 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19101 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19153 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19177 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19234 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19264 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19295 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19319 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19326 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19381 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19388 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19599 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19618 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19661 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19664 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19665 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19667 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19671 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19677 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19792 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19840 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19860 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 19995 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20008 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20065 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20186 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20351 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20394 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20594 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20615 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20617 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20628 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20647 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20678 | 1 | — | 0310-3d-plot-3.js |
| pp | 20680 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20683 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20690 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20700 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20707 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20745 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20785 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20793 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20800 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20830 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20832 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20839 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20856 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20870 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20945 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21060 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21130 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21159 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21212 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21237 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21296 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21308 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21560 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21564 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22347 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22360 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22381 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22412 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22632 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22633 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22635 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22644 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22645 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22647 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22650 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22651 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22657 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22668 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22669 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22682 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22715 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22727 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22747 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22770 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22794 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22815 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22830 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22850 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22875 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22885 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22908 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22937 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23458 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23464 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23466 | 16 | — | 0340-solid-from-a-profile.js |
| pfShape | 23483 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23541 | 2 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23544 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23556 | 186 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23749 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23752 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23755 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23756 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23757 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23783 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23790 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23802 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23811 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23831 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23854 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23860 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23864 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23883 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23921 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23965 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 23999 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24001 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24002 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24008 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24010 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24022 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24035 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24047 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24058 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24077 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24090 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24112 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24119 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24131 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24136 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24181 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24209 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24224 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24261 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24329 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24538 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24559 | 14 | — | 0380-user-definitions.js |
| noteNames | 24574 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24586 | 20 | — | 0380-user-definitions.js |
| openDefs | 24606 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24755 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24763 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24781 | 9 | — | 0390-exchange-rates.js |
| openRates | 24790 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24824 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24831 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24842 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24852 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24887 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24902 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24913 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24924 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24934 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 24970 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 24983 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 24990 | 12 | — | 0400-history-search-selection.js |
| selMore | 25002 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25032 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25037 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25048 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25052 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25065 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25070 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25095 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25120 | 12 | — | 0410-memory-keys.js |
| showMemory | 25132 | 4 | — | 0410-memory-keys.js |
| memOp | 25136 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25186 | 6 | — | 0420-what-is-new.js |
| NEWS | 25195 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 25205 | 5 | — | 0420-what-is-new.js |
| closeNews | 25212 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25213 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25248 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25271 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25272 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25275 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25286 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25288 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25317 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25327 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25332 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25341 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25391 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25393 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25409 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25418 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25426 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25438 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25453 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25460 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25476 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25479 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25485 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25494 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25504 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25515 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25538 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25559 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25560 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25574 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25580 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25586 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25601 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25701 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25729 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25738 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25743 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25748 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25749 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25750 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25759 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25764 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25775 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25782 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25806 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25809 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25826 | 18 | — | 0440-everyday-calculations.js |
| exprNum | 25849 | 1 | — | 0440-everyday-calculations.js |
| exprIn | 25850 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25855 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25858 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25861 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25865 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25876 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25895 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26110 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26128 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26130 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26138 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26141 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26150 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26157 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26164 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26192 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26193 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26197 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26209 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26223 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26285 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26314 | 67 | — | 0440-everyday-calculations.js |
| splitExact | 26389 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26402 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26435 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26498 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26500 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26536 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26543 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26545 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26546 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26547 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26549 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26550 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26552 | 8 | — | 0445-everyday-calculations-2.js |
| countExact | 26564 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26570 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26573 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26574 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26578 | 52 | — | 0445-everyday-calculations-2.js |
| buyLine | 26632 | 9 | — | 0445-everyday-calculations-2.js |
| buyLines | 26641 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26651 | 84 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26741 | 66 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26809 | 41 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26852 | 68 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 26921 | 33 | — | 0445-everyday-calculations-2.js |
| fxRate | 26958 | 7 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 26965 | 50 | — | 0445-everyday-calculations-2.js |
| eraOf | 27019 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27026 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27028 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27048 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27049 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27050 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27052 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27055 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27056 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27102 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27117 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27121 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27127 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27133 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27179 | 1 | — | 0450-conversion.js |
| fuelFrom | 27180 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27183 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27202 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27204 | 5 | — | 0460-statistics-1.js |
| statNum | 27210 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27225 | 5 | — | 0460-statistics-1.js |
| statVal | 27234 | 4 | — | 0460-statistics-1.js |
| statPlain | 27245 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27266 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27278 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27289 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27302 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27309 | 4 | — | 0460-statistics-1.js |
| statMedian | 27319 | 1 | — | 0460-statistics-1.js |
| statSum | 27323 | 5 | — | 0460-statistics-1.js |
| statOne | 27329 | 17 | — | 0460-statistics-1.js |
| allSame | 27349 | 1 | — | 0460-statistics-1.js |
| statLine | 27352 | 17 | — | 0460-statistics-1.js |
| statR2 | 27371 | 10 | — | 0460-statistics-1.js |
| statModels | 27382 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27501 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27511 | 14 | — | 0460-statistics-1.js |
| slipKey | 27553 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27555 | 155 | — | 0460-statistics-1.js |
| importDecode | 27725 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27742 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27763 | 7 | — | 0460-statistics-1.js |
| importParse | 27771 | 33 | — | 0460-statistics-1.js |
| importFailText | 27804 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27815 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27830 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 27905 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 27930 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 27936 | 2 | — | 0460-statistics-1.js |
| noteWord | 27939 | 1 | — | 0460-statistics-1.js |
| noteUses | 27941 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 27950 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28601 | 9 | — | 0460-statistics-1.js |
| DISTS | 28611 | 7 | — | 0460-statistics-1.js |
| distCheck | 28620 | 7 | — | 0460-statistics-1.js |
| distPdf | 28628 | 14 | — | 0460-statistics-1.js |
| distMoments | 28643 | 7 | — | 0470-statistics-2.js |
| distRange | 28650 | 8 | — | 0470-statistics-2.js |
| distExpr | 28661 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28678 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28721 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28749 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28765 | 8 | — | 0470-statistics-2.js |
| tickNum | 28773 | 1 | — | 0470-statistics-2.js |
| binStep | 28777 | 10 | — | 0470-statistics-2.js |
| statPoly | 28788 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28809 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28811 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28812 | 695 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29507 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29870 | 1 | — | 0480-tools-1.js |
| toolMatches | 29871 | 6 | — | 0480-tools-1.js |
| toolTexts | 29882 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 29895 | 1 | — | 0480-tools-1.js |
| loadIT0 | 29904 | 4 | — | 0480-tools-1.js |
| toolMoment | 29913 | 1 | — | 0480-tools-1.js |
| toolCopy | 29914 | 1 | — | 0480-tools-1.js |
| toolKeep | 29915 | 1 | — | 0480-tools-1.js |
| toolMemo | 29917 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 29918 | 1 | — | 0480-tools-1.js |
| itApi | 29919 | 8 | — | 0480-tools-1.js |
| loadCAD | 29928 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 29934 | 4 | — | 0480-tools-1.js |
| cadApi | 29938 | 12 | — | 0480-tools-1.js |
| openCAD | 29950 | 4 | — | 0480-tools-1.js |
| pickCad | 29956 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 29981 | 8 | — | 0480-tools-1.js |
| cadArrived | 29989 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30016 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30019 | 4 | — | 0480-tools-1.js |
| arApi | 30025 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30032 | 3 | — | 0480-tools-1.js |
| loadTech | 30038 | 4 | — | 0480-tools-1.js |
| jsonOf | 30042 | 1 | — | 0480-tools-1.js |
| techApi | 30043 | 23 | — | 0480-tools-1.js |
| openTech | 30066 | 3 | — | 0480-tools-1.js |
| addToolLine | 30071 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30082 | 1 | — | 0480-tools-1.js |
| itKindOf | 30087 | 10 | — | 0480-tools-1.js |
| itWork | 30097 | 4 | — | 0480-tools-1.js |
| itPreview | 30102 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30110 | 6 | — | 0480-tools-1.js |
| updateItBand | 30119 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30135 | 3 | — | 0480-tools-1.js |
| useTool | 30138 | 11 | — | 0480-tools-1.js |
| toolRow | 30149 | 5 | — | 0480-tools-1.js |
| openTools | 30154 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30197 | 2 | — | 0480-tools-1.js |
| PV | 30200 | 23 | — | 0480-tools-1.js |
| PHYS | 30225 | 144 | — | 0480-tools-1.js |
| sigDigits | 30370 | 8 | — | 0480-tools-1.js |
| sigRound | 30380 | 13 | — | 0480-tools-1.js |
| unitShow | 30394 | 1 | — | 0480-tools-1.js |
| supNum | 30395 | 1 | — | 0480-tools-1.js |
| unitDim | 30398 | 8 | — | 0480-tools-1.js |
| physValue | 30408 | 11 | — | 0480-tools-1.js |
| physParse | 30420 | 6 | — | 0480-tools-1.js |
| physSolve | 30427 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30467 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30664 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30665 | 1 | — | 0480-tools-1.js |
| prRng | 30668 | 5 | — | 0480-tools-1.js |
| prGcd | 30673 | 1 | — | 0480-tools-1.js |
| prQ | 30674 | 1 | — | 0480-tools-1.js |
| prQtext | 30675 | 1 | — | 0480-tools-1.js |
| prPoly | 30678 | 9 | — | 0480-tools-1.js |
| prMake | 30688 | 75 | — | 0480-tools-1.js |
| prSteps | 30764 | 1 | — | 0480-tools-1.js |
| prAsk | 30765 | 6 | — | 0480-tools-1.js |
| prAnswer | 30772 | 8 | — | 0480-tools-1.js |
| prParts | 30781 | 7 | — | 0480-tools-1.js |
| prJudge | 30789 | 23 | — | 0480-tools-1.js |
| prHint | 30813 | 11 | — | 0480-tools-1.js |
| prRedo | 30824 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30825 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30826 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30830 | 2 | — | 0480-tools-1.js |
| prIsIT | 30832 | 1 | — | 0480-tools-1.js |
| prSub | 30833 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30834 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30835 | 76 | — | 0480-tools-1.js |
| prAskIT | 30911 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 30937 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 30949 | 18 | — | 0480-tools-1.js |
| prHintIT | 30968 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 30996 | 32 | — | 0480-tools-1.js |
| itGoName | 31144 | 6 | — | 0490-tools-2.js |
| itGo | 31150 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31155 | 23 | — | 0490-tools-2.js |
| openITIndex | 31178 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31192 | 13 | — | 0490-tools-2.js |
| prPrint | 31205 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31215 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31325 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31409 | 1 | — | 0490-tools-2.js |
| cardOf | 31418 | 1 | — | 0490-tools-2.js |
| levelName | 31419 | 1 | — | 0490-tools-2.js |
| openLearn | 31420 | 29 | — | 0490-tools-2.js |
| cardGraph | 31450 | 34 | — | 0490-tools-2.js |
| cardExample | 31485 | 18 | — | 0490-tools-2.js |
| cardSection | 31503 | 1 | — | 0490-tools-2.js |
| openCard | 31505 | 34 | — | 0490-tools-2.js |
| autoArgs | 31540 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31550 | 27 | — | 0490-tools-2.js |
| keyWhere | 31581 | 8 | — | 0490-tools-2.js |
| howShown | 31589 | 1 | — | 0490-tools-2.js |
| howGo | 31590 | 1 | — | 0490-tools-2.js |
| howRow | 31591 | 9 | — | 0490-tools-2.js |
| cardForLine | 31601 | 24 | — | 0490-tools-2.js |
| cardKeys | 31626 | 1 | — | 0490-tools-2.js |
| cardHow | 31631 | 7 | — | 0490-tools-2.js |
| lsE | 31639 | 1 | — | 0490-tools-2.js |
| lsS | 31640 | 1 | — | 0490-tools-2.js |
| lessonFill | 31651 | 10 | — | 0490-tools-2.js |
| prHow | 31662 | 1 | — | 0490-tools-2.js |
| unitSheet | 31665 | 10 | — | 0490-tools-2.js |
| newestLine | 31678 | 1 | — | 0490-tools-2.js |
| openToolId | 31679 | 1 | — | 0490-tools-2.js |
| open3dTry | 31680 | 7 | — | 0490-tools-2.js |
| needLine | 31687 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31688 | 36 | — | 0490-tools-2.js |
| openAppCard | 31724 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31743 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31748 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31756 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31768 | 8 | — | 0500-lists.js |
| openLists | 31776 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31786 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31839 | 2 | — | 0510-result-actions.js |
| copyActs | 31841 | 1 | — | 0510-result-actions.js |
| valueSheet | 31842 | 6 | — | 0510-result-actions.js |
| resultSheet | 31850 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31864 | 7 | — | 0510-result-actions.js |
| keepResult | 31876 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32033 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32231 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32264 | 10 | — | 0520-settings.js |
| fitBar | 32278 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32289 | 10 | — | 0520-settings.js |
| precisionSheet | 32300 | 14 | — | 0520-settings.js |
| cycle | 32314 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32340 | 5 | — | 0530-about.js |
| shareApp | 32346 | 6 | — | 0530-about.js |
| sendFeedback | 32354 | 9 | — | 0530-about.js |
| openAbout | 32363 | 51 | — | 0530-about.js |
| loadLicenses | 32415 | 10 | — | 0530-about.js |
| openLicenses | 32425 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32458 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32495 | 5 | — | 0540-pro.js |
| openTerms | 32503 | 1 | — | 0540-pro.js |
| cautionLine | 32509 | 4 | — | 0540-pro.js |
| joinSentences | 32514 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32519 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32531 | 1 | — | 0540-pro.js |
| PRO_LINE | 32533 | 24 | — | 0540-pro.js |
| PRO_INFO | 32558 | 32 | — | 0540-pro.js |
| proFeatures | 32594 | 7 | — | 0540-pro.js |
| proIco | 32624 | 6 | — | 0540-pro.js |
| freeFeatures | 32631 | 6 | — | 0540-pro.js |
| openPro | 32637 | 7 | — | 0540-pro.js |
| proStrip | 32648 | 18 | — | 0540-pro.js |
| fillPro | 32666 | 78 | — | 0540-pro.js |
| buyPro | 32744 | 4 | — | 0540-pro.js |
| restorePro | 32748 | 5 | — | 0540-pro.js |
| proChanged | 32754 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32770 | 30 | — | 0550-export.js |
| plainNumber | 32801 | 5 | — | 0550-export.js |
| clearHistImport | 32814 | 4 | histImport | 0550-export.js |
| importHistory | 32818 | 6 | histImport | 0550-export.js |
| fitFormOk | 32838 | 1 | — | 0550-export.js |
| histArith | 32839 | 15 | — | 0550-export.js |
| histValueOk | 32854 | 1 | — | 0550-export.js |
| histDec | 32862 | 1 | — | 0550-export.js |
| histKindCell | 32868 | 1 | — | 0550-export.js |
| histSolFits | 32874 | 7 | — | 0550-export.js |
| histValueFits | 32884 | 13 | — | 0550-export.js |
| histToolFromFile | 32901 | 15 | — | 0550-export.js |
| histKeyExpr | 32917 | 1 | — | 0550-export.js |
| histFromComma | 32919 | 7 | — | 0550-export.js |
| histFromFile | 32930 | 6 | — | 0550-export.js |
| histExprFromFile | 32939 | 4 | — | 0550-export.js |
| histMinute | 32945 | 1 | — | 0550-export.js |
| histFileSame | 32958 | 21 | — | 0550-export.js |
| histAnswerKey | 32982 | 6 | — | 0550-export.js |
| histSameLine | 32988 | 7 | — | 0550-export.js |
| renumberRead | 32999 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33012 | 6 | — | 0550-export.js |
| parseHistoryFile | 33019 | 66 | — | 0550-export.js |
| histCsvKey | 33092 | 1 | — | 0550-export.js |
| readHistoryFile | 33101 | 66 | histPinned | 0550-export.js |
| historyFileText | 33171 | 1 | — | 0550-export.js |
| exportHistory | 33174 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33205 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33210 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33218 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33228 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33234 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33243 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33261 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33291 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33314 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33321 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33356 | 7 | — | 0570-back-pause.js |
| resetKeys | 33367 | 14 | — | 0570-back-pause.js |
| resetSheet | 33381 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33406 | 12 | — | 0570-back-pause.js |
| undoReady | 33420 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33424 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33426 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33429 | 7 | — | 0570-back-pause.js |
| resetAll | 33436 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33466 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33472 | 10 | — | 0570-back-pause.js |
| resetUndo | 33482 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33542 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33551 | 9 | — | 0570-back-pause.js |
| plainObj | 33560 | 1 | — | 0570-back-pause.js |
| nameOk | 33562 | 1 | — | 0570-back-pause.js |
| textOk | 33563 | 1 | — | 0570-back-pause.js |
| defVarOk | 33564 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33565 | 1 | — | 0570-back-pause.js |
| backupValue | 33567 | 38 | — | 0570-back-pause.js |
| backupCheck | 33608 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33657 | 4 | — | 0570-back-pause.js |
| utf8Size | 33682 | 10 | — | 0570-back-pause.js |
| megabytes | 33692 | 1 | — | 0570-back-pause.js |
| groupedInt | 33693 | 1 | — | 0570-back-pause.js |
| backupOver | 33695 | 35 | — | 0570-back-pause.js |
| backupData | 33731 | 23 | — | 0570-back-pause.js |
| backupExport | 33754 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33791 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33805 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33823 | 13 | — | 0570-back-pause.js |
| backupArrived | 33837 | 7 | — | 0570-back-pause.js |
| backupSheet | 33845 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33871 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 33920 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 33921 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 33954 | 3 | — | 0580-boot.js |
| activeSkin | 33957 | 1 | — | 0580-boot.js |
| skinFace | 33959 | 6 | — | 0580-boot.js |
| openSettingAt | 33966 | 8 | — | 0580-boot.js |
| openThemes | 33975 | 5 | — | 0580-boot.js |
| closeSkinTip | 33985 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 33986 | 21 | skinTip | 0580-boot.js |
| tellBars | 34010 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34020 | 7 | — | 0580-boot.js |
| addKeyHint | 34028 | 4 | — | 0580-boot.js |
| syncKeyHints | 34032 | 6 | — | 0580-boot.js |
| fitKeyHints | 34040 | 13 | — | 0580-boot.js |
| applyTheme | 34054 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34085 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34109 | 20 | — | 0580-boot.js |
| chooseLanguage | 34132 | 5 | — | 0580-boot.js |
| langAutoLabel | 34138 | 5 | — | 0580-boot.js |
| langAutoNote | 34143 | 1 | — | 0580-boot.js |
| setLanguage | 34144 | 25 | — | 0580-boot.js |
| boot | 34193 | 28 | — | 0580-boot.js |
| startupMark | 34226 | 8 | — | 0580-boot.js |
| startEngine | 34234 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
