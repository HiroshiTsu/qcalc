# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,616、ページの関数の一番上の関数 1,561、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22041 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29753 | 734 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28814 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23414 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21785 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4941 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26674 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24831 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15641 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33179 | 202 | settings | 0520-settings.js |
| liquidPaint | 20871 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24051 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8533 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 31457 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19865 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12884 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 18204 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15864 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18961 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20663 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30487 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28420 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25136 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31215 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16427 | 141 | volume (3D graph) | 0260-volume.js |
| applyHistEdit | 10743 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| buildRevolution | 15388 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15144 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13520 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20337 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10891 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1407 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2397 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26904 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1305 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10266 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1414 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1903 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2138 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25308 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7690 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2362 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25436 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28693 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1411 | 45 | 2 | keepLine, releaseKept |
| histSel | 1387 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1416 | 7 | 2 | liveCell, liveCellOff |
| page | 1698 | 7 | 2 | setPage, settingsChanged |
| sugData | 11768 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35244 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1387 | 4 | 2 | closeNews, showNews |
| memory | 1389 | 4 | 2 | memAdd, memOp |
| fromBand | 1417 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4918 | 3 | 2 | commit, commitWork |
| stopping | 4918 | 3 | 2 | commit, commitWork |
| skinTip | 35309 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1387 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1416 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1487 | 2 | 2 | autoFold, foldKeys |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 647 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1387 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1415 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4918 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11230 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11768 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11768 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33973 | 1 | 2 | clearHistImport, importHistory |
| S | 615 | 79 | 1 | openSettings |
| NF | 686 | 46 | 1 | applyNumFmt |
| commaMode | 686 | 36 | 1 | applyNumFmt |
| engineReady | 2965 | 11 | 1 | startEngine |
| ansNos | 1322 | 8 | 1 | setAnsNos |
| PRO | 892 | 6 | 1 | proChanged |
| keysFolded | 1947 | 6 | 1 | foldKeys |
| dualKeys | 1903 | 5 | 1 | applyDualKeys |
| histTouching | 1430 | 4 | 1 | histTouchEnd |
| rpnKeys | 1856 | 4 | 1 | buildKeypad |
| digitsSeen | 26119 | 4 | 1 | digitsMark |
| histReveal | 1420 | 3 | 1 | revealHistLine |
| pinch | 1547 | 3 | 1 | bindPinch |
| olderJob | 7690 | 3 | 1 | renderHistory |
| engineName | 33480 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| liveRes | 1415 | 2 | 1 | showPreview |
| progEl | 2075 | 2 | 1 | progBand |
| previewTimer | 2965 | 2 | 1 | exprChanged |
| busyTimer | 4918 | 2 | 1 | commitWork |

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
| saveSettings | 648 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 668 | 4 | — | 0050-number-format.js |
| localeFormat | 675 | 11 | — | 0050-number-format.js |
| groupLike | 693 | 14 | — | 0050-number-format.js |
| applyNumFmt | 708 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 727 | 13 | — | 0050-number-format.js |
| isDigit | 740 | 1 | — | 0050-number-format.js |
| ungroupDots | 746 | 4 | — | 0050-number-format.js |
| toInternal | 750 | 10 | — | 0050-number-format.js |
| toDisplay | 761 | 8 | — | 0050-number-format.js |
| mathSource | 772 | 13 | — | 0050-number-format.js |
| commaMath | 786 | 17 | — | 0050-number-format.js |
| decSign | 804 | 1 | — | 0050-number-format.js |
| digitSpaces | 816 | 20 | — | 0050-number-format.js |
| groupedRun | 839 | 11 | — | 0050-number-format.js |
| formatProblem | 851 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 893 | 8 | — | 0060-pro.js |
| proOffered | 901 | 1 | — | 0060-pro.js |
| hasPro | 902 | 1 | — | 0060-pro.js |
| proGate | 973 | 6 | — | 0060-pro.js |
| maxPrecision | 979 | 1 | — | 0060-pro.js |
| try3dLeft | 989 | 4 | — | 0060-pro.js |
| can3d | 993 | 1 | — | 0060-pro.js |
| may3d | 995 | 1 | — | 0060-pro.js |
| open3dOk | 997 | 6 | — | 0060-pro.js |
| startTry3d | 1003 | 6 | — | 0060-pro.js |
| endTry3d | 1010 | 7 | — | 0060-pro.js |
| showTry3d | 1017 | 1 | — | 0060-pro.js |
| trycadLeft | 1022 | 1 | — | 0060-pro.js |
| trycadMark | 1026 | 1 | — | 0060-pro.js |
| trycadWasOn | 1027 | 1 | — | 0060-pro.js |
| cadOk | 1028 | 12 | — | 0060-pro.js |
| endTrycad | 1040 | 6 | — | 0060-pro.js |
| left3d | 1048 | 6 | — | 0060-pro.js |
| reviewApi | 1078 | 4 | — | 0060-pro.js |
| reviewRec | 1082 | 1 | — | 0060-pro.js |
| installTime | 1090 | 6 | — | 0060-pro.js |
| reviewWhy | 1097 | 22 | — | 0060-pro.js |
| reviewMoment | 1120 | 6 | — | 0060-pro.js |
| askReview | 1126 | 6 | — | 0060-pro.js |
| reviewNote | 1132 | 1 | — | 0060-pro.js |
| noteUse | 1138 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1143 | 9 | — | 0060-pro.js |
| reviewDone | 1153 | 7 | — | 0060-pro.js |
| decimalsOnly | 1167 | 1 | — | 0060-pro.js |
| optsFor | 1168 | 4 | — | 0060-pro.js |
| addNotes | 1175 | 4 | — | 0060-pro.js |
| exactBeside | 1182 | 4 | — | 0060-pro.js |
| plainerForms | 1186 | 16 | — | 0060-pro.js |
| engineOpts | 1202 | 7 | — | 0060-pro.js |
| timeLimit | 1212 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1230 | 14 | — | 0070-history.js |
| histLineCheck | 1270 | 16 | — | 0070-history.js |
| validAnsNo | 1286 | 1 | — | 0070-history.js |
| histNoOf | 1304 | 1 | — | 0070-history.js |
| numberLines | 1307 | 6 | histNo | 0070-history.js |
| ansSkip | 1321 | 1 | — | 0070-history.js |
| setAnsNos | 1330 | 4 | ansNos | 0070-history.js |
| ansOf | 1336 | 13 | — | 0070-history.js |
| ansFollowHistory | 1351 | 12 | — | 0070-history.js |
| ansNowIndex | 1364 | 6 | — | 0070-history.js |
| saveHistoryNow | 1377 | 1 | — | 0070-history.js |
| trimHistory | 1380 | 6 | — | 0070-history.js |
| clip | 1392 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1441 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1447 | 1 | — | 0080-elements-1.js |
| histUser | 1448 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1449 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1475 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1490 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1501 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1523 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1529 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1548 | 1 | — | 0080-elements-1.js |
| pinchApply | 1551 | 9 | — | 0080-elements-1.js |
| freezeLong | 1564 | 9 | — | 0080-elements-1.js |
| thawLong | 1573 | 1 | — | 0080-elements-1.js |
| bindPinch | 1574 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1684 | 1 | — | 0080-elements-1.js |
| makeKey | 1723 | 44 | — | 0080-elements-1.js |
| bindPress | 1770 | 26 | — | 0080-elements-1.js |
| openVarPop | 1799 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1813 | 1 | — | 0080-elements-1.js |
| symPage | 1817 | 22 | — | 0080-elements-1.js |
| symFields | 1840 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1857 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1905 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1928 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1929 | 12 | — | 0080-elements-1.js |
| foldKeys | 1948 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1964 | 35 | — | 0080-elements-1.js |
| setPage | 1999 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2012 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2025 | 9 | — | 0080-elements-1.js |
| progOn | 2045 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2046 | 4 | — | 0080-elements-1.js |
| progType | 2051 | 7 | — | 0080-elements-1.js |
| progInt | 2059 | 5 | — | 0080-elements-1.js |
| progParts | 2064 | 11 | — | 0080-elements-1.js |
| progBand | 2076 | 10 | progEl | 0080-elements-1.js |
| progSave | 2086 | 1 | — | 0080-elements-1.js |
| rpnClean | 2102 | 9 | — | 0080-elements-1.js |
| rpnItem | 2112 | 8 | — | 0080-elements-1.js |
| rpnLine | 2121 | 1 | — | 0080-elements-1.js |
| rpnFill | 2123 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2130 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2137 | 1 | — | 0080-elements-1.js |
| rpnSave | 2139 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2140 | 1 | — | 0080-elements-1.js |
| rpnKey | 2144 | 7 | — | 0080-elements-1.js |
| rpnArg | 2154 | 14 | — | 0080-elements-1.js |
| rpnWork | 2171 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2181 | 1 | — | 0080-elements-1.js |
| rpnTake | 2182 | 15 | — | 0080-elements-1.js |
| rpnOp | 2197 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2222 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2233 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2244 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2250 | 7 | — | 0080-elements-1.js |
| rpnShown | 2261 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2274 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2305 | 6 | — | 0080-elements-1.js |
| progRefresh | 2312 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2317 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2363 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2368 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2386 | 8 | — | 0080-elements-1.js |
| tgt | 2398 | 1 | — | 0080-elements-1.js |
| targetChanged | 2399 | 1 | — | 0080-elements-1.js |
| boxSelected | 2401 | 1 | — | 0080-elements-1.js |
| insert | 2402 | 32 | — | 0080-elements-1.js |
| naturalKey | 2439 | 17 | — | 0080-elements-1.js |
| naturalMove | 2458 | 11 | — | 0080-elements-1.js |
| mlOn | 2476 | 1 | — | 0080-elements-1.js |
| mlLoad | 2477 | 10 | — | 0080-elements-1.js |
| mlSetup | 2488 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2517 | 1 | — | 0080-elements-1.js |
| mlFromField | 2520 | 12 | — | 0080-elements-1.js |
| mlChanged | 2533 | 12 | — | 0080-elements-1.js |
| mlTidy | 2548 | 5 | — | 0080-elements-1.js |
| mlWords | 2554 | 5 | — | 0080-elements-1.js |
| mlTeX | 2564 | 15 | — | 0080-elements-1.js |
| mlInsert | 2580 | 11 | — | 0080-elements-1.js |
| mlAction | 2592 | 9 | — | 0080-elements-1.js |
| action | 2601 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2691 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2809 | 14 | — | 0080-elements-1.js |
| autosize | 2823 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2845 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2852 | 15 | — | 0080-elements-1.js |
| revealX | 2867 | 15 | — | 0080-elements-1.js |
| focusExpr | 2882 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2900 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2932 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2948 | 7 | — | 0090-elements-2.js |
| normalizeField | 2955 | 7 | — | 0090-elements-2.js |
| noteField | 2972 | 9 | — | 0090-elements-2.js |
| stepField | 2981 | 13 | — | 0090-elements-2.js |
| syncTyping | 2996 | 1 | — | 0090-elements-2.js |
| exprChanged | 2997 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3018 | 1 | — | 0090-elements-2.js |
| updateMathView | 3022 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3052 | 8 | — | 0090-elements-2.js |
| mathMarks | 3063 | 9 | — | 0090-elements-2.js |
| naturalSource | 3075 | 8 | — | 0090-elements-2.js |
| revealAt | 3083 | 10 | — | 0090-elements-2.js |
| revealIn | 3094 | 5 | — | 0090-elements-2.js |
| inputNotes | 3128 | 80 | — | 0090-elements-2.js |
| withNotes | 3209 | 10 | — | 0090-elements-2.js |
| previewFor | 3221 | 25 | — | 0090-elements-2.js |
| runPreview | 3246 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3283 | 16 | — | 0090-elements-2.js |
| shownText | 3300 | 6 | — | 0090-elements-2.js |
| displayResult | 3306 | 6 | — | 0090-elements-2.js |
| copyResultText | 3314 | 5 | — | 0090-elements-2.js |
| latexOf | 3322 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3356 | 20 | — | 0090-elements-2.js |
| ungroupText | 3378 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3384 | 4 | — | 0090-elements-2.js |
| resultText | 3388 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3399 | 40 | — | 0090-elements-2.js |
| supText | 3452 | 1 | — | 0090-elements-2.js |
| topApprox | 3454 | 13 | — | 0090-elements-2.js |
| resultLines | 3468 | 7 | — | 0090-elements-2.js |
| hasUnits | 3476 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3481 | 7 | — | 0090-elements-2.js |
| numberNodes | 3491 | 41 | — | 0090-elements-2.js |
| plainInto | 3533 | 13 | — | 0090-elements-2.js |
| groupText | 3552 | 14 | — | 0090-elements-2.js |
| mathWords | 3570 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3634 | 8 | — | 0090-elements-2.js |
| mjLoad | 3648 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3668 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3705 | 7 | — | 0090-elements-2.js |
| showResult | 3712 | 20 | — | 0090-elements-2.js |
| fitLines | 3734 | 27 | — | 0090-elements-2.js |
| mathResult | 3767 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3907 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3908 | 6 | — | 0090-elements-2.js |
| endsOpen | 3915 | 1 | — | 0090-elements-2.js |
| localMessage | 3916 | 13 | — | 0090-elements-2.js |
| sayable | 3937 | 1 | — | 0090-elements-2.js |
| POLE | 3938 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3939 | 1 | — | 0090-elements-2.js |
| typedCall | 3941 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3952 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3965 | 1 | — | 0100-giac-1.js |
| casKind | 3966 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3985 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3997 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4007 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4017 | 10 | — | 0100-giac-1.js |
| casHint | 4029 | 13 | — | 0100-giac-1.js |
| casLoad | 4045 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4049 | 9 | — | 0100-giac-1.js |
| casFailText | 4060 | 1 | — | 0100-giac-1.js |
| casPlain | 4067 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4068 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4073 | 6 | — | 0100-giac-1.js |
| casSame | 4080 | 5 | — | 0100-giac-1.js |
| casNum | 4101 | 6 | — | 0100-giac-1.js |
| casClose | 4109 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4114 | 1 | — | 0100-giac-1.js |
| listOf | 4115 | 1 | — | 0100-giac-1.js |
| casCheck | 4116 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4224 | 5 | — | 0100-giac-1.js |
| casDefinite | 4234 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4286 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4318 | 23 | — | 0100-giac-1.js |
| topSplit | 4342 | 9 | — | 0100-giac-1.js |
| casAngled | 4357 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4363 | 12 | — | 0100-giac-1.js |
| casTry | 4375 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4510 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4529 | 65 | — | 0100-giac-1.js |
| topArgs | 4595 | 10 | — | 0100-giac-1.js |
| engineForm | 4609 | 77 | — | 0100-giac-1.js |
| exactAgain | 4697 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4708 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4745 | 15 | — | 0100-giac-1.js |
| quantityName | 4760 | 1 | — | 0100-giac-1.js |
| dimText | 4762 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4774 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4779 | 25 | — | 0100-giac-1.js |
| showPreview | 4812 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4824 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4825 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4826 | 36 | — | 0100-giac-1.js |
| inchHint | 4865 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4876 | 1 | — | 0100-giac-1.js |
| symbolNote | 4879 | 20 | — | 0100-giac-1.js |
| inchNote | 4899 | 11 | — | 0100-giac-1.js |
| cutMessage | 4911 | 6 | — | 0100-giac-1.js |
| commit | 4929 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4941 | 250 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5206 | 1 | — | 0100-giac-1.js |
| keptStale | 5207 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5209 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5213 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5220 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5264 | 19 | — | 0100-giac-1.js |
| releaseKept | 5285 | 31 | kept | 0100-giac-1.js |
| keptCut | 5321 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5369 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5392 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5402 | 16 | — | 0100-giac-1.js |
| definitionMade | 5418 | 27 | — | 0100-giac-1.js |
| setInput | 5445 | 8 | — | 0100-giac-1.js |
| ansResolved | 5459 | 13 | — | 0110-giac-2.js |
| ansAgain | 5477 | 22 | ansLater | 0110-giac-2.js |
| announce | 5522 | 7 | — | 0110-giac-2.js |
| formBoxes | 5555 | 1 | — | 0110-giac-2.js |
| cfRow | 5557 | 1 | — | 0110-giac-2.js |
| cfCol | 5558 | 1 | — | 0110-giac-2.js |
| cfOp | 5559 | 1 | — | 0110-giac-2.js |
| cfBig | 5560 | 1 | — | 0110-giac-2.js |
| cfT | 5561 | 1 | — | 0110-giac-2.js |
| cfLbl | 5562 | 1 | — | 0110-giac-2.js |
| textWidth | 5662 | 1 | — | 0110-giac-2.js |
| cfTeX | 5664 | 1 | — | 0110-giac-2.js |
| renderTeX | 5665 | 4 | — | 0110-giac-2.js |
| scanBox | 5673 | 11 | — | 0110-giac-2.js |
| boxText | 5685 | 5 | — | 0110-giac-2.js |
| isName | 5690 | 1 | — | 0110-giac-2.js |
| asUnknown | 5693 | 5 | — | 0110-giac-2.js |
| formUnknown | 5701 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5703 | 9 | — | 0110-giac-2.js |
| formVar | 5713 | 5 | — | 0110-giac-2.js |
| formValue | 5718 | 10 | — | 0110-giac-2.js |
| eqNames | 5729 | 4 | — | 0110-giac-2.js |
| countEq | 5733 | 1 | — | 0110-giac-2.js |
| formProblems | 5735 | 36 | — | 0110-giac-2.js |
| formMissing | 5772 | 9 | — | 0110-giac-2.js |
| openForm | 5782 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5903 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5965 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5989 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6039 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6043 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6078 | 7 | — | 0110-giac-2.js |
| showCellPos | 6085 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6090 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6118 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6128 | 1 | — | 0110-giac-2.js |
| buildEquations | 6129 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6163 | 2 | — | 0110-giac-2.js |
| removeEquation | 6165 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6176 | 6 | — | 0110-giac-2.js |
| eqSide | 6183 | 5 | — | 0110-giac-2.js |
| solveExpr | 6188 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6202 | 4 | — | 0110-giac-2.js |
| closeForm | 6206 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6218 | 4 | — | 0110-giac-2.js |
| focusBox | 6225 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6234 | 11 | — | 0110-giac-2.js |
| formEnter | 6248 | 17 | — | 0110-giac-2.js |
| formChanged | 6265 | 63 | — | 0110-giac-2.js |
| revealResult | 6332 | 14 | — | 0110-giac-2.js |
| formInsert | 6347 | 17 | — | 0110-giac-2.js |
| formCalculate | 6364 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6389 | 8 | — | 0110-giac-2.js |
| formRestore | 6397 | 8 | — | 0110-giac-2.js |
| formRemember | 6406 | 19 | — | 0110-giac-2.js |
| keepDraft | 6428 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6433 | 5 | — | 0110-giac-2.js |
| formStep | 6439 | 14 | — | 0110-giac-2.js |
| formClear | 6453 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6464 | 23 | — | 0110-giac-2.js |
| matrixCells | 6488 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6498 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6511 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6528 | 11 | — | 0110-giac-2.js |
| pasteValue | 6541 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6549 | 10 | — | 0110-giac-2.js |
| pastedValues | 6560 | 12 | — | 0110-giac-2.js |
| pasteText | 6574 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6580 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6647 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6656 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6685 | 27 | — | 0110-giac-2.js |
| parseBlock | 6712 | 17 | — | 0110-giac-2.js |
| formPaste | 6729 | 42 | — | 0110-giac-2.js |
| splitTop | 6773 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6784 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6827 | 8 | — | 0110-giac-2.js |
| hasX | 6841 | 1 | — | 0110-giac-2.js |
| hasVar | 6842 | 1 | — | 0110-giac-2.js |
| r6 | 6843 | 1 | — | 0110-giac-2.js |
| eqVars | 6844 | 4 | — | 0110-giac-2.js |
| formGraphable | 6848 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6868 | 11 | — | 0110-giac-2.js |
| around | 6879 | 1 | — | 0110-giac-2.js |
| pairText | 6880 | 1 | — | 0110-giac-2.js |
| formGraph | 6881 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6965 | 11 | — | 0120-giac-3.js |
| plotSystem | 6977 | 15 | — | 0120-giac-3.js |
| matrixRows | 7003 | 15 | — | 0120-giac-3.js |
| graphRoute | 7018 | 32 | — | 0120-giac-3.js |
| graphOf | 7050 | 23 | — | 0120-giac-3.js |
| graphLabel | 7074 | 2 | — | 0120-giac-3.js |
| plottable | 7081 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7090 | 1 | — | 0120-giac-3.js |
| beforeClose | 7092 | 4 | — | 0120-giac-3.js |
| selectBox | 7098 | 17 | — | 0120-giac-3.js |
| firstPart | 7117 | 5 | — | 0120-giac-3.js |
| referenceParts | 7133 | 5 | — | 0120-giac-3.js |
| referenceText | 7138 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7139 | 1 | — | 0120-giac-3.js |
| lineRefs | 7140 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7141 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7163 | 18 | — | 0120-giac-3.js |
| insertText | 7184 | 7 | — | 0120-giac-3.js |
| wrapValue | 7191 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7205 | 7 | — | 0120-giac-3.js |
| roundHowText | 7213 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7219 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7244 | 4 | — | 0120-giac-3.js |
| halfUlp | 7249 | 5 | — | 0120-giac-3.js |
| keptValue | 7261 | 7 | — | 0120-giac-3.js |
| applyUnc | 7270 | 10 | — | 0120-giac-3.js |
| settlePM | 7284 | 1 | — | 0120-giac-3.js |
| settleUnc | 7289 | 21 | — | 0120-giac-3.js |
| pmRight | 7328 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7329 | 1 | — | 0120-giac-3.js |
| lossKind | 7330 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7345 | 1 | — | 0120-giac-3.js |
| lossFound | 7348 | 17 | — | 0120-giac-3.js |
| settleLoss | 7367 | 31 | — | 0120-giac-3.js |
| lossPreview | 7400 | 6 | — | 0120-giac-3.js |
| decParts | 7408 | 6 | — | 0120-giac-3.js |
| sigDigits | 7415 | 1 | — | 0120-giac-3.js |
| roundSig | 7417 | 12 | — | 0120-giac-3.js |
| decAgree | 7430 | 7 | — | 0120-giac-3.js |
| curPrecision | 7438 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7442 | 1 | — | 0120-giac-3.js |
| ansBack | 7458 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7477 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7480 | 1 | — | 0120-giac-3.js |
| bigTried | 7481 | 1 | — | 0120-giac-3.js |
| hpGet | 7482 | 1 | — | 0120-giac-3.js |
| selUnc | 7486 | 5 | — | 0120-giac-3.js |
| lineUsable | 7492 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7494 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7498 | 5 | — | 0120-giac-3.js |
| refApprox | 7504 | 10 | — | 0120-giac-3.js |
| refineRefs | 7518 | 30 | — | 0120-giac-3.js |
| lineAgain | 7553 | 1 | — | 0120-giac-3.js |
| bigExact | 7554 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7596 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7608 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7614 | 4 | — | 0120-giac-3.js |
| insertResult | 7619 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7657 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7666 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7668 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7674 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7675 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7683 | 1 | — | 0120-giac-3.js |
| renderHistory | 7691 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7730 | 4 | — | 0120-giac-3.js |
| drawOlder | 7734 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7749 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7753 | 12 | — | 0120-giac-3.js |
| historyItem | 7766 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7829 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7855 | 16 | — | 0120-giac-3.js |
| oneItems | 7876 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7877 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7878 | 11 | — | 0120-giac-3.js |
| oneLines | 7889 | 14 | — | 0120-giac-3.js |
| edgeFade | 7905 | 6 | — | 0120-giac-3.js |
| fadeSel | 7915 | 1 | — | 0120-giac-3.js |
| fadesIn | 7916 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7929 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7938 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7964 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8015 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8016 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8024 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8058 | 89 | — | 0120-giac-3.js |
| functionOfX | 8150 | 8 | — | 0120-giac-3.js |
| outerParens | 8159 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8178 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8237 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8247 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8257 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8270 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8274 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8286 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8297 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8300 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8320 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8326 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8327 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8334 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8361 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8381 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8491 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8533 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8722 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8787 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8819 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8839 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9951 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9963 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9986 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9989 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9993 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10010 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10011 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10023 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10034 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10096 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10135 | 114 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 10250 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10292 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10299 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10300 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10313 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10314 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10315 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10321 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10347 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10355 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10421 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10463 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10472 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10481 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10490 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10500 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10514 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10530 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10535 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10547 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10548 | 1 | — | 0150-a-line-of-the.js |
| quoted | 10549 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10550 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10551 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10555 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10558 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10569 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10570 | 11 | — | 0150-a-line-of-the.js |
| editRefs | 10585 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10599 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10600 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10602 | 30 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10637 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10653 | 15 | — | 0150-a-line-of-the.js |
| isAnsNow | 10671 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10672 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10683 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10696 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10730 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10743 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10883 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10892 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10909 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10918 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10939 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10945 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10966 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10972 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10982 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10997 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11029 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11034 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11073 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11092 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11136 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11203 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11211 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11231 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11236 | 14 | — | 0160-examples.js |
| runStarter | 11250 | 6 | nextOpts | 0160-examples.js |
| useExample | 11398 | 5 | — | 0160-examples.js |
| openExamples | 11403 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11437 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11472 | 7 | — | 0170-catalogs.js |
| catName | 11516 | 1 | — | 0170-catalogs.js |
| openCatalog | 11635 | 73 | — | 0170-catalogs.js |
| catalogRow | 11708 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11741 | 11 | — | 0170-catalogs.js |
| useItem | 11752 | 5 | — | 0170-catalogs.js |
| unitText | 11794 | 5 | — | 0170-catalogs.js |
| loadSugData | 11799 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11806 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11834 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11850 | 15 | — | 0170-catalogs.js |
| unitsIn | 11867 | 14 | — | 0170-catalogs.js |
| unitNote | 11881 | 1 | — | 0170-catalogs.js |
| conversionChips | 11883 | 13 | — | 0170-catalogs.js |
| nameChips | 11898 | 40 | — | 0170-catalogs.js |
| unitCategory | 11939 | 4 | — | 0170-catalogs.js |
| showSuggest | 11943 | 11 | — | 0170-catalogs.js |
| applySuggest | 11955 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11976 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12016 | 62 | — | 0170-catalogs.js |
| argContext | 12083 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12101 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12136 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12164 | 1 | — | 0180-plot.js |
| topParts | 12166 | 12 | — | 0180-plot.js |
| topEquals | 12179 | 9 | — | 0180-plot.js |
| lineItems | 12191 | 28 | — | 0180-plot.js |
| equal2dKey | 12223 | 1 | — | 0180-plot.js |
| equal2dFor | 12224 | 9 | — | 0180-plot.js |
| plotItems | 12233 | 7 | — | 0180-plot.js |
| boxKind | 12241 | 1 | — | 0180-plot.js |
| tRange | 12243 | 1 | — | 0180-plot.js |
| sampleCurve | 12245 | 27 | — | 0180-plot.js |
| marchCells | 12274 | 48 | — | 0180-plot.js |
| gridAxis | 12322 | 1 | — | 0180-plot.js |
| computeImplicit | 12324 | 45 | — | 0180-plot.js |
| implicitWindow | 12370 | 8 | — | 0180-plot.js |
| shownExpr | 12381 | 1 | — | 0180-plot.js |
| setItems | 12382 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12419 | 1 | — | 0190-sliders.js |
| sliderLetters | 12421 | 13 | — | 0190-sliders.js |
| withSliders | 12435 | 4 | — | 0190-sliders.js |
| sliderOf | 12442 | 9 | — | 0190-sliders.js |
| sliderSet | 12451 | 5 | — | 0190-sliders.js |
| sliderNum | 12457 | 5 | — | 0190-sliders.js |
| sliderValues | 12462 | 5 | — | 0190-sliders.js |
| sliderShown | 12467 | 1 | — | 0190-sliders.js |
| sliderBox | 12470 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12596 | 22 | — | 0190-sliders.js |
| sliderGif | 12620 | 39 | — | 0190-sliders.js |
| frameWithBand | 12660 | 12 | — | 0190-sliders.js |
| closedCurve | 12674 | 6 | — | 0190-sliders.js |
| selfCrossings | 12686 | 35 | — | 0190-sliders.js |
| crossesItself | 12721 | 38 | — | 0190-sliders.js |
| overlapShare | 12762 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12798 | 1 | — | 0190-sliders.js |
| curveValue | 12799 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12813 | 23 | — | 0190-sliders.js |
| computeCurves | 12836 | 9 | — | 0190-sliders.js |
| curvesBox | 12846 | 8 | — | 0190-sliders.js |
| drawCurves | 12854 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12874 | 10 | — | 0190-sliders.js |
| openPlot | 12884 | 174 | — | 0190-sliders.js |
| openPlotWith | 13066 | 30 | — | 0190-sliders.js |
| askEngine | 13102 | 4 | — | 0190-sliders.js |
| numValue | 13110 | 4 | — | 0190-sliders.js |
| exactText | 13115 | 4 | — | 0190-sliders.js |
| applyPending | 13120 | 35 | — | 0190-sliders.js |
| compute | 13155 | 84 | — | 0190-sliders.js |
| autoView | 13239 | 50 | — | 0190-sliders.js |
| ctlRoom | 13290 | 4 | — | 0190-sliders.js |
| withoutRoom | 13295 | 5 | — | 0190-sliders.js |
| gifRoom | 13301 | 5 | — | 0190-sliders.js |
| niceStep | 13306 | 6 | — | 0190-sliders.js |
| engineNum | 13313 | 3 | — | 0190-sliders.js |
| fmt | 13317 | 7 | — | 0190-sliders.js |
| gridValues | 13326 | 8 | — | 0190-sliders.js |
| viewOk | 13335 | 4 | — | 0190-sliders.js |
| draw | 13339 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13450 | 27 | — | 0190-sliders.js |
| shortValue | 13479 | 10 | — | 0190-sliders.js |
| zoom | 13489 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13520 | 134 | — | 0190-sliders.js |
| showPoint | 13654 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13680 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13726 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13727 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13732 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13748 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13752 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13753 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13768 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13794 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13801 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13816 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13857 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13861 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13862 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13864 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13873 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13884 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13895 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13906 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13930 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13943 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13964 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13978 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13997 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14015 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14017 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14030 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14057 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14059 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14064 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14077 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14085 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14087 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14106 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14129 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14135 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14142 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14161 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14187 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14199 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14212 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14219 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14220 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14222 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14223 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14229 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14246 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14273 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14340 | 56 | — | 0230-area.js |
| syncAreaBox | 14397 | 8 | — | 0230-area.js |
| setAreaOpen | 14407 | 11 | — | 0230-area.js |
| revToggled | 14420 | 11 | — | 0230-area.js |
| revFailed | 14439 | 6 | — | 0230-area.js |
| revLit | 14445 | 1 | — | 0230-area.js |
| revTo3d | 14446 | 25 | — | 0230-area.js |
| revHint | 14473 | 5 | — | 0230-area.js |
| revReady | 14480 | 7 | — | 0230-area.js |
| buildShapes | 14491 | 27 | — | 0230-area.js |
| buildShapes2d | 14518 | 1 | — | 0230-area.js |
| drawShape2d | 14521 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14532 | 19 | — | 0230-area.js |
| areaG | 14551 | 1 | — | 0230-area.js |
| areaTyped | 14555 | 1 | — | 0230-area.js |
| areaPairChanged | 14556 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14623 | 16 | — | 0230-area.js |
| findCrossings | 14641 | 32 | — | 0230-area.js |
| niceNumber | 14675 | 14 | — | 0230-area.js |
| short | 14689 | 1 | — | 0230-area.js |
| numberPart | 14691 | 4 | — | 0230-area.js |
| splitRoots | 14696 | 8 | — | 0230-area.js |
| computeArea | 14707 | 9 | — | 0230-area.js |
| areaKey | 14717 | 4 | — | 0230-area.js |
| showAreaMode | 14721 | 7 | — | 0230-area.js |
| setAreaMode | 14728 | 11 | — | 0230-area.js |
| revealArea | 14740 | 9 | — | 0230-area.js |
| computeAreaOnly | 14750 | 72 | — | 0230-area.js |
| numberPartVec | 14822 | 1 | — | 0230-area.js |
| seriesY | 14825 | 11 | — | 0230-area.js |
| drawArea | 14836 | 88 | — | 0230-area.js |
| fmtK | 14925 | 5 | — | 0230-area.js |
| revState | 14931 | 4 | — | 0230-area.js |
| revUndoable | 14935 | 12 | — | 0230-area.js |
| revRestore | 14947 | 7 | — | 0230-area.js |
| revOpen | 14955 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14974 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14975 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14977 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14980 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14989 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14992 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 15004 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15038 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15045 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15053 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15073 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15083 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15087 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15142 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15144 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15282 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15309 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15388 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15530 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15562 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15575 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15591 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15592 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15594 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15606 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15619 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15626 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15630 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15641 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15847 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15864 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16030 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16048 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16051 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16075 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16095 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16102 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16127 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16140 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16206 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16319 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16354 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16367 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16396 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16418 | 1 | — | 0260-volume.js |
| shapeTo3d | 16420 | 7 | — | 0260-volume.js |
| buildVolume3d | 16427 | 141 | — | 0260-volume.js |
| volumeAuto | 16570 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16582 | 5 | — | 0260-volume.js |
| drawSphere | 16589 | 25 | — | 0260-volume.js |
| clearVolume | 16615 | 8 | — | 0260-volume.js |
| setVolumeShade | 16625 | 14 | — | 0260-volume.js |
| solidNow | 16647 | 7 | — | 0260-volume.js |
| showSolidValues | 16654 | 17 | — | 0260-volume.js |
| solidRefresh | 16672 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16677 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16684 | 30 | — | 0260-volume.js |
| volumeSetup | 16715 | 10 | — | 0260-volume.js |
| realRegion | 16735 | 9 | — | 0260-volume.js |
| findRealRegion | 16744 | 58 | — | 0260-volume.js |
| signChanges | 16803 | 9 | — | 0260-volume.js |
| polar | 16812 | 1 | — | 0260-volume.js |
| regionExpr | 16815 | 6 | — | 0260-volume.js |
| regionNumeric | 16823 | 10 | — | 0260-volume.js |
| regionDigits | 16834 | 1 | — | 0260-volume.js |
| regionExact | 16840 | 1 | — | 0260-volume.js |
| regionIntegral | 16843 | 9 | — | 0260-volume.js |
| aboutValue | 16853 | 1 | — | 0260-volume.js |
| computeVolume | 16856 | 32 | — | 0260-volume.js |
| encOffer | 16891 | 9 | — | 0260-volume.js |
| computeSurface | 16902 | 64 | — | 0260-volume.js |
| encD | 16989 | 1 | — | 0260-volume.js |
| encGrid | 16991 | 5 | — | 0260-volume.js |
| encParts | 16997 | 22 | — | 0260-volume.js |
| encEdge | 17021 | 14 | — | 0260-volume.js |
| nearSimples | 17036 | 12 | — | 0260-volume.js |
| nearSimple | 17048 | 1 | — | 0260-volume.js |
| shiftSq | 17050 | 1 | — | 0260-volume.js |
| encValues | 17052 | 1 | — | 0260-volume.js |
| encRound | 17054 | 39 | — | 0260-volume.js |
| encRect | 17095 | 33 | — | 0260-volume.js |
| encSum | 17130 | 28 | — | 0260-volume.js |
| encNumeric | 17160 | 6 | — | 0260-volume.js |
| encText | 17167 | 12 | — | 0260-volume.js |
| encExpr | 17181 | 13 | — | 0260-volume.js |
| encIntegral | 17196 | 20 | — | 0260-volume.js |
| encRegion | 17219 | 34 | — | 0260-volume.js |
| computeEnclosed | 17254 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17343 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17344 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17358 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17375 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17377 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17476 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17548 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17565 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17565 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17567 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17574 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17589 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17597 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17603 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17637 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17647 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17658 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17742 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17748 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17766 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17839 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17841 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17850 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17875 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17906 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17972 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17992 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18005 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18016 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18017 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18023 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18073 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18074 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18080 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18104 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18113 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18144 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18151 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18154 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18161 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18179 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18183 | 13 | — | 0290-3d-plot-1.js |
| viridis | 18198 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18203 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18204 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18379 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18392 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18442 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18450 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18466 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18500 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18518 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18519 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18526 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18532 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18544 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18549 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18564 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18583 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18604 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18654 | 10 | — | 0290-3d-plot-1.js |
| labText | 18665 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18668 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18669 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18680 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18695 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18700 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18719 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18734 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18763 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18765 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18767 | 1 | — | 0290-3d-plot-1.js |
| digits | 18769 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18779 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18783 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18790 | 29 | — | 0290-3d-plot-1.js |
| digText | 18820 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18829 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18831 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18833 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18837 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18849 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18929 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18938 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18954 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18961 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 19125 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19152 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19181 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19202 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19214 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19227 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19240 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19300 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19303 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19332 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19410 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19441 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19483 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19529 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19536 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19542 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19551 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19556 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19562 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19563 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19564 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19568 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19569 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19570 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19578 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19630 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19654 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19711 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19741 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19772 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19796 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19803 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19858 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19865 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20076 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20095 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20138 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20141 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20142 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20144 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20148 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20154 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20269 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20317 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20337 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20472 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20485 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20542 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20663 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20828 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20871 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21071 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21092 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21094 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21105 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21124 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21155 | 1 | — | 0310-3d-plot-3.js |
| pp | 21157 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21160 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21167 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21177 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21184 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21222 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21262 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21270 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21277 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21307 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21309 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21316 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21333 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21347 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21422 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21537 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21607 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21636 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21689 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21714 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21773 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21785 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22037 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22041 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22824 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22837 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22858 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22889 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23109 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23110 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23112 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23121 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23122 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23124 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23127 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23128 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23134 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23145 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23146 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23159 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23192 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23204 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23224 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23247 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23271 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23292 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23307 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23327 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23352 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23362 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23385 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23414 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23936 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23942 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23944 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23963 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24021 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24025 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24031 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24039 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24051 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24251 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24254 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24257 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24258 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24259 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24285 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24292 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24304 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24313 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24333 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24356 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24362 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24366 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24385 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24423 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24467 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24501 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24503 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24504 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24510 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24512 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24524 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24537 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24549 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24560 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24579 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24592 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24614 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24621 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24633 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24638 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24683 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24711 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24726 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24763 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24831 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 25040 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25065 | 14 | — | 0380-user-definitions.js |
| noteNames | 25080 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25096 | 26 | — | 0380-user-definitions.js |
| renameDef | 25126 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25135 | 1 | — | 0380-user-definitions.js |
| openDefs | 25136 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25283 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25291 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25309 | 9 | — | 0390-exchange-rates.js |
| openRates | 25318 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25352 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25362 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25363 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25372 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25383 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25393 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25437 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25457 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25468 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25481 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25494 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25495 | 30 | selSeq | 0400-history-search-selection.js |
| selKey | 25530 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25531 | 13 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25545 | 18 | — | 0400-history-search-selection.js |
| answerNumber | 25566 | 17 | — | 0400-history-search-selection.js |
| valueNumber | 25584 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25591 | 12 | — | 0400-history-search-selection.js |
| selMore | 25603 | 69 | — | 0400-history-search-selection.js |
| numbersTo | 25673 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25678 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25689 | 5 | — | 0400-history-search-selection.js |
| tableAnswer | 25694 | 14 | — | 0400-history-search-selection.js |
| tableExpr | 25711 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 25720 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25745 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25770 | 12 | — | 0410-memory-keys.js |
| showMemory | 25782 | 6 | — | 0410-memory-keys.js |
| memOp | 25794 | 17 | memory | 0410-memory-keys.js |
| memRecall | 25811 | 3 | — | 0410-memory-keys.js |
| memAdd | 25814 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25864 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25881 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25891 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25897 | 5 | — | 0420-what-is-new.js |
| closeNews | 25904 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25905 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25950 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25973 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25974 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25977 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25988 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25990 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26019 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26029 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26034 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26043 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26093 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26095 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26111 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26120 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26129 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26147 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26169 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26187 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26196 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26213 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26216 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26222 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26231 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26241 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26252 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26275 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26296 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26297 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26311 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26317 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26323 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26338 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26442 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26449 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26477 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26483 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26492 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26499 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26508 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26513 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26518 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26519 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26520 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26529 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26534 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26545 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26552 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26576 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26579 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26596 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26627 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26634 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26637 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26640 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26644 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26655 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26674 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26889 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26907 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26909 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26917 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26920 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26929 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26936 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26943 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26971 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26972 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26976 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26988 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27002 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27064 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27097 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27186 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27199 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27232 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27295 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27297 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27333 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27340 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27342 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27343 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27345 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27345 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27346 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27348 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27350 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27351 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27354 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27358 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27358 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27360 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27361 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27362 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27364 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27366 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27379 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27385 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27388 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27389 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27393 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27454 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27464 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27474 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27577 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27652 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27702 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27775 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27815 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27820 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27826 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27884 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27891 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27893 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27913 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27914 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27915 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27917 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27920 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27921 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27967 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27982 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27986 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27992 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27998 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28044 | 1 | — | 0450-conversion.js |
| fuelFrom | 28045 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28048 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28067 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28069 | 5 | — | 0460-statistics-1.js |
| statNum | 28075 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28090 | 5 | — | 0460-statistics-1.js |
| statVal | 28099 | 4 | — | 0460-statistics-1.js |
| statPlain | 28110 | 16 | — | 0460-statistics-1.js |
| statTextTo | 28131 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28143 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28154 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28167 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28174 | 4 | — | 0460-statistics-1.js |
| statMedian | 28184 | 1 | — | 0460-statistics-1.js |
| statSum | 28188 | 5 | — | 0460-statistics-1.js |
| statOne | 28194 | 17 | — | 0460-statistics-1.js |
| allSame | 28214 | 1 | — | 0460-statistics-1.js |
| statLine | 28217 | 17 | — | 0460-statistics-1.js |
| statR2 | 28236 | 10 | — | 0460-statistics-1.js |
| statModels | 28247 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28366 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28376 | 14 | — | 0460-statistics-1.js |
| slipKey | 28418 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28420 | 155 | — | 0460-statistics-1.js |
| importDecode | 28590 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28607 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28628 | 7 | — | 0460-statistics-1.js |
| importParse | 28636 | 33 | — | 0460-statistics-1.js |
| importFailText | 28669 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28680 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28695 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28770 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28794 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28800 | 2 | — | 0460-statistics-1.js |
| noteWord | 28803 | 1 | — | 0460-statistics-1.js |
| noteUses | 28805 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28814 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29465 | 9 | — | 0460-statistics-1.js |
| DISTS | 29475 | 7 | — | 0460-statistics-1.js |
| distCheck | 29484 | 7 | — | 0460-statistics-1.js |
| distPdf | 29492 | 14 | — | 0460-statistics-1.js |
| distMoments | 29524 | 7 | — | 0470-statistics-2.js |
| distRange | 29531 | 8 | — | 0470-statistics-2.js |
| distExpr | 29545 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29562 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29605 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29633 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29649 | 8 | — | 0470-statistics-2.js |
| tickNum | 29657 | 1 | — | 0470-statistics-2.js |
| binStep | 29661 | 10 | — | 0470-statistics-2.js |
| statPoly | 29672 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29693 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29695 | 1 | — | 0470-statistics-2.js |
| statsNow | 29701 | 1 | — | 0470-statistics-2.js |
| statsWith | 29705 | 6 | — | 0470-statistics-2.js |
| statOneDec | 29716 | 20 | — | 0470-statistics-2.js |
| statSqrt | 29739 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 29753 | 734 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30487 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30850 | 1 | — | 0480-tools-1.js |
| toolMatches | 30851 | 6 | — | 0480-tools-1.js |
| toolTexts | 30862 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30875 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30884 | 4 | — | 0480-tools-1.js |
| toolMoment | 30893 | 1 | — | 0480-tools-1.js |
| toolCopy | 30894 | 1 | — | 0480-tools-1.js |
| toolKeep | 30895 | 1 | — | 0480-tools-1.js |
| toolMemo | 30897 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30898 | 1 | — | 0480-tools-1.js |
| itApi | 30899 | 8 | — | 0480-tools-1.js |
| loadCAD | 30908 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30914 | 4 | — | 0480-tools-1.js |
| cadApi | 30918 | 12 | — | 0480-tools-1.js |
| openCAD | 30930 | 4 | — | 0480-tools-1.js |
| pickCad | 30936 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30961 | 8 | — | 0480-tools-1.js |
| cadArrived | 30969 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30996 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30999 | 4 | — | 0480-tools-1.js |
| arApi | 31005 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31012 | 3 | — | 0480-tools-1.js |
| loadTech | 31018 | 4 | — | 0480-tools-1.js |
| jsonOf | 31022 | 1 | — | 0480-tools-1.js |
| techApi | 31023 | 23 | — | 0480-tools-1.js |
| openTech | 31046 | 3 | — | 0480-tools-1.js |
| addToolLine | 31051 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31064 | 1 | — | 0480-tools-1.js |
| itKindOf | 31069 | 15 | — | 0480-tools-1.js |
| itWork | 31084 | 4 | — | 0480-tools-1.js |
| itPreview | 31089 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 31098 | 8 | — | 0480-tools-1.js |
| updateItBand | 31109 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31125 | 3 | — | 0480-tools-1.js |
| useTool | 31128 | 11 | — | 0480-tools-1.js |
| toolRow | 31139 | 5 | — | 0480-tools-1.js |
| openTools | 31144 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31187 | 2 | — | 0480-tools-1.js |
| PV | 31190 | 23 | — | 0480-tools-1.js |
| PHYS | 31215 | 144 | — | 0480-tools-1.js |
| sigDigits | 31360 | 8 | — | 0480-tools-1.js |
| sigRound | 31370 | 13 | — | 0480-tools-1.js |
| unitShow | 31384 | 1 | — | 0480-tools-1.js |
| supNum | 31385 | 1 | — | 0480-tools-1.js |
| unitDim | 31388 | 8 | — | 0480-tools-1.js |
| physValue | 31398 | 11 | — | 0480-tools-1.js |
| physParse | 31410 | 6 | — | 0480-tools-1.js |
| physSolve | 31417 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31457 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 31654 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31655 | 1 | — | 0480-tools-1.js |
| prRng | 31658 | 5 | — | 0480-tools-1.js |
| prGcd | 31663 | 1 | — | 0480-tools-1.js |
| prQ | 31664 | 1 | — | 0480-tools-1.js |
| prQtext | 31665 | 1 | — | 0480-tools-1.js |
| prPoly | 31668 | 9 | — | 0480-tools-1.js |
| prMake | 31678 | 75 | — | 0480-tools-1.js |
| prSteps | 31754 | 1 | — | 0480-tools-1.js |
| prAsk | 31755 | 6 | — | 0480-tools-1.js |
| prAnswer | 31762 | 8 | — | 0480-tools-1.js |
| prParts | 31771 | 7 | — | 0480-tools-1.js |
| prJudge | 31779 | 23 | — | 0480-tools-1.js |
| prHint | 31803 | 11 | — | 0480-tools-1.js |
| prRedo | 31814 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31815 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31816 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31820 | 2 | — | 0480-tools-1.js |
| prIsIT | 31822 | 1 | — | 0480-tools-1.js |
| prSub | 31823 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31824 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31825 | 76 | — | 0480-tools-1.js |
| prAskIT | 31901 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31927 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31939 | 18 | — | 0480-tools-1.js |
| prHintIT | 31958 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31986 | 32 | — | 0480-tools-1.js |
| itGoName | 32134 | 6 | — | 0490-tools-2.js |
| itGo | 32140 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32145 | 23 | — | 0490-tools-2.js |
| openITIndex | 32168 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32182 | 13 | — | 0490-tools-2.js |
| prPrint | 32195 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32205 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32315 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32399 | 1 | — | 0490-tools-2.js |
| cardOf | 32408 | 1 | — | 0490-tools-2.js |
| levelName | 32409 | 1 | — | 0490-tools-2.js |
| openLearn | 32410 | 30 | — | 0490-tools-2.js |
| cardGraph | 32441 | 34 | — | 0490-tools-2.js |
| cardExample | 32478 | 18 | — | 0490-tools-2.js |
| cardSection | 32496 | 1 | — | 0490-tools-2.js |
| symLearned | 32513 | 1 | — | 0490-tools-2.js |
| symDictInto | 32514 | 26 | — | 0490-tools-2.js |
| symExample | 32542 | 5 | — | 0490-tools-2.js |
| symSlider | 32548 | 25 | — | 0490-tools-2.js |
| openSymCard | 32574 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32601 | 33 | — | 0490-tools-2.js |
| openCard | 32635 | 34 | — | 0490-tools-2.js |
| autoArgs | 32670 | 10 | — | 0490-tools-2.js |
| openAutoCard | 32680 | 27 | — | 0490-tools-2.js |
| keyWhere | 32711 | 8 | — | 0490-tools-2.js |
| howShown | 32719 | 1 | — | 0490-tools-2.js |
| howGo | 32720 | 1 | — | 0490-tools-2.js |
| howRow | 32721 | 9 | — | 0490-tools-2.js |
| cardForLine | 32731 | 24 | — | 0490-tools-2.js |
| cardKeys | 32756 | 1 | — | 0490-tools-2.js |
| cardHow | 32761 | 7 | — | 0490-tools-2.js |
| lsE | 32769 | 1 | — | 0490-tools-2.js |
| lsS | 32770 | 1 | — | 0490-tools-2.js |
| lessonFill | 32781 | 10 | — | 0490-tools-2.js |
| prHow | 32792 | 1 | — | 0490-tools-2.js |
| unitSheet | 32795 | 10 | — | 0490-tools-2.js |
| newestLine | 32808 | 1 | — | 0490-tools-2.js |
| openToolId | 32809 | 1 | — | 0490-tools-2.js |
| open3dTry | 32810 | 7 | — | 0490-tools-2.js |
| needLine | 32817 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32818 | 36 | — | 0490-tools-2.js |
| openAppCard | 32854 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32873 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32878 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32886 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32898 | 8 | — | 0500-lists.js |
| openLists | 32906 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32916 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32975 | 2 | — | 0510-result-actions.js |
| copyActs | 32977 | 1 | — | 0510-result-actions.js |
| valueSheet | 32978 | 6 | — | 0510-result-actions.js |
| resultSheet | 32986 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33000 | 7 | — | 0510-result-actions.js |
| keepResult | 33012 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33179 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33381 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33414 | 10 | — | 0520-settings.js |
| fitBar | 33428 | 8 | — | 0520-settings.js |
| setPrecisionNow | 33439 | 10 | — | 0520-settings.js |
| precisionSheet | 33450 | 14 | — | 0520-settings.js |
| cycle | 33464 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33490 | 5 | — | 0530-about.js |
| shareApp | 33496 | 6 | — | 0530-about.js |
| sendFeedback | 33504 | 9 | — | 0530-about.js |
| openAbout | 33513 | 51 | — | 0530-about.js |
| loadLicenses | 33565 | 10 | — | 0530-about.js |
| openLicenses | 33575 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33605 | 1 | — | 0540-pro.js |
| proPrompt | 33611 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 33648 | 5 | — | 0540-pro.js |
| openTerms | 33656 | 1 | — | 0540-pro.js |
| cautionLine | 33662 | 4 | — | 0540-pro.js |
| joinSentences | 33667 | 4 | — | 0540-pro.js |
| PRO_FIXED | 33672 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 33684 | 1 | — | 0540-pro.js |
| PRO_LINE | 33686 | 24 | — | 0540-pro.js |
| PRO_INFO | 33711 | 32 | — | 0540-pro.js |
| proFeatures | 33747 | 7 | — | 0540-pro.js |
| proIco | 33777 | 6 | — | 0540-pro.js |
| freeFeatures | 33784 | 6 | — | 0540-pro.js |
| openPro | 33790 | 7 | — | 0540-pro.js |
| proStrip | 33801 | 18 | — | 0540-pro.js |
| fillPro | 33819 | 78 | — | 0540-pro.js |
| buyPro | 33897 | 4 | — | 0540-pro.js |
| restorePro | 33901 | 5 | — | 0540-pro.js |
| proChanged | 33907 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33923 | 30 | — | 0550-export.js |
| plainNumber | 33958 | 10 | — | 0550-export.js |
| clearHistImport | 33976 | 4 | histImport | 0550-export.js |
| importHistory | 33980 | 6 | histImport | 0550-export.js |
| csvContext | 34001 | 6 | — | 0550-export.js |
| readContext | 34007 | 13 | — | 0550-export.js |
| mapSnapshot | 34020 | 1 | — | 0550-export.js |
| fitFormOk | 34025 | 1 | — | 0550-export.js |
| histArith | 34031 | 28 | — | 0550-export.js |
| histValueOk | 34059 | 1 | — | 0550-export.js |
| histDec | 34067 | 1 | — | 0550-export.js |
| histKindCell | 34075 | 1 | — | 0550-export.js |
| histValueCell | 34082 | 1 | — | 0550-export.js |
| histSolFits | 34085 | 9 | — | 0550-export.js |
| histValueFits | 34097 | 21 | — | 0550-export.js |
| histToolFromFile | 34122 | 15 | — | 0550-export.js |
| histKeyExpr | 34138 | 1 | — | 0550-export.js |
| histFromComma | 34140 | 7 | — | 0550-export.js |
| histFromFile | 34151 | 6 | — | 0550-export.js |
| histExprFromFile | 34160 | 4 | — | 0550-export.js |
| histMinute | 34166 | 1 | — | 0550-export.js |
| histFileSame | 34179 | 24 | — | 0550-export.js |
| histAnswerKey | 34206 | 6 | — | 0550-export.js |
| histSameLine | 34212 | 13 | — | 0550-export.js |
| histMergeOk | 34228 | 1 | — | 0550-export.js |
| renumberRead | 34233 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34248 | 6 | — | 0550-export.js |
| parseHistoryFile | 34255 | 91 | — | 0550-export.js |
| histLoss | 34359 | 1 | — | 0550-export.js |
| histCsvKey | 34360 | 1 | — | 0550-export.js |
| readHistoryFile | 34369 | 85 | histPinned | 0550-export.js |
| historyFileText | 34458 | 1 | — | 0550-export.js |
| exportHistory | 34461 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34492 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34497 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34505 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34515 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34521 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34530 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34548 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34578 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34601 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34608 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 34643 | 7 | — | 0570-back-pause.js |
| resetKeys | 34654 | 20 | — | 0570-back-pause.js |
| resetSheet | 34674 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 34699 | 12 | — | 0570-back-pause.js |
| undoReady | 34713 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 34717 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 34719 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 34722 | 7 | — | 0570-back-pause.js |
| resetAll | 34729 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 34759 | 5 | — | 0570-back-pause.js |
| putBackDefs | 34765 | 10 | — | 0570-back-pause.js |
| resetUndo | 34775 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34835 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34844 | 9 | — | 0570-back-pause.js |
| plainObj | 34853 | 1 | — | 0570-back-pause.js |
| nameOk | 34855 | 1 | — | 0570-back-pause.js |
| textOk | 34856 | 1 | — | 0570-back-pause.js |
| defVarOk | 34857 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34858 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34861 | 2 | — | 0570-back-pause.js |
| backupValue | 34864 | 51 | — | 0570-back-pause.js |
| backupCheck | 34918 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34967 | 4 | — | 0570-back-pause.js |
| utf8Size | 34992 | 10 | — | 0570-back-pause.js |
| megabytes | 35002 | 1 | — | 0570-back-pause.js |
| groupedInt | 35003 | 1 | — | 0570-back-pause.js |
| backupOver | 35005 | 35 | — | 0570-back-pause.js |
| backupData | 35041 | 23 | — | 0570-back-pause.js |
| backupExport | 35064 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35101 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35115 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35133 | 13 | — | 0570-back-pause.js |
| backupArrived | 35147 | 7 | — | 0570-back-pause.js |
| backupSheet | 35155 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35185 | 12 | — | 0570-back-pause.js |
| backupApply | 35197 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35245 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35246 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35279 | 3 | — | 0580-boot.js |
| activeSkin | 35282 | 1 | — | 0580-boot.js |
| skinFace | 35284 | 6 | — | 0580-boot.js |
| openSettingAt | 35291 | 8 | — | 0580-boot.js |
| openThemes | 35300 | 5 | — | 0580-boot.js |
| closeSkinTip | 35310 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35311 | 21 | skinTip | 0580-boot.js |
| tellBars | 35335 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35345 | 7 | — | 0580-boot.js |
| addKeyHint | 35353 | 4 | — | 0580-boot.js |
| syncKeyHints | 35357 | 6 | — | 0580-boot.js |
| fitKeyHints | 35365 | 13 | — | 0580-boot.js |
| applyTheme | 35379 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35410 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35434 | 20 | — | 0580-boot.js |
| chooseLanguage | 35457 | 5 | — | 0580-boot.js |
| langAutoLabel | 35463 | 5 | — | 0580-boot.js |
| langAutoNote | 35468 | 1 | — | 0580-boot.js |
| setLanguage | 35469 | 25 | — | 0580-boot.js |
| boot | 35518 | 28 | — | 0580-boot.js |
| startupMark | 35551 | 8 | — | 0580-boot.js |
| startEngine | 35559 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
