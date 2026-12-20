# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,164、ページの関数の一番上の関数 1,542、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21902 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29444 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28570 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23275 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21646 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4874 | 248 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26430 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24692 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15502 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32827 | 202 | settings | 0520-settings.js |
| liquidPaint | 20732 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23912 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8417 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31111 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19726 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12745 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18065 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15725 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18822 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20524 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30144 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28176 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24997 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 30869 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16288 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15249 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15005 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13381 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20198 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4308 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10741 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1353 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2343 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26660 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1234 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10150 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1360 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1849 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2084 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25169 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7576 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2308 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25275 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28449 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1357 | 45 | 2 | keepLine, releaseKept |
| histSel | 1333 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1362 | 7 | 2 | liveCell, liveCellOff |
| page | 1644 | 7 | 2 | setPage, settingsChanged |
| sugData | 11634 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34792 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1333 | 4 | 2 | closeNews, showNews |
| fromBand | 1363 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4851 | 3 | 2 | commit, commitWork |
| stopping | 4851 | 3 | 2 | commit, commitWork |
| skinTip | 34857 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1333 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1362 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1433 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 633 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1333 | 1 | 2 | closeHistSelect, updateSelected |
| tapRef | 1360 | 1 | 2 | insertResult, remapRefsOutside |
| livePending | 1361 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4851 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11080 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11634 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11634 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33609 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 673 | 45 | 1 | applyNumFmt |
| commaMode | 673 | 36 | 1 | applyNumFmt |
| engineReady | 2906 | 11 | 1 | startEngine |
| ansNos | 1268 | 8 | 1 | setAnsNos |
| PRO | 825 | 6 | 1 | proChanged |
| keysFolded | 1893 | 6 | 1 | foldKeys |
| dualKeys | 1849 | 5 | 1 | applyDualKeys |
| histTouching | 1376 | 4 | 1 | histTouchEnd |
| rpnKeys | 1802 | 4 | 1 | buildKeypad |
| digitsSeen | 25880 | 4 | 1 | digitsMark |
| histReveal | 1366 | 3 | 1 | revealHistLine |
| pinch | 1493 | 3 | 1 | bindPinch |
| olderJob | 7576 | 3 | 1 | renderHistory |
| engineName | 33128 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1335 | 2 | 1 | memOp |
| liveRes | 1361 | 2 | 1 | showPreview |
| progEl | 2021 | 2 | 1 | progBand |
| previewTimer | 2906 | 2 | 1 | exprChanged |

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
| formatProblem | 793 | 20 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 826 | 8 | — | 0060-pro.js |
| proOffered | 834 | 1 | — | 0060-pro.js |
| hasPro | 835 | 1 | — | 0060-pro.js |
| proGate | 906 | 6 | — | 0060-pro.js |
| maxPrecision | 912 | 1 | — | 0060-pro.js |
| try3dLeft | 922 | 4 | — | 0060-pro.js |
| can3d | 926 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 928 | 1 | — | 0060-pro.js |
| may3d | 930 | 1 | — | 0060-pro.js |
| open3dOk | 932 | 6 | — | 0060-pro.js |
| startTry3d | 938 | 6 | — | 0060-pro.js |
| endTry3d | 945 | 7 | — | 0060-pro.js |
| showTry3d | 952 | 1 | — | 0060-pro.js |
| trycadLeft | 957 | 1 | — | 0060-pro.js |
| trycadMark | 961 | 1 | — | 0060-pro.js |
| trycadWasOn | 962 | 1 | — | 0060-pro.js |
| cadOk | 963 | 12 | — | 0060-pro.js |
| endTrycad | 975 | 6 | — | 0060-pro.js |
| left3d | 983 | 6 | — | 0060-pro.js |
| reviewApi | 1013 | 4 | — | 0060-pro.js |
| reviewRec | 1017 | 1 | — | 0060-pro.js |
| installTime | 1025 | 6 | — | 0060-pro.js |
| reviewWhy | 1032 | 17 | — | 0060-pro.js |
| reviewMoment | 1050 | 6 | — | 0060-pro.js |
| askReview | 1056 | 6 | — | 0060-pro.js |
| reviewNote | 1062 | 1 | — | 0060-pro.js |
| noteUse | 1068 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1073 | 8 | — | 0060-pro.js |
| reviewDone | 1082 | 7 | — | 0060-pro.js |
| decimalsOnly | 1096 | 1 | — | 0060-pro.js |
| optsFor | 1097 | 4 | — | 0060-pro.js |
| addNotes | 1104 | 4 | — | 0060-pro.js |
| exactBeside | 1111 | 4 | — | 0060-pro.js |
| plainerForms | 1115 | 16 | — | 0060-pro.js |
| engineOpts | 1131 | 7 | — | 0060-pro.js |
| timeLimit | 1141 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1161 | 14 | — | 0070-history.js |
| histLineCheck | 1199 | 16 | — | 0070-history.js |
| validAnsNo | 1215 | 1 | — | 0070-history.js |
| histNoOf | 1233 | 1 | — | 0070-history.js |
| hasHistoryRoom | 1240 | 12 | — | 0070-history.js |
| numberLines | 1253 | 6 | histNo | 0070-history.js |
| ansSkip | 1267 | 1 | — | 0070-history.js |
| setAnsNos | 1276 | 4 | ansNos | 0070-history.js |
| ansOf | 1282 | 13 | — | 0070-history.js |
| ansFollowHistory | 1297 | 12 | — | 0070-history.js |
| ansNowIndex | 1310 | 6 | — | 0070-history.js |
| saveHistoryNow | 1323 | 1 | — | 0070-history.js |
| trimHistory | 1326 | 6 | — | 0070-history.js |
| clip | 1338 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1387 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1393 | 1 | — | 0080-elements-1.js |
| histUser | 1394 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1395 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1421 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1436 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1447 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1469 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1475 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1494 | 1 | — | 0080-elements-1.js |
| pinchApply | 1497 | 9 | — | 0080-elements-1.js |
| freezeLong | 1510 | 9 | — | 0080-elements-1.js |
| thawLong | 1519 | 1 | — | 0080-elements-1.js |
| bindPinch | 1520 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1630 | 1 | — | 0080-elements-1.js |
| makeKey | 1669 | 44 | — | 0080-elements-1.js |
| bindPress | 1716 | 26 | — | 0080-elements-1.js |
| openVarPop | 1745 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1759 | 1 | — | 0080-elements-1.js |
| symPage | 1763 | 22 | — | 0080-elements-1.js |
| symFields | 1786 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1803 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1851 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1874 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1875 | 12 | — | 0080-elements-1.js |
| foldKeys | 1894 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1910 | 35 | — | 0080-elements-1.js |
| setPage | 1945 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1958 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1971 | 9 | — | 0080-elements-1.js |
| progOn | 1991 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1992 | 4 | — | 0080-elements-1.js |
| progType | 1997 | 7 | — | 0080-elements-1.js |
| progInt | 2005 | 5 | — | 0080-elements-1.js |
| progParts | 2010 | 11 | — | 0080-elements-1.js |
| progBand | 2022 | 10 | progEl | 0080-elements-1.js |
| progSave | 2032 | 1 | — | 0080-elements-1.js |
| rpnClean | 2048 | 9 | — | 0080-elements-1.js |
| rpnItem | 2058 | 8 | — | 0080-elements-1.js |
| rpnLine | 2067 | 1 | — | 0080-elements-1.js |
| rpnFill | 2069 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2076 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2083 | 1 | — | 0080-elements-1.js |
| rpnSave | 2085 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2086 | 1 | — | 0080-elements-1.js |
| rpnKey | 2090 | 7 | — | 0080-elements-1.js |
| rpnArg | 2100 | 14 | — | 0080-elements-1.js |
| rpnWork | 2117 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2127 | 1 | — | 0080-elements-1.js |
| rpnTake | 2128 | 15 | — | 0080-elements-1.js |
| rpnOp | 2143 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2168 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2179 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2190 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2196 | 7 | — | 0080-elements-1.js |
| rpnShown | 2207 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2220 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2251 | 6 | — | 0080-elements-1.js |
| progRefresh | 2258 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2263 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2309 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2314 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2332 | 8 | — | 0080-elements-1.js |
| tgt | 2344 | 1 | — | 0080-elements-1.js |
| targetChanged | 2345 | 1 | — | 0080-elements-1.js |
| boxSelected | 2347 | 1 | — | 0080-elements-1.js |
| insert | 2348 | 32 | — | 0080-elements-1.js |
| naturalKey | 2385 | 17 | — | 0080-elements-1.js |
| naturalMove | 2404 | 11 | — | 0080-elements-1.js |
| mlOn | 2422 | 1 | — | 0080-elements-1.js |
| mlLoad | 2423 | 10 | — | 0080-elements-1.js |
| mlSetup | 2434 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2463 | 1 | — | 0080-elements-1.js |
| mlFromField | 2466 | 12 | — | 0080-elements-1.js |
| mlChanged | 2479 | 12 | — | 0080-elements-1.js |
| mlTidy | 2494 | 5 | — | 0080-elements-1.js |
| mlWords | 2500 | 5 | — | 0080-elements-1.js |
| mlTeX | 2510 | 15 | — | 0080-elements-1.js |
| mlInsert | 2526 | 11 | — | 0080-elements-1.js |
| mlAction | 2538 | 9 | — | 0080-elements-1.js |
| action | 2547 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2634 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2752 | 14 | — | 0080-elements-1.js |
| autosize | 2766 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2788 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2795 | 15 | — | 0080-elements-1.js |
| revealX | 2810 | 15 | — | 0080-elements-1.js |
| focusExpr | 2825 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2843 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2875 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2891 | 5 | — | 0090-elements-2.js |
| normalizeField | 2896 | 7 | — | 0090-elements-2.js |
| noteField | 2913 | 9 | — | 0090-elements-2.js |
| stepField | 2922 | 13 | — | 0090-elements-2.js |
| syncTyping | 2937 | 1 | — | 0090-elements-2.js |
| exprChanged | 2938 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2959 | 1 | — | 0090-elements-2.js |
| updateMathView | 2963 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2993 | 8 | — | 0090-elements-2.js |
| mathMarks | 3004 | 9 | — | 0090-elements-2.js |
| naturalSource | 3016 | 8 | — | 0090-elements-2.js |
| revealAt | 3024 | 10 | — | 0090-elements-2.js |
| revealIn | 3035 | 5 | — | 0090-elements-2.js |
| inputNotes | 3069 | 72 | — | 0090-elements-2.js |
| withNotes | 3142 | 10 | — | 0090-elements-2.js |
| previewFor | 3154 | 25 | — | 0090-elements-2.js |
| runPreview | 3179 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3216 | 16 | — | 0090-elements-2.js |
| shownText | 3233 | 6 | — | 0090-elements-2.js |
| displayResult | 3239 | 6 | — | 0090-elements-2.js |
| copyResultText | 3247 | 5 | — | 0090-elements-2.js |
| latexOf | 3255 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3289 | 20 | — | 0090-elements-2.js |
| ungroupText | 3311 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3317 | 4 | — | 0090-elements-2.js |
| resultText | 3321 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3332 | 40 | — | 0090-elements-2.js |
| supText | 3385 | 1 | — | 0090-elements-2.js |
| topApprox | 3387 | 13 | — | 0090-elements-2.js |
| resultLines | 3401 | 7 | — | 0090-elements-2.js |
| hasUnits | 3409 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3414 | 7 | — | 0090-elements-2.js |
| numberNodes | 3424 | 41 | — | 0090-elements-2.js |
| plainInto | 3466 | 13 | — | 0090-elements-2.js |
| groupText | 3485 | 14 | — | 0090-elements-2.js |
| mathWords | 3503 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3567 | 8 | — | 0090-elements-2.js |
| mjLoad | 3581 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3601 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3638 | 7 | — | 0090-elements-2.js |
| showResult | 3645 | 20 | — | 0090-elements-2.js |
| fitLines | 3667 | 27 | — | 0090-elements-2.js |
| mathResult | 3700 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3840 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3841 | 6 | — | 0090-elements-2.js |
| endsOpen | 3848 | 1 | — | 0090-elements-2.js |
| localMessage | 3849 | 13 | — | 0090-elements-2.js |
| sayable | 3870 | 1 | — | 0090-elements-2.js |
| POLE | 3871 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3872 | 1 | — | 0090-elements-2.js |
| typedCall | 3874 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3885 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3898 | 1 | — | 0100-giac-1.js |
| casKind | 3899 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3918 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3930 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3940 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3950 | 10 | — | 0100-giac-1.js |
| casHint | 3962 | 13 | — | 0100-giac-1.js |
| casLoad | 3978 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3982 | 9 | — | 0100-giac-1.js |
| casFailText | 3993 | 1 | — | 0100-giac-1.js |
| casPlain | 4000 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4001 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4006 | 6 | — | 0100-giac-1.js |
| casSame | 4013 | 5 | — | 0100-giac-1.js |
| casNum | 4034 | 6 | — | 0100-giac-1.js |
| casClose | 4042 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4047 | 1 | — | 0100-giac-1.js |
| listOf | 4048 | 1 | — | 0100-giac-1.js |
| casCheck | 4049 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4157 | 5 | — | 0100-giac-1.js |
| casDefinite | 4167 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4219 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4251 | 23 | — | 0100-giac-1.js |
| topSplit | 4275 | 9 | — | 0100-giac-1.js |
| casAngled | 4290 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4296 | 12 | — | 0100-giac-1.js |
| casTry | 4308 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4443 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4462 | 65 | — | 0100-giac-1.js |
| topArgs | 4528 | 10 | — | 0100-giac-1.js |
| engineForm | 4542 | 77 | — | 0100-giac-1.js |
| exactAgain | 4630 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4641 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4678 | 15 | — | 0100-giac-1.js |
| quantityName | 4693 | 1 | — | 0100-giac-1.js |
| dimText | 4695 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4707 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4712 | 25 | — | 0100-giac-1.js |
| showPreview | 4745 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4757 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4758 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4759 | 35 | — | 0100-giac-1.js |
| inchHint | 4797 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4808 | 1 | — | 0100-giac-1.js |
| symbolNote | 4811 | 20 | — | 0100-giac-1.js |
| inchNote | 4831 | 11 | — | 0100-giac-1.js |
| cutMessage | 4843 | 6 | — | 0100-giac-1.js |
| commit | 4862 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4874 | 248 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5137 | 1 | — | 0100-giac-1.js |
| keptStale | 5138 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5140 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5144 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5151 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5195 | 19 | — | 0100-giac-1.js |
| releaseKept | 5216 | 31 | kept | 0100-giac-1.js |
| keptCut | 5252 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5300 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5324 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5334 | 16 | — | 0100-giac-1.js |
| definitionMade | 5350 | 27 | — | 0100-giac-1.js |
| setInput | 5378 | 8 | — | 0100-giac-1.js |
| ansResolved | 5392 | 13 | — | 0110-giac-2.js |
| ansAgain | 5410 | 22 | ansLater | 0110-giac-2.js |
| announce | 5455 | 7 | — | 0110-giac-2.js |
| formBoxes | 5488 | 1 | — | 0110-giac-2.js |
| cfRow | 5490 | 1 | — | 0110-giac-2.js |
| cfCol | 5491 | 1 | — | 0110-giac-2.js |
| cfOp | 5492 | 1 | — | 0110-giac-2.js |
| cfBig | 5493 | 1 | — | 0110-giac-2.js |
| cfT | 5494 | 1 | — | 0110-giac-2.js |
| cfLbl | 5495 | 1 | — | 0110-giac-2.js |
| textWidth | 5595 | 1 | — | 0110-giac-2.js |
| cfTeX | 5597 | 1 | — | 0110-giac-2.js |
| renderTeX | 5598 | 4 | — | 0110-giac-2.js |
| scanBox | 5606 | 11 | — | 0110-giac-2.js |
| boxText | 5618 | 5 | — | 0110-giac-2.js |
| isName | 5623 | 1 | — | 0110-giac-2.js |
| asUnknown | 5626 | 5 | — | 0110-giac-2.js |
| formUnknown | 5634 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5636 | 9 | — | 0110-giac-2.js |
| formVar | 5646 | 5 | — | 0110-giac-2.js |
| formValue | 5651 | 10 | — | 0110-giac-2.js |
| eqNames | 5662 | 4 | — | 0110-giac-2.js |
| countEq | 5666 | 1 | — | 0110-giac-2.js |
| formProblems | 5668 | 36 | — | 0110-giac-2.js |
| formMissing | 5705 | 9 | — | 0110-giac-2.js |
| openForm | 5715 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5836 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5898 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5922 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5972 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5976 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6011 | 7 | — | 0110-giac-2.js |
| showCellPos | 6018 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6023 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6051 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6061 | 1 | — | 0110-giac-2.js |
| buildEquations | 6062 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6096 | 2 | — | 0110-giac-2.js |
| removeEquation | 6098 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6109 | 6 | — | 0110-giac-2.js |
| eqSide | 6116 | 5 | — | 0110-giac-2.js |
| solveExpr | 6121 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6135 | 4 | — | 0110-giac-2.js |
| closeForm | 6139 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6151 | 4 | — | 0110-giac-2.js |
| focusBox | 6158 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6167 | 11 | — | 0110-giac-2.js |
| formEnter | 6181 | 17 | — | 0110-giac-2.js |
| formChanged | 6198 | 63 | — | 0110-giac-2.js |
| revealResult | 6265 | 14 | — | 0110-giac-2.js |
| formInsert | 6280 | 17 | — | 0110-giac-2.js |
| formCalculate | 6297 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6322 | 8 | — | 0110-giac-2.js |
| formRestore | 6330 | 8 | — | 0110-giac-2.js |
| formRemember | 6339 | 19 | — | 0110-giac-2.js |
| keepDraft | 6361 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6366 | 5 | — | 0110-giac-2.js |
| formStep | 6372 | 14 | — | 0110-giac-2.js |
| formClear | 6386 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6397 | 23 | — | 0110-giac-2.js |
| matrixCells | 6421 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6431 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6444 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6461 | 6 | — | 0110-giac-2.js |
| pasteValue | 6469 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6477 | 10 | — | 0110-giac-2.js |
| pastedValues | 6488 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6499 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6554 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6562 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6591 | 27 | — | 0110-giac-2.js |
| parseBlock | 6618 | 17 | — | 0110-giac-2.js |
| formPaste | 6635 | 42 | — | 0110-giac-2.js |
| splitTop | 6679 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6690 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6733 | 8 | — | 0110-giac-2.js |
| hasX | 6747 | 1 | — | 0110-giac-2.js |
| hasVar | 6748 | 1 | — | 0110-giac-2.js |
| r6 | 6749 | 1 | — | 0110-giac-2.js |
| eqVars | 6750 | 4 | — | 0110-giac-2.js |
| formGraphable | 6754 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6774 | 11 | — | 0110-giac-2.js |
| around | 6785 | 1 | — | 0110-giac-2.js |
| pairText | 6786 | 1 | — | 0110-giac-2.js |
| formGraph | 6787 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6871 | 11 | — | 0120-giac-3.js |
| plotSystem | 6883 | 15 | — | 0120-giac-3.js |
| matrixRows | 6909 | 15 | — | 0120-giac-3.js |
| graphRoute | 6924 | 32 | — | 0120-giac-3.js |
| graphOf | 6956 | 23 | — | 0120-giac-3.js |
| graphLabel | 6980 | 2 | — | 0120-giac-3.js |
| plottable | 6987 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6996 | 1 | — | 0120-giac-3.js |
| beforeClose | 6998 | 4 | — | 0120-giac-3.js |
| selectBox | 7004 | 17 | — | 0120-giac-3.js |
| firstPart | 7023 | 5 | — | 0120-giac-3.js |
| referenceParts | 7039 | 5 | — | 0120-giac-3.js |
| referenceText | 7044 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7045 | 1 | — | 0120-giac-3.js |
| lineRefs | 7046 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7047 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7069 | 18 | — | 0120-giac-3.js |
| insertText | 7090 | 7 | — | 0120-giac-3.js |
| wrapValue | 7097 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7111 | 7 | — | 0120-giac-3.js |
| roundHowText | 7119 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7125 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7150 | 4 | — | 0120-giac-3.js |
| halfUlp | 7155 | 5 | — | 0120-giac-3.js |
| applyUnc | 7162 | 9 | — | 0120-giac-3.js |
| settlePM | 7175 | 1 | — | 0120-giac-3.js |
| settleUnc | 7180 | 21 | — | 0120-giac-3.js |
| pmRight | 7219 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7220 | 1 | — | 0120-giac-3.js |
| lossKind | 7221 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7236 | 1 | — | 0120-giac-3.js |
| lossFound | 7239 | 17 | — | 0120-giac-3.js |
| settleLoss | 7258 | 31 | — | 0120-giac-3.js |
| lossPreview | 7291 | 6 | — | 0120-giac-3.js |
| calcKept | 7302 | 11 | — | 0120-giac-3.js |
| decParts | 7314 | 6 | — | 0120-giac-3.js |
| sigDigits | 7321 | 1 | — | 0120-giac-3.js |
| roundSig | 7323 | 12 | — | 0120-giac-3.js |
| decAgree | 7336 | 7 | — | 0120-giac-3.js |
| curPrecision | 7344 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7348 | 1 | — | 0120-giac-3.js |
| ansBack | 7364 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7383 | 1 | — | 0120-giac-3.js |
| bigTried | 7384 | 1 | — | 0120-giac-3.js |
| hpGet | 7385 | 1 | — | 0120-giac-3.js |
| lineUsable | 7387 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7389 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7393 | 5 | — | 0120-giac-3.js |
| refApprox | 7399 | 10 | — | 0120-giac-3.js |
| refineRefs | 7413 | 23 | — | 0120-giac-3.js |
| lineAgain | 7439 | 1 | — | 0120-giac-3.js |
| bigExact | 7440 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7482 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7494 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7500 | 4 | — | 0120-giac-3.js |
| insertResult | 7505 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7543 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7552 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7554 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7560 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7561 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7569 | 1 | — | 0120-giac-3.js |
| renderHistory | 7577 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7616 | 4 | — | 0120-giac-3.js |
| drawOlder | 7620 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7635 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7639 | 12 | — | 0120-giac-3.js |
| historyItem | 7652 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7715 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7741 | 16 | — | 0120-giac-3.js |
| oneItems | 7762 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7763 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7764 | 11 | — | 0120-giac-3.js |
| oneLines | 7775 | 14 | — | 0120-giac-3.js |
| edgeFade | 7791 | 6 | — | 0120-giac-3.js |
| fadeSel | 7801 | 1 | — | 0120-giac-3.js |
| fadesIn | 7802 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7815 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7824 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7850 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7901 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7902 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7910 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7942 | 89 | — | 0120-giac-3.js |
| functionOfX | 8034 | 8 | — | 0120-giac-3.js |
| outerParens | 8043 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8062 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8121 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8131 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8141 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8154 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8158 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8170 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8181 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8184 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8204 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8210 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8211 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8218 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8245 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8265 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8375 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8417 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8606 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8671 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8703 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8723 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9835 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9847 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9870 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9873 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9877 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9894 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9895 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9907 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9918 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9980 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10019 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10134 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10176 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10183 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10184 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10197 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10198 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10199 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10205 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10231 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10239 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10305 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10347 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10356 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10365 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10374 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10384 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10398 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10414 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10419 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10431 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10432 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10433 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10434 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10438 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10441 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10452 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10453 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10468 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10482 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10483 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10485 | 30 | — | 0150-a-line-of-the.js |
| editDependents | 10517 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10532 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10533 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10544 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10557 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10591 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10603 | 129 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10733 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10742 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10759 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10768 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10789 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10795 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10816 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10822 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10832 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10847 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10879 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10884 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10923 | 15 | tapRef, undoText | 0150-a-line-of-the.js |
| panel | 10942 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10986 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11053 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11061 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11081 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11086 | 14 | — | 0160-examples.js |
| runStarter | 11100 | 6 | nextOpts | 0160-examples.js |
| useExample | 11248 | 5 | — | 0160-examples.js |
| openExamples | 11253 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11287 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11322 | 7 | — | 0170-catalogs.js |
| catName | 11366 | 1 | — | 0170-catalogs.js |
| openCatalog | 11501 | 73 | — | 0170-catalogs.js |
| catalogRow | 11574 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11607 | 11 | — | 0170-catalogs.js |
| useItem | 11618 | 5 | — | 0170-catalogs.js |
| unitText | 11660 | 5 | — | 0170-catalogs.js |
| loadSugData | 11665 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11672 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11700 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11711 | 15 | — | 0170-catalogs.js |
| unitsIn | 11728 | 14 | — | 0170-catalogs.js |
| unitNote | 11742 | 1 | — | 0170-catalogs.js |
| conversionChips | 11744 | 13 | — | 0170-catalogs.js |
| nameChips | 11759 | 40 | — | 0170-catalogs.js |
| unitCategory | 11800 | 4 | — | 0170-catalogs.js |
| showSuggest | 11804 | 11 | — | 0170-catalogs.js |
| applySuggest | 11816 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11837 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11877 | 62 | — | 0170-catalogs.js |
| argContext | 11944 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11962 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11997 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12025 | 1 | — | 0180-plot.js |
| topParts | 12027 | 12 | — | 0180-plot.js |
| topEquals | 12040 | 9 | — | 0180-plot.js |
| lineItems | 12052 | 28 | — | 0180-plot.js |
| equal2dKey | 12084 | 1 | — | 0180-plot.js |
| equal2dFor | 12085 | 9 | — | 0180-plot.js |
| plotItems | 12094 | 7 | — | 0180-plot.js |
| boxKind | 12102 | 1 | — | 0180-plot.js |
| tRange | 12104 | 1 | — | 0180-plot.js |
| sampleCurve | 12106 | 27 | — | 0180-plot.js |
| marchCells | 12135 | 48 | — | 0180-plot.js |
| gridAxis | 12183 | 1 | — | 0180-plot.js |
| computeImplicit | 12185 | 45 | — | 0180-plot.js |
| implicitWindow | 12231 | 8 | — | 0180-plot.js |
| shownExpr | 12242 | 1 | — | 0180-plot.js |
| setItems | 12243 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12280 | 1 | — | 0190-sliders.js |
| sliderLetters | 12282 | 13 | — | 0190-sliders.js |
| withSliders | 12296 | 4 | — | 0190-sliders.js |
| sliderOf | 12303 | 9 | — | 0190-sliders.js |
| sliderSet | 12312 | 5 | — | 0190-sliders.js |
| sliderNum | 12318 | 5 | — | 0190-sliders.js |
| sliderValues | 12323 | 5 | — | 0190-sliders.js |
| sliderShown | 12328 | 1 | — | 0190-sliders.js |
| sliderBox | 12331 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12457 | 22 | — | 0190-sliders.js |
| sliderGif | 12481 | 39 | — | 0190-sliders.js |
| frameWithBand | 12521 | 12 | — | 0190-sliders.js |
| closedCurve | 12535 | 6 | — | 0190-sliders.js |
| selfCrossings | 12547 | 35 | — | 0190-sliders.js |
| crossesItself | 12582 | 38 | — | 0190-sliders.js |
| overlapShare | 12623 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12659 | 1 | — | 0190-sliders.js |
| curveValue | 12660 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12674 | 23 | — | 0190-sliders.js |
| computeCurves | 12697 | 9 | — | 0190-sliders.js |
| curvesBox | 12707 | 8 | — | 0190-sliders.js |
| drawCurves | 12715 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12735 | 10 | — | 0190-sliders.js |
| openPlot | 12745 | 174 | — | 0190-sliders.js |
| openPlotWith | 12927 | 30 | — | 0190-sliders.js |
| askEngine | 12963 | 4 | — | 0190-sliders.js |
| numValue | 12971 | 4 | — | 0190-sliders.js |
| exactText | 12976 | 4 | — | 0190-sliders.js |
| applyPending | 12981 | 35 | — | 0190-sliders.js |
| compute | 13016 | 84 | — | 0190-sliders.js |
| autoView | 13100 | 50 | — | 0190-sliders.js |
| ctlRoom | 13151 | 4 | — | 0190-sliders.js |
| withoutRoom | 13156 | 5 | — | 0190-sliders.js |
| gifRoom | 13162 | 5 | — | 0190-sliders.js |
| niceStep | 13167 | 6 | — | 0190-sliders.js |
| engineNum | 13174 | 3 | — | 0190-sliders.js |
| fmt | 13178 | 7 | — | 0190-sliders.js |
| gridValues | 13187 | 8 | — | 0190-sliders.js |
| viewOk | 13196 | 4 | — | 0190-sliders.js |
| draw | 13200 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13311 | 27 | — | 0190-sliders.js |
| shortValue | 13340 | 10 | — | 0190-sliders.js |
| zoom | 13350 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13381 | 134 | — | 0190-sliders.js |
| showPoint | 13515 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13541 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13587 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13588 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13593 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13609 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13613 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13614 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13629 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13655 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13662 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13677 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13718 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13722 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13723 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13725 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13734 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13745 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13756 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13767 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13791 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13804 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13825 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13832 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13839 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13858 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13876 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13878 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13891 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13920 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13925 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13938 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13946 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13948 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13967 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13990 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13996 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14003 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14022 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14048 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14060 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14073 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14080 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14081 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14083 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14084 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14090 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14107 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14134 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14201 | 56 | — | 0230-area.js |
| syncAreaBox | 14258 | 8 | — | 0230-area.js |
| setAreaOpen | 14268 | 11 | — | 0230-area.js |
| revToggled | 14281 | 11 | — | 0230-area.js |
| revFailed | 14300 | 6 | — | 0230-area.js |
| revLit | 14306 | 1 | — | 0230-area.js |
| revTo3d | 14307 | 25 | — | 0230-area.js |
| revHint | 14334 | 5 | — | 0230-area.js |
| revReady | 14341 | 7 | — | 0230-area.js |
| buildShapes | 14352 | 27 | — | 0230-area.js |
| buildShapes2d | 14379 | 1 | — | 0230-area.js |
| drawShape2d | 14382 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14393 | 19 | — | 0230-area.js |
| areaG | 14412 | 1 | — | 0230-area.js |
| areaTyped | 14416 | 1 | — | 0230-area.js |
| areaPairChanged | 14417 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14484 | 16 | — | 0230-area.js |
| findCrossings | 14502 | 32 | — | 0230-area.js |
| niceNumber | 14536 | 14 | — | 0230-area.js |
| short | 14550 | 1 | — | 0230-area.js |
| numberPart | 14552 | 4 | — | 0230-area.js |
| splitRoots | 14557 | 8 | — | 0230-area.js |
| computeArea | 14568 | 9 | — | 0230-area.js |
| areaKey | 14578 | 4 | — | 0230-area.js |
| showAreaMode | 14582 | 7 | — | 0230-area.js |
| setAreaMode | 14589 | 11 | — | 0230-area.js |
| revealArea | 14601 | 9 | — | 0230-area.js |
| computeAreaOnly | 14611 | 72 | — | 0230-area.js |
| numberPartVec | 14683 | 1 | — | 0230-area.js |
| seriesY | 14686 | 11 | — | 0230-area.js |
| drawArea | 14697 | 88 | — | 0230-area.js |
| fmtK | 14786 | 5 | — | 0230-area.js |
| revState | 14792 | 4 | — | 0230-area.js |
| revUndoable | 14796 | 12 | — | 0230-area.js |
| revRestore | 14808 | 7 | — | 0230-area.js |
| revOpen | 14816 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14835 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14836 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14838 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14841 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14850 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14853 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14865 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14899 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14906 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14914 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14934 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14944 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14948 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15003 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15005 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15143 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15170 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15249 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15391 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15423 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15436 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15452 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15453 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15455 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15467 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15480 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15487 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15491 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15502 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15708 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15725 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15891 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15909 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15912 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15936 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15956 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15963 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15988 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16001 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16067 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16180 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16215 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16228 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16257 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16279 | 1 | — | 0260-volume.js |
| shapeTo3d | 16281 | 7 | — | 0260-volume.js |
| buildVolume3d | 16288 | 141 | — | 0260-volume.js |
| volumeAuto | 16431 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16443 | 5 | — | 0260-volume.js |
| drawSphere | 16450 | 25 | — | 0260-volume.js |
| clearVolume | 16476 | 8 | — | 0260-volume.js |
| setVolumeShade | 16486 | 14 | — | 0260-volume.js |
| solidNow | 16508 | 7 | — | 0260-volume.js |
| showSolidValues | 16515 | 17 | — | 0260-volume.js |
| solidRefresh | 16533 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16538 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16545 | 30 | — | 0260-volume.js |
| volumeSetup | 16576 | 10 | — | 0260-volume.js |
| realRegion | 16596 | 9 | — | 0260-volume.js |
| findRealRegion | 16605 | 58 | — | 0260-volume.js |
| signChanges | 16664 | 9 | — | 0260-volume.js |
| polar | 16673 | 1 | — | 0260-volume.js |
| regionExpr | 16676 | 6 | — | 0260-volume.js |
| regionNumeric | 16684 | 10 | — | 0260-volume.js |
| regionDigits | 16695 | 1 | — | 0260-volume.js |
| regionExact | 16701 | 1 | — | 0260-volume.js |
| regionIntegral | 16704 | 9 | — | 0260-volume.js |
| aboutValue | 16714 | 1 | — | 0260-volume.js |
| computeVolume | 16717 | 32 | — | 0260-volume.js |
| encOffer | 16752 | 9 | — | 0260-volume.js |
| computeSurface | 16763 | 64 | — | 0260-volume.js |
| encD | 16850 | 1 | — | 0260-volume.js |
| encGrid | 16852 | 5 | — | 0260-volume.js |
| encParts | 16858 | 22 | — | 0260-volume.js |
| encEdge | 16882 | 14 | — | 0260-volume.js |
| nearSimples | 16897 | 12 | — | 0260-volume.js |
| nearSimple | 16909 | 1 | — | 0260-volume.js |
| shiftSq | 16911 | 1 | — | 0260-volume.js |
| encValues | 16913 | 1 | — | 0260-volume.js |
| encRound | 16915 | 39 | — | 0260-volume.js |
| encRect | 16956 | 33 | — | 0260-volume.js |
| encSum | 16991 | 28 | — | 0260-volume.js |
| encNumeric | 17021 | 6 | — | 0260-volume.js |
| encText | 17028 | 12 | — | 0260-volume.js |
| encExpr | 17042 | 13 | — | 0260-volume.js |
| encIntegral | 17057 | 20 | — | 0260-volume.js |
| encRegion | 17080 | 34 | — | 0260-volume.js |
| computeEnclosed | 17115 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17204 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17205 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17219 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17236 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17238 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17337 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17409 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17426 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17426 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17428 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17435 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17450 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17458 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17464 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17498 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17508 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17519 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17603 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17609 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17627 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17700 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17702 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17711 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17736 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17767 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17833 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17853 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17866 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17877 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17878 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17884 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17934 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17935 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17941 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17965 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17974 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18005 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18012 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18015 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18022 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18040 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18044 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18059 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18064 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18065 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18240 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18253 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18303 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18311 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18327 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18361 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18379 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18380 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18387 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18393 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18405 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18410 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18425 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18444 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18465 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18515 | 10 | — | 0290-3d-plot-1.js |
| labText | 18526 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18529 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18530 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18541 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18556 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18561 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18580 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18595 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18624 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18626 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18628 | 1 | — | 0290-3d-plot-1.js |
| digits | 18630 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18640 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18644 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18651 | 29 | — | 0290-3d-plot-1.js |
| digText | 18681 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18690 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18692 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18694 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18698 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18710 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18790 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18799 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18815 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18822 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18986 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19013 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19042 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19063 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19075 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19088 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19101 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19161 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19164 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19193 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19271 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19302 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19344 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19390 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19397 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19403 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19412 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19417 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19423 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19424 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19425 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19429 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19430 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19431 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19439 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19491 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19515 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19572 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19602 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19633 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19657 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19664 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19719 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19726 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19937 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19956 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19999 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20002 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20003 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20005 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20009 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20015 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20130 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20178 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20198 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20333 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20346 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20403 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20524 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20689 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20732 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20932 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20953 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20955 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20966 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20985 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21016 | 1 | — | 0310-3d-plot-3.js |
| pp | 21018 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21021 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21028 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21038 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21045 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21083 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21123 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21131 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21138 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21168 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21170 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21177 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21194 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21208 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21283 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21398 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21468 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21497 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21550 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21575 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21634 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21646 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21898 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21902 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22685 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22698 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22719 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22750 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22970 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22971 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22973 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22982 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22983 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22985 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22988 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22989 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22995 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23006 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23007 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23020 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23053 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23065 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23085 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23108 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23132 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23153 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23168 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23188 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23213 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23223 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23246 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23275 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23797 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23803 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23805 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23824 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23882 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23886 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23892 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23900 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23912 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24112 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24115 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24118 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24119 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24120 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24146 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24153 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24165 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24174 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24194 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24217 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24223 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24227 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24246 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24284 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24328 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24362 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24364 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24365 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24371 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24373 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24385 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24398 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24410 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24421 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24440 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24453 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24475 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24482 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24494 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24499 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24544 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24572 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24587 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24624 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24692 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24901 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24926 | 14 | — | 0380-user-definitions.js |
| noteNames | 24941 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24957 | 26 | — | 0380-user-definitions.js |
| renameDef | 24987 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 24996 | 1 | — | 0380-user-definitions.js |
| openDefs | 24997 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25144 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25152 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25170 | 9 | — | 0390-exchange-rates.js |
| openRates | 25179 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25213 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 25220 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25231 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25241 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25276 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25291 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25302 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25315 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25328 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25329 | 44 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25376 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25389 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25396 | 12 | — | 0400-history-search-selection.js |
| selMore | 25408 | 59 | — | 0400-history-search-selection.js |
| numbersTo | 25468 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25473 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25484 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25488 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25501 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25506 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25531 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25556 | 12 | — | 0410-memory-keys.js |
| showMemory | 25568 | 4 | — | 0410-memory-keys.js |
| memOp | 25572 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25625 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25642 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25652 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25658 | 5 | — | 0420-what-is-new.js |
| closeNews | 25665 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25666 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25711 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25734 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25735 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25738 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25749 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25751 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25780 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25790 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25795 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25804 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25854 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25856 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25872 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25881 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25889 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25906 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 25928 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25946 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25953 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25969 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25972 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25978 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25987 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25997 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26008 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26031 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26052 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26053 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26067 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26073 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26079 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26094 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26198 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26205 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26233 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26239 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26248 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26255 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26264 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26269 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26274 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26275 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26276 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26285 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26290 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26301 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26308 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26332 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26335 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26352 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26383 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26390 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26393 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26396 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26400 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26411 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26430 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26645 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26663 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26665 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26673 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26676 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26685 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26692 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26699 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26727 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26728 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26732 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26744 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26758 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26820 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26853 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 26942 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26955 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26988 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27051 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27053 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27089 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27096 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27098 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27099 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27101 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27101 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27102 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27104 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27106 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27107 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27110 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27114 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27114 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27116 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27117 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27118 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27120 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27122 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27135 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27141 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27144 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27145 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27149 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27210 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27220 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27230 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27333 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27408 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27458 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27531 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27571 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27576 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27582 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27640 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27647 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27649 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27669 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27670 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27671 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27673 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27676 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27677 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27723 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27738 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27742 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27748 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27754 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27800 | 1 | — | 0450-conversion.js |
| fuelFrom | 27801 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27804 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27823 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27825 | 5 | — | 0460-statistics-1.js |
| statNum | 27831 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27846 | 5 | — | 0460-statistics-1.js |
| statVal | 27855 | 4 | — | 0460-statistics-1.js |
| statPlain | 27866 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27887 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27899 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27910 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27923 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27930 | 4 | — | 0460-statistics-1.js |
| statMedian | 27940 | 1 | — | 0460-statistics-1.js |
| statSum | 27944 | 5 | — | 0460-statistics-1.js |
| statOne | 27950 | 17 | — | 0460-statistics-1.js |
| allSame | 27970 | 1 | — | 0460-statistics-1.js |
| statLine | 27973 | 17 | — | 0460-statistics-1.js |
| statR2 | 27992 | 10 | — | 0460-statistics-1.js |
| statModels | 28003 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28122 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28132 | 14 | — | 0460-statistics-1.js |
| slipKey | 28174 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28176 | 155 | — | 0460-statistics-1.js |
| importDecode | 28346 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28363 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28384 | 7 | — | 0460-statistics-1.js |
| importParse | 28392 | 33 | — | 0460-statistics-1.js |
| importFailText | 28425 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28436 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28451 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28526 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28550 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28556 | 2 | — | 0460-statistics-1.js |
| noteWord | 28559 | 1 | — | 0460-statistics-1.js |
| noteUses | 28561 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28570 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29221 | 9 | — | 0460-statistics-1.js |
| DISTS | 29231 | 7 | — | 0460-statistics-1.js |
| distCheck | 29240 | 7 | — | 0460-statistics-1.js |
| distPdf | 29248 | 14 | — | 0460-statistics-1.js |
| distMoments | 29263 | 7 | — | 0470-statistics-2.js |
| distRange | 29270 | 8 | — | 0470-statistics-2.js |
| distExpr | 29284 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29301 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29344 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29372 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29388 | 8 | — | 0470-statistics-2.js |
| tickNum | 29396 | 1 | — | 0470-statistics-2.js |
| binStep | 29400 | 10 | — | 0470-statistics-2.js |
| statPoly | 29411 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29432 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29434 | 1 | — | 0470-statistics-2.js |
| statsWith | 29438 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29444 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30144 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30507 | 1 | — | 0480-tools-1.js |
| toolMatches | 30508 | 6 | — | 0480-tools-1.js |
| toolTexts | 30519 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30532 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30541 | 4 | — | 0480-tools-1.js |
| toolMoment | 30550 | 1 | — | 0480-tools-1.js |
| toolCopy | 30551 | 1 | — | 0480-tools-1.js |
| toolKeep | 30552 | 1 | — | 0480-tools-1.js |
| toolMemo | 30554 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30555 | 1 | — | 0480-tools-1.js |
| itApi | 30556 | 8 | — | 0480-tools-1.js |
| loadCAD | 30565 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30571 | 4 | — | 0480-tools-1.js |
| cadApi | 30575 | 12 | — | 0480-tools-1.js |
| openCAD | 30587 | 4 | — | 0480-tools-1.js |
| pickCad | 30593 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30618 | 8 | — | 0480-tools-1.js |
| cadArrived | 30626 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30653 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30656 | 4 | — | 0480-tools-1.js |
| arApi | 30662 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30669 | 3 | — | 0480-tools-1.js |
| loadTech | 30675 | 4 | — | 0480-tools-1.js |
| jsonOf | 30679 | 1 | — | 0480-tools-1.js |
| techApi | 30680 | 23 | — | 0480-tools-1.js |
| openTech | 30703 | 3 | — | 0480-tools-1.js |
| addToolLine | 30708 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 30721 | 1 | — | 0480-tools-1.js |
| itKindOf | 30726 | 15 | — | 0480-tools-1.js |
| itWork | 30741 | 4 | — | 0480-tools-1.js |
| itPreview | 30746 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30754 | 6 | — | 0480-tools-1.js |
| updateItBand | 30763 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30779 | 3 | — | 0480-tools-1.js |
| useTool | 30782 | 11 | — | 0480-tools-1.js |
| toolRow | 30793 | 5 | — | 0480-tools-1.js |
| openTools | 30798 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30841 | 2 | — | 0480-tools-1.js |
| PV | 30844 | 23 | — | 0480-tools-1.js |
| PHYS | 30869 | 144 | — | 0480-tools-1.js |
| sigDigits | 31014 | 8 | — | 0480-tools-1.js |
| sigRound | 31024 | 13 | — | 0480-tools-1.js |
| unitShow | 31038 | 1 | — | 0480-tools-1.js |
| supNum | 31039 | 1 | — | 0480-tools-1.js |
| unitDim | 31042 | 8 | — | 0480-tools-1.js |
| physValue | 31052 | 11 | — | 0480-tools-1.js |
| physParse | 31064 | 6 | — | 0480-tools-1.js |
| physSolve | 31071 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31111 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31308 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31309 | 1 | — | 0480-tools-1.js |
| prRng | 31312 | 5 | — | 0480-tools-1.js |
| prGcd | 31317 | 1 | — | 0480-tools-1.js |
| prQ | 31318 | 1 | — | 0480-tools-1.js |
| prQtext | 31319 | 1 | — | 0480-tools-1.js |
| prPoly | 31322 | 9 | — | 0480-tools-1.js |
| prMake | 31332 | 75 | — | 0480-tools-1.js |
| prSteps | 31408 | 1 | — | 0480-tools-1.js |
| prAsk | 31409 | 6 | — | 0480-tools-1.js |
| prAnswer | 31416 | 8 | — | 0480-tools-1.js |
| prParts | 31425 | 7 | — | 0480-tools-1.js |
| prJudge | 31433 | 23 | — | 0480-tools-1.js |
| prHint | 31457 | 11 | — | 0480-tools-1.js |
| prRedo | 31468 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31469 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31470 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31474 | 2 | — | 0480-tools-1.js |
| prIsIT | 31476 | 1 | — | 0480-tools-1.js |
| prSub | 31477 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31478 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31479 | 76 | — | 0480-tools-1.js |
| prAskIT | 31555 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31581 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31593 | 18 | — | 0480-tools-1.js |
| prHintIT | 31612 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31640 | 32 | — | 0480-tools-1.js |
| itGoName | 31788 | 6 | — | 0490-tools-2.js |
| itGo | 31794 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31799 | 23 | — | 0490-tools-2.js |
| openITIndex | 31822 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31836 | 13 | — | 0490-tools-2.js |
| prPrint | 31849 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31859 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31969 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32053 | 1 | — | 0490-tools-2.js |
| cardOf | 32062 | 1 | — | 0490-tools-2.js |
| levelName | 32063 | 1 | — | 0490-tools-2.js |
| openLearn | 32064 | 30 | — | 0490-tools-2.js |
| cardGraph | 32095 | 34 | — | 0490-tools-2.js |
| cardExample | 32132 | 18 | — | 0490-tools-2.js |
| cardSection | 32150 | 1 | — | 0490-tools-2.js |
| symLearned | 32167 | 1 | — | 0490-tools-2.js |
| symDictInto | 32168 | 26 | — | 0490-tools-2.js |
| symExample | 32196 | 5 | — | 0490-tools-2.js |
| symSlider | 32202 | 25 | — | 0490-tools-2.js |
| openSymCard | 32228 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32255 | 33 | — | 0490-tools-2.js |
| openCard | 32289 | 34 | — | 0490-tools-2.js |
| autoArgs | 32324 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32334 | 27 | — | 0490-tools-2.js |
| keyWhere | 32365 | 8 | — | 0490-tools-2.js |
| howShown | 32373 | 1 | — | 0490-tools-2.js |
| howGo | 32374 | 1 | — | 0490-tools-2.js |
| howRow | 32375 | 9 | — | 0490-tools-2.js |
| cardForLine | 32385 | 24 | — | 0490-tools-2.js |
| cardKeys | 32410 | 1 | — | 0490-tools-2.js |
| cardHow | 32415 | 7 | — | 0490-tools-2.js |
| lsE | 32423 | 1 | — | 0490-tools-2.js |
| lsS | 32424 | 1 | — | 0490-tools-2.js |
| lessonFill | 32435 | 10 | — | 0490-tools-2.js |
| prHow | 32446 | 1 | — | 0490-tools-2.js |
| unitSheet | 32449 | 10 | — | 0490-tools-2.js |
| newestLine | 32462 | 1 | — | 0490-tools-2.js |
| openToolId | 32463 | 1 | — | 0490-tools-2.js |
| open3dTry | 32464 | 7 | — | 0490-tools-2.js |
| needLine | 32471 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32472 | 36 | — | 0490-tools-2.js |
| openAppCard | 32508 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32527 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32532 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32540 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32552 | 8 | — | 0500-lists.js |
| openLists | 32560 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32570 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32627 | 2 | — | 0510-result-actions.js |
| copyActs | 32629 | 1 | — | 0510-result-actions.js |
| valueSheet | 32630 | 6 | — | 0510-result-actions.js |
| resultSheet | 32638 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32652 | 7 | — | 0510-result-actions.js |
| keepResult | 32664 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32827 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33029 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33062 | 10 | — | 0520-settings.js |
| fitBar | 33076 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33087 | 10 | — | 0520-settings.js |
| precisionSheet | 33098 | 14 | — | 0520-settings.js |
| cycle | 33112 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33138 | 5 | — | 0530-about.js |
| shareApp | 33144 | 6 | — | 0530-about.js |
| sendFeedback | 33152 | 9 | — | 0530-about.js |
| openAbout | 33161 | 51 | — | 0530-about.js |
| loadLicenses | 33213 | 10 | — | 0530-about.js |
| openLicenses | 33223 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 33256 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33293 | 5 | — | 0540-pro.js |
| openTerms | 33301 | 1 | — | 0540-pro.js |
| cautionLine | 33307 | 4 | — | 0540-pro.js |
| joinSentences | 33312 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33317 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33329 | 1 | — | 0540-pro.js |
| PRO_LINE | 33331 | 24 | — | 0540-pro.js |
| PRO_INFO | 33356 | 32 | — | 0540-pro.js |
| proFeatures | 33392 | 7 | — | 0540-pro.js |
| proIco | 33422 | 6 | — | 0540-pro.js |
| freeFeatures | 33429 | 6 | — | 0540-pro.js |
| openPro | 33435 | 7 | — | 0540-pro.js |
| proStrip | 33446 | 18 | — | 0540-pro.js |
| fillPro | 33464 | 78 | — | 0540-pro.js |
| buyPro | 33542 | 4 | — | 0540-pro.js |
| restorePro | 33546 | 5 | — | 0540-pro.js |
| proChanged | 33552 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33568 | 30 | — | 0550-export.js |
| plainNumber | 33599 | 5 | — | 0550-export.js |
| clearHistImport | 33612 | 4 | histImport | 0550-export.js |
| importHistory | 33616 | 6 | histImport | 0550-export.js |
| csvContext | 33637 | 6 | — | 0550-export.js |
| readContext | 33643 | 13 | — | 0550-export.js |
| mapSnapshot | 33656 | 1 | — | 0550-export.js |
| fitFormOk | 33661 | 1 | — | 0550-export.js |
| histArith | 33662 | 16 | — | 0550-export.js |
| histValueOk | 33678 | 1 | — | 0550-export.js |
| histDec | 33686 | 1 | — | 0550-export.js |
| histKindCell | 33692 | 1 | — | 0550-export.js |
| histSolFits | 33698 | 7 | — | 0550-export.js |
| histValueFits | 33708 | 14 | — | 0550-export.js |
| histToolFromFile | 33726 | 15 | — | 0550-export.js |
| histKeyExpr | 33742 | 1 | — | 0550-export.js |
| histFromComma | 33744 | 7 | — | 0550-export.js |
| histFromFile | 33755 | 6 | — | 0550-export.js |
| histExprFromFile | 33764 | 4 | — | 0550-export.js |
| histMinute | 33770 | 1 | — | 0550-export.js |
| histFileSame | 33783 | 24 | — | 0550-export.js |
| histAnswerKey | 33810 | 6 | — | 0550-export.js |
| histSameLine | 33816 | 7 | — | 0550-export.js |
| renumberRead | 33827 | 13 | histNo | 0550-export.js |
| histTimeFromFile | 33841 | 6 | — | 0550-export.js |
| parseHistoryFile | 33848 | 69 | — | 0550-export.js |
| histCsvKey | 33924 | 1 | — | 0550-export.js |
| readHistoryFile | 33933 | 69 | histPinned | 0550-export.js |
| historyFileText | 34006 | 1 | — | 0550-export.js |
| exportHistory | 34009 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34040 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34045 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34053 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34063 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34069 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34078 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34096 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34126 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34149 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34156 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34191 | 7 | — | 0570-back-pause.js |
| resetKeys | 34202 | 20 | — | 0570-back-pause.js |
| resetSheet | 34222 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34247 | 12 | — | 0570-back-pause.js |
| undoReady | 34261 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34265 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34267 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34270 | 7 | — | 0570-back-pause.js |
| resetAll | 34277 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34307 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34313 | 10 | — | 0570-back-pause.js |
| resetUndo | 34323 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34383 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34392 | 9 | — | 0570-back-pause.js |
| plainObj | 34401 | 1 | — | 0570-back-pause.js |
| nameOk | 34403 | 1 | — | 0570-back-pause.js |
| textOk | 34404 | 1 | — | 0570-back-pause.js |
| defVarOk | 34405 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34406 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34409 | 2 | — | 0570-back-pause.js |
| backupValue | 34412 | 51 | — | 0570-back-pause.js |
| backupCheck | 34466 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34515 | 4 | — | 0570-back-pause.js |
| utf8Size | 34540 | 10 | — | 0570-back-pause.js |
| megabytes | 34550 | 1 | — | 0570-back-pause.js |
| groupedInt | 34551 | 1 | — | 0570-back-pause.js |
| backupOver | 34553 | 35 | — | 0570-back-pause.js |
| backupData | 34589 | 23 | — | 0570-back-pause.js |
| backupExport | 34612 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34649 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34663 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34681 | 13 | — | 0570-back-pause.js |
| backupArrived | 34695 | 7 | — | 0570-back-pause.js |
| backupSheet | 34703 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 34733 | 12 | — | 0570-back-pause.js |
| backupApply | 34745 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 34793 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34794 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34827 | 3 | — | 0580-boot.js |
| activeSkin | 34830 | 1 | — | 0580-boot.js |
| skinFace | 34832 | 6 | — | 0580-boot.js |
| openSettingAt | 34839 | 8 | — | 0580-boot.js |
| openThemes | 34848 | 5 | — | 0580-boot.js |
| closeSkinTip | 34858 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34859 | 21 | skinTip | 0580-boot.js |
| tellBars | 34883 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34893 | 7 | — | 0580-boot.js |
| addKeyHint | 34901 | 4 | — | 0580-boot.js |
| syncKeyHints | 34905 | 6 | — | 0580-boot.js |
| fitKeyHints | 34913 | 13 | — | 0580-boot.js |
| applyTheme | 34927 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34958 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34982 | 20 | — | 0580-boot.js |
| chooseLanguage | 35005 | 5 | — | 0580-boot.js |
| langAutoLabel | 35011 | 5 | — | 0580-boot.js |
| langAutoNote | 35016 | 1 | — | 0580-boot.js |
| setLanguage | 35017 | 25 | — | 0580-boot.js |
| boot | 35066 | 28 | — | 0580-boot.js |
| startupMark | 35099 | 8 | — | 0580-boot.js |
| startEngine | 35107 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
