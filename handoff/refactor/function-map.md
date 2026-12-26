# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,650、ページの関数の一番上の関数 1,760、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24324 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32373 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31394 | 679 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25740 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5530 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24068 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33260 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29210 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27185 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14407 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36088 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17770 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26398 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23153 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9427 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20459 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34388 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22146 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21231 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17993 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22945 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11848 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30994 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27554 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18557 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34090 | 146 | tools | 0480-tools-1.js |
| revShells | 17249 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17513 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4959 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15111 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12017 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1829 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2824 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29447 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1651 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11169 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1836 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2329 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27735 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8543 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2791 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27848 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31267 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1833 | 57 | 2 | keepLine, releaseKept |
| histSel | 1811 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1838 | 8 | 2 | liveCell, liveCellOff |
| page | 2120 | 7 | 2 | setPage, settingsChanged |
| sugData | 13159 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1813 | 5 | 2 | memAdd, memOp |
| backupTip | 38277 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1811 | 4 | 2 | closeNews, showNews |
| fromBand | 1839 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5459 | 4 | 2 | commit, commitWork |
| ansLater | 563 | 3 | 2 | ansAgain, ansBack |
| committing | 5459 | 3 | 2 | commit, commitWork |
| skinTip | 38342 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1811 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1838 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1909 | 2 | 2 | autoFold, foldKeys |
| refitT | 824 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 905 | 1 | 2 | openSettings, saveSettings |
| livePending | 1837 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5459 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12506 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13159 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36980 | 1 | 2 | clearHistImport, importHistory |
| S | 873 | 81 | 1 | openSettings |
| NF | 937 | 44 | 1 | applyNumFmt |
| commaMode | 937 | 33 | 1 | applyNumFmt |
| engineReady | 3535 | 11 | 1 | startEngine |
| ansNos | 1669 | 10 | 1 | setAnsNos |
| PRO | 1214 | 6 | 1 | proChanged |
| keysFolded | 2373 | 6 | 1 | foldKeys |
| rpnKeys | 2284 | 5 | 1 | buildKeypad |
| dualKeys | 2329 | 5 | 1 | applyDualKeys |
| histTouching | 1852 | 4 | 1 | histTouchEnd |
| digitsSeen | 28635 | 4 | 1 | digitsMark |
| histReveal | 1842 | 3 | 1 | revealHistLine |
| pinch | 1969 | 3 | 1 | bindPinch |
| engineName | 36494 | 3 | 1 | startEngine |
| ansFromPage | 573 | 2 | 1 | setAnsFromPage |
| liveRes | 1837 | 2 | 1 | showPreview |
| progEl | 2501 | 2 | 1 | progBand |
| rpnEl | 2701 | 2 | 1 | rpnPaint |
| previewTimer | 3535 | 2 | 1 | exprChanged |
| busyTimer | 5459 | 2 | 1 | commitWork |
| flashTimer | 5824 | 2 | 1 | flashRecorded |
| iRad | 15517 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 579 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 802 | 1 | — | 0040-settings.js |
| clampText | 803 | 1 | — | 0040-settings.js |
| textFactor | 804 | 1 | — | 0040-settings.js |
| textScale | 805 | 1 | — | 0040-settings.js |
| histScale | 806 | 1 | — | 0040-settings.js |
| wrapMode | 814 | 1 | — | 0040-settings.js |
| wrapChars | 815 | 1 | — | 0040-settings.js |
| applyWrap | 816 | 5 | — | 0040-settings.js |
| applyTextSize | 825 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 841 | 5 | refitT | 0040-settings.js |
| setTextFactor | 848 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 919 | 4 | — | 0050-number-format.js |
| localeFormat | 926 | 11 | — | 0050-number-format.js |
| groupLike | 944 | 14 | — | 0050-number-format.js |
| applyNumFmt | 959 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 991 | 14 | — | 0050-number-format.js |
| isDigit | 1005 | 1 | — | 0050-number-format.js |
| ungroupDots | 1011 | 5 | — | 0050-number-format.js |
| unApart | 1019 | 1 | — | 0050-number-format.js |
| toInternal | 1020 | 12 | — | 0050-number-format.js |
| basedPoint | 1033 | 1 | — | 0050-number-format.js |
| toDisplay | 1038 | 1 | — | 0050-number-format.js |
| answerDisplay | 1040 | 1 | — | 0050-number-format.js |
| withSigns | 1041 | 7 | — | 0050-number-format.js |
| displayed | 1048 | 8 | — | 0050-number-format.js |
| mathSource | 1073 | 13 | — | 0050-number-format.js |
| commaMath | 1087 | 17 | — | 0050-number-format.js |
| decSign | 1105 | 1 | — | 0050-number-format.js |
| digitSpaces | 1117 | 27 | — | 0050-number-format.js |
| groupedRun | 1147 | 11 | — | 0050-number-format.js |
| barsProblem | 1161 | 5 | — | 0050-number-format.js |
| formatProblem | 1167 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1215 | 8 | — | 0060-pro.js |
| proOffered | 1223 | 1 | — | 0060-pro.js |
| hasPro | 1224 | 1 | — | 0060-pro.js |
| proGate | 1295 | 6 | — | 0060-pro.js |
| maxPrecision | 1301 | 1 | — | 0060-pro.js |
| try3dLeft | 1311 | 4 | — | 0060-pro.js |
| can3d | 1315 | 1 | — | 0060-pro.js |
| may3d | 1317 | 1 | — | 0060-pro.js |
| open3dOk | 1319 | 6 | — | 0060-pro.js |
| startTry3d | 1325 | 6 | — | 0060-pro.js |
| endTry3d | 1332 | 7 | — | 0060-pro.js |
| showTry3d | 1339 | 1 | — | 0060-pro.js |
| trycadLeft | 1344 | 1 | — | 0060-pro.js |
| trycadMark | 1348 | 1 | — | 0060-pro.js |
| trycadWasOn | 1349 | 1 | — | 0060-pro.js |
| cadOk | 1350 | 12 | — | 0060-pro.js |
| endTrycad | 1362 | 6 | — | 0060-pro.js |
| left3d | 1370 | 6 | — | 0060-pro.js |
| reviewApi | 1400 | 4 | — | 0060-pro.js |
| reviewRec | 1404 | 1 | — | 0060-pro.js |
| installTime | 1412 | 6 | — | 0060-pro.js |
| reviewWhy | 1419 | 22 | — | 0060-pro.js |
| reviewMoment | 1442 | 6 | — | 0060-pro.js |
| askReview | 1448 | 6 | — | 0060-pro.js |
| reviewNote | 1454 | 1 | — | 0060-pro.js |
| noteUse | 1460 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1465 | 9 | — | 0060-pro.js |
| reviewDone | 1475 | 7 | — | 0060-pro.js |
| decimalsOnly | 1489 | 1 | — | 0060-pro.js |
| optsFor | 1490 | 4 | — | 0060-pro.js |
| addNotes | 1497 | 4 | — | 0060-pro.js |
| exactBeside | 1504 | 4 | — | 0060-pro.js |
| plainerForms | 1508 | 18 | — | 0060-pro.js |
| engineOpts | 1526 | 7 | — | 0060-pro.js |
| timeLimit | 1556 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1574 | 14 | — | 0070-history.js |
| histLineCheck | 1616 | 16 | — | 0070-history.js |
| validAnsNo | 1632 | 1 | — | 0070-history.js |
| histNoOf | 1650 | 1 | — | 0070-history.js |
| numberLines | 1653 | 6 | histNo | 0070-history.js |
| ansSkip | 1668 | 1 | — | 0070-history.js |
| setAnsNos | 1677 | 4 | ansNos | 0070-history.js |
| ansOf | 1683 | 13 | — | 0070-history.js |
| ansFollowHistory | 1698 | 9 | — | 0070-history.js |
| ansOfNow | 1708 | 7 | — | 0070-history.js |
| keepAsAns | 1717 | 15 | — | 0070-history.js |
| ansAgain | 1732 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1755 | 6 | — | 0070-history.js |
| ansNowAt | 1762 | 6 | — | 0070-history.js |
| toAsk | 1783 | 1 | — | 0070-history.js |
| askUses | 1784 | 16 | — | 0070-history.js |
| saveHistoryNow | 1801 | 1 | — | 0070-history.js |
| trimHistory | 1804 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1863 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1869 | 1 | — | 0080-elements-1.js |
| histUser | 1870 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1871 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1897 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1912 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1923 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1945 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1951 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1970 | 1 | — | 0080-elements-1.js |
| pinchApply | 1973 | 9 | — | 0080-elements-1.js |
| freezeLong | 1986 | 9 | — | 0080-elements-1.js |
| thawLong | 1995 | 1 | — | 0080-elements-1.js |
| bindPinch | 1996 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2106 | 1 | — | 0080-elements-1.js |
| makeKey | 2145 | 46 | — | 0080-elements-1.js |
| bindPress | 2194 | 25 | — | 0080-elements-1.js |
| openVarPop | 2222 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2234 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2240 | 1 | — | 0080-elements-1.js |
| symPage | 2244 | 23 | — | 0080-elements-1.js |
| symFields | 2268 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2285 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2331 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2354 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2355 | 12 | — | 0080-elements-1.js |
| foldKeys | 2374 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2390 | 35 | — | 0080-elements-1.js |
| setPage | 2425 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2438 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2451 | 9 | — | 0080-elements-1.js |
| progOn | 2471 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2472 | 4 | — | 0080-elements-1.js |
| progType | 2477 | 7 | — | 0080-elements-1.js |
| progInt | 2485 | 5 | — | 0080-elements-1.js |
| progParts | 2490 | 11 | — | 0080-elements-1.js |
| progBand | 2502 | 10 | progEl | 0080-elements-1.js |
| progSave | 2512 | 1 | — | 0080-elements-1.js |
| rpnClean | 2528 | 10 | — | 0080-elements-1.js |
| rpnItem | 2539 | 8 | — | 0080-elements-1.js |
| rpnLine | 2548 | 1 | — | 0080-elements-1.js |
| rpnFill | 2550 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2557 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2564 | 1 | — | 0080-elements-1.js |
| rpnSave | 2566 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2567 | 1 | — | 0080-elements-1.js |
| rpnKey | 2571 | 7 | — | 0080-elements-1.js |
| rpnArg | 2581 | 14 | — | 0080-elements-1.js |
| rpnWork | 2598 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2608 | 1 | — | 0080-elements-1.js |
| rpnTake | 2609 | 16 | — | 0080-elements-1.js |
| rpnOp | 2625 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2650 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2661 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2672 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2678 | 7 | — | 0080-elements-1.js |
| rpnShown | 2689 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2702 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2731 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2734 | 6 | — | 0080-elements-1.js |
| progRefresh | 2741 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2746 | 37 | — | 0080-elements-1.js |
| offerUndo | 2792 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2797 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2815 | 6 | — | 0080-elements-1.js |
| nfOpts | 2825 | 1 | — | 0080-elements-1.js |
| tgt | 2829 | 1 | — | 0080-elements-1.js |
| boxed | 2829 | 1 | — | 0080-elements-1.js |
| targetChanged | 2832 | 1 | — | 0080-elements-1.js |
| boxSelected | 2834 | 1 | — | 0080-elements-1.js |
| insert | 2837 | 34 | — | 0080-elements-1.js |
| naturalKey | 2876 | 17 | — | 0080-elements-1.js |
| naturalMove | 2895 | 11 | — | 0080-elements-1.js |
| mlOn | 2914 | 1 | — | 0080-elements-1.js |
| mlSetup | 2925 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2956 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2958 | 1 | — | 0080-elements-1.js |
| mlFromField | 2962 | 22 | — | 0080-elements-1.js |
| mlPlain | 2984 | 5 | — | 0080-elements-1.js |
| mlChanged | 2991 | 9 | — | 0080-elements-1.js |
| mlText | 3000 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3001 | 2 | — | 0080-elements-1.js |
| mlWords | 3004 | 5 | — | 0080-elements-1.js |
| mlInsert | 3010 | 14 | — | 0080-elements-1.js |
| mlAction | 3025 | 8 | — | 0080-elements-1.js |
| action | 3033 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3123 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3242 | 14 | — | 0080-elements-1.js |
| autosize | 3256 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3278 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3285 | 15 | — | 0080-elements-1.js |
| revealX | 3300 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3323 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3358 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3359 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3395 | 1 | — | 0086-key-modes.js |
| kmParen | 3397 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3403 | 5 | — | 0086-key-modes.js |
| kmBuild | 3408 | 12 | — | 0086-key-modes.js |
| kmTitle | 3420 | 1 | — | 0086-key-modes.js |
| kmChoose | 3421 | 5 | — | 0086-key-modes.js |
| kmSet | 3426 | 4 | — | 0086-key-modes.js |
| kmSync | 3431 | 22 | — | 0086-key-modes.js |
| kmLeave | 3454 | 1 | — | 0086-key-modes.js |
| focusExpr | 3455 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3469 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3488 | 9 | — | 0090-elements-2.js |
| givenExpr | 3504 | 21 | — | 0090-elements-2.js |
| normalizeField | 3525 | 7 | — | 0090-elements-2.js |
| noteField | 3542 | 9 | — | 0090-elements-2.js |
| stepField | 3551 | 13 | — | 0090-elements-2.js |
| syncTyping | 3566 | 1 | — | 0090-elements-2.js |
| exprChanged | 3567 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3588 | 1 | — | 0090-elements-2.js |
| asRead | 3589 | 1 | — | 0090-elements-2.js |
| treeProblem | 3591 | 23 | — | 0090-elements-2.js |
| isOpen | 3615 | 1 | — | 0090-elements-2.js |
| updateMathView | 3619 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3652 | 9 | — | 0090-elements-2.js |
| mathMarks | 3664 | 9 | — | 0090-elements-2.js |
| naturalSource | 3677 | 8 | — | 0090-elements-2.js |
| revealAt | 3685 | 10 | — | 0090-elements-2.js |
| revealIn | 3696 | 5 | — | 0090-elements-2.js |
| inputNotes | 3746 | 70 | — | 0090-elements-2.js |
| withNotes | 3818 | 10 | — | 0090-elements-2.js |
| previewFor | 3830 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3855 | 9 | — | 0090-elements-2.js |
| previewRefs | 3867 | 9 | — | 0090-elements-2.js |
| runPreview | 3876 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3913 | 16 | — | 0090-elements-2.js |
| resultOf | 3931 | 1 | — | 0090-elements-2.js |
| shownText | 3932 | 6 | — | 0090-elements-2.js |
| displayResult | 3938 | 6 | — | 0090-elements-2.js |
| copyResultText | 3946 | 5 | — | 0090-elements-2.js |
| latexOf | 3954 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3988 | 20 | — | 0090-elements-2.js |
| ungroupText | 4010 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4016 | 4 | — | 0090-elements-2.js |
| resultText | 4020 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4031 | 40 | — | 0090-elements-2.js |
| supText | 4084 | 1 | — | 0090-elements-2.js |
| topApprox | 4086 | 13 | — | 0090-elements-2.js |
| resultLines | 4100 | 7 | — | 0090-elements-2.js |
| hasUnits | 4108 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4114 | 7 | — | 0090-elements-2.js |
| numberNodes | 4124 | 41 | — | 0090-elements-2.js |
| plainInto | 4166 | 14 | — | 0090-elements-2.js |
| groupText | 4186 | 14 | — | 0090-elements-2.js |
| mathWords | 4204 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4268 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4299 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4336 | 7 | — | 0090-elements-2.js |
| showResult | 4343 | 20 | — | 0090-elements-2.js |
| showReply | 4363 | 1 | — | 0090-elements-2.js |
| fitLines | 4366 | 33 | — | 0090-elements-2.js |
| isMathWord | 4402 | 1 | — | 0090-elements-2.js |
| mathResult | 4405 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4616 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4617 | 6 | — | 0090-elements-2.js |
| argName | 4703 | 8 | — | 0090-elements-2.js |
| argNames | 4711 | 1 | — | 0090-elements-2.js |
| kindText | 4712 | 7 | — | 0090-elements-2.js |
| localMessage | 4721 | 16 | — | 0090-elements-2.js |
| sayable | 4745 | 1 | — | 0090-elements-2.js |
| POLE | 4746 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4747 | 1 | — | 0090-elements-2.js |
| typedCall | 4749 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4753 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4764 | 1 | — | 0100-giac-1.js |
| casKind | 4768 | 4 | — | 0100-giac-1.js |
| lateReply | 4772 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4774 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4787 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4788 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4798 | 7 | — | 0100-giac-1.js |
| casHint | 4806 | 13 | — | 0100-giac-1.js |
| casLoad | 4822 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4826 | 9 | — | 0100-giac-1.js |
| casFailText | 4837 | 1 | — | 0100-giac-1.js |
| casPlain | 4844 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4845 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4850 | 6 | — | 0100-giac-1.js |
| casChecks | 4859 | 1 | — | 0100-giac-1.js |
| casSame | 4860 | 1 | — | 0100-giac-1.js |
| casClose | 4860 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4861 | 1 | — | 0100-giac-1.js |
| casCheck | 4861 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4868 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4898 | 21 | — | 0100-giac-1.js |
| casAngled | 4924 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4930 | 16 | — | 0100-giac-1.js |
| casSigned | 4949 | 9 | — | 0100-giac-1.js |
| casTry | 4959 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5107 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5130 | 64 | — | 0100-giac-1.js |
| whyNone | 5195 | 6 | — | 0100-giac-1.js |
| topArgs | 5202 | 10 | — | 0100-giac-1.js |
| orderNote | 5214 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5217 | 1 | — | 0100-giac-1.js |
| engineForm | 5218 | 1 | — | 0100-giac-1.js |
| exactAgain | 5229 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5240 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5278 | 15 | — | 0100-giac-1.js |
| quantityName | 5293 | 1 | — | 0100-giac-1.js |
| dimText | 5295 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5307 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5312 | 25 | — | 0100-giac-1.js |
| showPreview | 5345 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5357 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5358 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5359 | 36 | — | 0100-giac-1.js |
| inchHint | 5398 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5412 | 1 | — | 0100-giac-1.js |
| symbolNote | 5415 | 21 | — | 0100-giac-1.js |
| inNote | 5437 | 4 | — | 0100-giac-1.js |
| inchNote | 5441 | 10 | — | 0100-giac-1.js |
| cutMessage | 5452 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5474 | 1 | — | 0100-giac-1.js |
| fieldStep | 5475 | 1 | — | 0100-giac-1.js |
| later | 5476 | 1 | — | 0100-giac-1.js |
| waits | 5477 | 1 | — | 0100-giac-1.js |
| commit | 5498 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5517 | 7 | — | 0100-giac-1.js |
| exactCame | 5527 | 3 | — | 0100-giac-1.js |
| commitWork | 5530 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5816 | 1 | — | 0100-giac-1.js |
| keptStale | 5817 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5821 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5825 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5835 | 12 | — | 0100-giac-1.js |
| keepLine | 5847 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5888 | 20 | — | 0100-giac-1.js |
| releaseKept | 5910 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5942 | 1 | — | 0100-giac-1.js |
| keptCut | 5949 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6000 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6025 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6053 | 16 | — | 0100-giac-1.js |
| definitionMade | 6069 | 27 | — | 0100-giac-1.js |
| setInput | 6096 | 12 | — | 0100-giac-1.js |
| hasAns | 6114 | 1 | — | 0110-giac-2.js |
| ansResolved | 6115 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6136 | 7 | — | 0110-giac-2.js |
| announce | 6168 | 7 | — | 0110-giac-2.js |
| formBoxes | 6201 | 1 | — | 0110-giac-2.js |
| cfRow | 6203 | 1 | — | 0110-giac-2.js |
| cfCol | 6204 | 1 | — | 0110-giac-2.js |
| cfOp | 6205 | 1 | — | 0110-giac-2.js |
| cfBig | 6206 | 1 | — | 0110-giac-2.js |
| cfT | 6207 | 1 | — | 0110-giac-2.js |
| cfLbl | 6208 | 1 | — | 0110-giac-2.js |
| textWidth | 6308 | 1 | — | 0110-giac-2.js |
| cfTeX | 6310 | 1 | — | 0110-giac-2.js |
| renderTeX | 6311 | 4 | — | 0110-giac-2.js |
| scanBox | 6319 | 11 | — | 0110-giac-2.js |
| boxText | 6331 | 5 | — | 0110-giac-2.js |
| asUnknown | 6339 | 5 | — | 0110-giac-2.js |
| formUnknown | 6347 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6349 | 9 | — | 0110-giac-2.js |
| formVar | 6359 | 5 | — | 0110-giac-2.js |
| formValue | 6364 | 10 | — | 0110-giac-2.js |
| eqNames | 6375 | 4 | — | 0110-giac-2.js |
| countEq | 6379 | 1 | — | 0110-giac-2.js |
| formProblems | 6381 | 36 | — | 0110-giac-2.js |
| formMissing | 6418 | 9 | — | 0110-giac-2.js |
| openForm | 6428 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6551 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6613 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6637 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6687 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6691 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6726 | 7 | — | 0110-giac-2.js |
| showCellPos | 6733 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6738 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6767 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6777 | 1 | — | 0110-giac-2.js |
| buildEquations | 6778 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6812 | 2 | — | 0110-giac-2.js |
| removeEquation | 6814 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6825 | 6 | — | 0110-giac-2.js |
| eqSide | 6832 | 5 | — | 0110-giac-2.js |
| solveExpr | 6837 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6851 | 4 | — | 0110-giac-2.js |
| closeForm | 6855 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6867 | 4 | — | 0110-giac-2.js |
| focusBox | 6874 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6883 | 11 | — | 0110-giac-2.js |
| formEnter | 6897 | 17 | — | 0110-giac-2.js |
| formChanged | 6914 | 68 | — | 0110-giac-2.js |
| revealResult | 6986 | 14 | — | 0110-giac-2.js |
| formInsert | 7001 | 17 | — | 0110-giac-2.js |
| formCalculate | 7018 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7051 | 8 | — | 0110-giac-2.js |
| formRestore | 7059 | 8 | — | 0110-giac-2.js |
| formRemember | 7068 | 19 | — | 0110-giac-2.js |
| keepDraft | 7090 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7095 | 5 | — | 0110-giac-2.js |
| formStep | 7101 | 14 | — | 0110-giac-2.js |
| formClear | 7115 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7126 | 23 | — | 0110-giac-2.js |
| matrixCells | 7150 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7160 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7173 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7190 | 11 | — | 0110-giac-2.js |
| pasteValue | 7203 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7211 | 10 | — | 0110-giac-2.js |
| pastedValues | 7222 | 12 | — | 0110-giac-2.js |
| pasteText | 7236 | 6 | — | 0110-giac-2.js |
| clipApi | 7245 | 1 | — | 0110-giac-2.js |
| clipShow | 7248 | 4 | — | 0110-giac-2.js |
| clipLook | 7252 | 8 | — | 0110-giac-2.js |
| clipPaste | 7260 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7273 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7340 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7349 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7378 | 27 | — | 0110-giac-2.js |
| parseBlock | 7405 | 17 | — | 0110-giac-2.js |
| formPaste | 7422 | 42 | — | 0110-giac-2.js |
| splitTop | 7466 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7477 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7520 | 9 | — | 0110-giac-2.js |
| hasX | 7535 | 1 | — | 0110-giac-2.js |
| r6 | 7536 | 1 | — | 0110-giac-2.js |
| eqVars | 7537 | 4 | — | 0110-giac-2.js |
| formGraphable | 7541 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7561 | 12 | — | 0110-giac-2.js |
| around | 7573 | 1 | — | 0110-giac-2.js |
| pairText | 7574 | 1 | — | 0110-giac-2.js |
| formGraph | 7575 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7659 | 11 | — | 0120-giac-3.js |
| plotSystem | 7671 | 15 | — | 0120-giac-3.js |
| matrixRows | 7697 | 15 | — | 0120-giac-3.js |
| graphRoute | 7712 | 39 | — | 0120-giac-3.js |
| graphOf | 7751 | 23 | — | 0120-giac-3.js |
| graphLabel | 7775 | 2 | — | 0120-giac-3.js |
| plottable | 7782 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7791 | 1 | — | 0120-giac-3.js |
| beforeClose | 7793 | 4 | — | 0120-giac-3.js |
| selectBox | 7799 | 17 | — | 0120-giac-3.js |
| firstPart | 7818 | 1 | — | 0120-giac-3.js |
| referenceParts | 7832 | 1 | — | 0120-giac-3.js |
| referenceText | 7833 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7834 | 1 | — | 0120-giac-3.js |
| lineRefs | 7836 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7837 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7864 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7886 | 1 | — | 0120-giac-3.js |
| refsPut | 7888 | 22 | — | 0120-giac-3.js |
| putAns | 7914 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7925 | 1 | — | 0120-giac-3.js |
| isOwnName | 7936 | 1 | — | 0120-giac-3.js |
| ansApart | 7937 | 1 | — | 0120-giac-3.js |
| ansFixed | 7938 | 12 | — | 0120-giac-3.js |
| ansNot | 7950 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7964 | 1 | — | 0120-giac-3.js |
| hasConstant | 7997 | 4 | — | 0120-giac-3.js |
| rowValue | 8002 | 9 | — | 0120-giac-3.js |
| insertText | 8015 | 1 | — | 0120-giac-3.js |
| wrapValue | 8016 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8019 | 7 | — | 0120-giac-3.js |
| roundHowText | 8027 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8033 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8039 | 1 | — | 0120-giac-3.js |
| sureZeros | 8044 | 5 | — | 0120-giac-3.js |
| farFrom | 8050 | 8 | — | 0120-giac-3.js |
| halfUlp | 8059 | 1 | — | 0120-giac-3.js |
| keptValue | 8067 | 10 | — | 0120-giac-3.js |
| applyUnc | 8079 | 1 | — | 0120-giac-3.js |
| settlePM | 8084 | 1 | — | 0120-giac-3.js |
| settleUnc | 8089 | 23 | — | 0120-giac-3.js |
| pmRight | 8129 | 1 | — | 0120-giac-3.js |
| lossKind | 8130 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8145 | 1 | — | 0120-giac-3.js |
| lossFound | 8149 | 18 | — | 0120-giac-3.js |
| settleLoss | 8169 | 35 | — | 0120-giac-3.js |
| lossPreview | 8206 | 6 | — | 0120-giac-3.js |
| decParts | 8214 | 1 | — | 0120-giac-3.js |
| sigDigits | 8216 | 1 | — | 0120-giac-3.js |
| roundSig | 8218 | 1 | — | 0120-giac-3.js |
| decAgree | 8220 | 1 | — | 0120-giac-3.js |
| curPrecision | 8222 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8226 | 1 | — | 0120-giac-3.js |
| ansBack | 8242 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8260 | 1 | — | 0120-giac-3.js |
| bigGet | 8266 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8269 | 1 | — | 0120-giac-3.js |
| bigTried | 8270 | 1 | — | 0120-giac-3.js |
| hpGet | 8271 | 1 | — | 0120-giac-3.js |
| selUnc | 8275 | 5 | — | 0120-giac-3.js |
| lineUsable | 8281 | 1 | — | 0120-giac-3.js |
| refApprox | 8283 | 7 | — | 0120-giac-3.js |
| refineRefs | 8294 | 36 | — | 0120-giac-3.js |
| askExact | 8338 | 6 | — | 0120-giac-3.js |
| askValue | 8344 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8353 | 12 | — | 0120-giac-3.js |
| knowSure | 8367 | 26 | — | 0120-giac-3.js |
| sureRefs | 8394 | 6 | — | 0120-giac-3.js |
| lineAgain | 8405 | 1 | — | 0120-giac-3.js |
| ungrouped | 8406 | 1 | — | 0120-giac-3.js |
| bigExact | 8407 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8448 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8460 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8466 | 4 | — | 0120-giac-3.js |
| insertResult | 8471 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8510 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8519 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8521 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8527 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8528 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8536 | 1 | — | 0120-giac-3.js |
| renderHistory | 8544 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8583 | 4 | — | 0120-giac-3.js |
| drawOlder | 8587 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8602 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8606 | 12 | — | 0120-giac-3.js |
| historyItem | 8619 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8682 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8708 | 16 | — | 0120-giac-3.js |
| oneItems | 8731 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8732 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8733 | 11 | — | 0120-giac-3.js |
| oneLines | 8744 | 14 | — | 0120-giac-3.js |
| edgeFade | 8760 | 6 | — | 0120-giac-3.js |
| fadeSel | 8770 | 1 | — | 0120-giac-3.js |
| fadesIn | 8771 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8784 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8796 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8827 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8879 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8880 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8888 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8923 | 1 | — | 0120-giac-3.js |
| historyMenu | 8924 | 93 | — | 0120-giac-3.js |
| functionOfX | 9020 | 8 | — | 0120-giac-3.js |
| outerParens | 9029 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9048 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9107 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9117 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9127 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9140 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9145 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9157 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9159 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9172 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9175 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9195 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9201 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9202 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9209 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9239 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9240 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9244 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9262 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9380 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9427 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9618 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9680 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9715 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9736 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10850 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10864 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10867 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10873 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10874 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10891 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10895 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10896 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10908 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10918 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10980 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11020 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11153 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11195 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11202 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11203 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11215 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11216 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11217 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11218 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11224 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11250 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11261 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11275 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11343 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11385 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11394 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11403 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11412 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11422 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11438 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11446 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11452 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11468 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11473 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11485 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11486 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11488 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11491 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11497 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11510 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11511 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11513 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11520 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11538 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11549 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11554 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11568 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11584 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11591 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11599 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11600 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11649 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11651 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11698 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11716 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11724 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11745 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11746 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11759 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11775 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11809 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11823 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11830 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11831 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11843 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11848 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12009 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12019 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12037 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12046 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12067 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12073 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12094 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12100 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12110 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12125 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12157 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12162 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12201 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12231 | 4 | — | 0150-a-line-of-the.js |
| layers | 12235 | 17 | — | 0150-a-line-of-the.js |
| panel | 12254 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12299 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12374 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12382 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12399 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12450 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12480 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12507 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12512 | 14 | — | 0160-examples.js |
| runStarter | 12526 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12536 | 1 | — | 0160-examples.js |
| useExample | 12678 | 4 | — | 0160-examples.js |
| openExamples | 12682 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12718 | 8 | — | 0170-catalogs.js |
| readCatalog | 12726 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12780 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12788 | 7 | — | 0170-catalogs.js |
| catName | 12836 | 1 | — | 0170-catalogs.js |
| openCatalog | 12998 | 68 | — | 0170-catalogs.js |
| localName | 13071 | 8 | — | 0170-catalogs.js |
| catalogRow | 13079 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13119 | 6 | — | 0170-catalogs.js |
| argSep | 13127 | 1 | — | 0170-catalogs.js |
| syntaxText | 13128 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13139 | 4 | — | 0170-catalogs.js |
| useItem | 13143 | 5 | — | 0170-catalogs.js |
| unitText | 13186 | 5 | — | 0170-catalogs.js |
| loadSugData | 13191 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13198 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13226 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13242 | 15 | — | 0170-catalogs.js |
| unitsIn | 13259 | 14 | — | 0170-catalogs.js |
| unitNote | 13273 | 1 | — | 0170-catalogs.js |
| conversionChips | 13301 | 13 | — | 0170-catalogs.js |
| nameChips | 13316 | 40 | — | 0170-catalogs.js |
| unitCategory | 13357 | 4 | — | 0170-catalogs.js |
| showSuggest | 13361 | 11 | — | 0170-catalogs.js |
| applySuggest | 13373 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13400 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13442 | 62 | — | 0170-catalogs.js |
| argContext | 13510 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13528 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13565 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13597 | 1 | — | 0180-plot.js |
| topParts | 13599 | 12 | — | 0180-plot.js |
| topEquals | 13612 | 9 | — | 0180-plot.js |
| polarText | 13622 | 1 | — | 0180-plot.js |
| lineItems | 13624 | 28 | — | 0180-plot.js |
| equal2dKey | 13656 | 1 | — | 0180-plot.js |
| equal2dFor | 13657 | 9 | — | 0180-plot.js |
| plotItems | 13666 | 7 | — | 0180-plot.js |
| itemDefines | 13676 | 1 | — | 0180-plot.js |
| boxKind | 13691 | 1 | — | 0180-plot.js |
| tRange | 13693 | 1 | — | 0180-plot.js |
| sampleCurve | 13695 | 28 | — | 0180-plot.js |
| marchCells | 13725 | 48 | — | 0180-plot.js |
| gridAxis | 13773 | 1 | — | 0180-plot.js |
| computeImplicit | 13775 | 50 | — | 0180-plot.js |
| implicitWindow | 13826 | 8 | — | 0180-plot.js |
| shownExpr | 13837 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13849 | 1 | — | 0190-sliders.js |
| fkLetters | 13852 | 4 | — | 0190-sliders.js |
| sliderLetters | 13856 | 10 | — | 0190-sliders.js |
| withSliders | 13867 | 4 | — | 0190-sliders.js |
| sliderOf | 13874 | 9 | — | 0190-sliders.js |
| sliderSet | 13883 | 5 | — | 0190-sliders.js |
| sliderValues | 13888 | 5 | — | 0190-sliders.js |
| sliderShown | 13893 | 1 | — | 0190-sliders.js |
| sliderBox | 13896 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14024 | 22 | — | 0190-sliders.js |
| sliderGif | 14048 | 39 | — | 0190-sliders.js |
| frameWithBand | 14088 | 12 | — | 0190-sliders.js |
| closedCurve | 14102 | 6 | — | 0190-sliders.js |
| selfCrossings | 14114 | 35 | — | 0190-sliders.js |
| crossesItself | 14149 | 40 | — | 0190-sliders.js |
| polarCover | 14198 | 42 | — | 0190-sliders.js |
| overlapShare | 14240 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14280 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14311 | 1 | — | 0190-sliders.js |
| curveValue | 14312 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14333 | 23 | — | 0190-sliders.js |
| computeCurves | 14356 | 12 | — | 0190-sliders.js |
| curvesBox | 14369 | 8 | — | 0190-sliders.js |
| drawCurves | 14377 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14397 | 10 | — | 0190-sliders.js |
| openPlot | 14407 | 213 | — | 0190-sliders.js |
| openPlotWith | 14628 | 30 | — | 0190-sliders.js |
| askEngine | 14663 | 4 | — | 0190-sliders.js |
| askNumber | 14672 | 4 | — | 0190-sliders.js |
| askText | 14678 | 1 | — | 0190-sliders.js |
| withoutC | 14682 | 8 | — | 0190-sliders.js |
| applyPending | 14691 | 45 | — | 0190-sliders.js |
| compute | 14736 | 98 | — | 0190-sliders.js |
| autoView | 14834 | 50 | — | 0190-sliders.js |
| ctlRoom | 14885 | 4 | — | 0190-sliders.js |
| withoutRoom | 14890 | 5 | — | 0190-sliders.js |
| gifRoom | 14896 | 5 | — | 0190-sliders.js |
| niceStep | 14901 | 6 | — | 0190-sliders.js |
| fmt | 14908 | 7 | — | 0190-sliders.js |
| gridValues | 14917 | 8 | — | 0190-sliders.js |
| viewOk | 14926 | 4 | — | 0190-sliders.js |
| draw | 14930 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15041 | 27 | — | 0190-sliders.js |
| shortValue | 15070 | 10 | — | 0190-sliders.js |
| zoom | 15080 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15111 | 134 | — | 0190-sliders.js |
| showPoint | 15245 | 22 | — | 0190-sliders.js |
| setItems | 15268 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15300 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15348 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15349 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15354 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15370 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15374 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15375 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15390 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15419 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15429 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15454 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15515 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15520 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15521 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15523 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15527 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15538 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15549 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15559 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15585 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15603 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15627 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15639 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15648 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15651 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15653 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15661 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15681 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15704 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15712 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15714 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15728 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15754 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15756 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15762 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15777 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15785 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15787 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15807 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15830 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15836 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15843 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15865 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15896 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15902 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15912 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15944 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15964 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15966 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15976 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15994 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16002 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16009 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16026 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16038 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16051 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16053 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16058 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16064 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16065 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16067 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16068 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16075 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16085 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16093 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16145 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16150 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16158 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16173 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16205 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16274 | 65 | — | 0230-area.js |
| syncAreaBox | 16340 | 8 | — | 0230-area.js |
| setAreaOpen | 16350 | 11 | — | 0230-area.js |
| revToggled | 16363 | 11 | — | 0230-area.js |
| revFailed | 16382 | 6 | — | 0230-area.js |
| revLit | 16388 | 1 | — | 0230-area.js |
| revTo3d | 16389 | 25 | — | 0230-area.js |
| revHint | 16416 | 13 | — | 0230-area.js |
| revReady | 16431 | 7 | — | 0230-area.js |
| buildShapes | 16442 | 27 | — | 0230-area.js |
| buildShapes2d | 16469 | 1 | — | 0230-area.js |
| drawShape2d | 16472 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16484 | 23 | — | 0230-area.js |
| areaG | 16507 | 1 | — | 0230-area.js |
| areaTyped | 16511 | 1 | — | 0230-area.js |
| areaPairChanged | 16512 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16584 | 16 | — | 0230-area.js |
| findCrossings | 16604 | 44 | — | 0230-area.js |
| crossingsOver | 16651 | 12 | — | 0230-area.js |
| niceNumber | 16665 | 14 | — | 0230-area.js |
| short | 16679 | 1 | — | 0230-area.js |
| splitRoots | 16681 | 8 | — | 0230-area.js |
| computeArea | 16692 | 12 | — | 0230-area.js |
| areaNotDrawn | 16705 | 10 | — | 0230-area.js |
| areaKey | 16716 | 4 | — | 0230-area.js |
| showAreaMode | 16720 | 7 | — | 0230-area.js |
| setAreaMode | 16727 | 11 | — | 0230-area.js |
| revealArea | 16739 | 9 | — | 0230-area.js |
| computeAreaOnly | 16749 | 95 | — | 0230-area.js |
| seriesY | 16846 | 11 | — | 0230-area.js |
| drawArea | 16857 | 88 | — | 0230-area.js |
| fmtK | 16946 | 5 | — | 0230-area.js |
| revState | 16952 | 4 | — | 0230-area.js |
| revUndoable | 16956 | 12 | — | 0230-area.js |
| revRestore | 16968 | 7 | — | 0230-area.js |
| revOpen | 16976 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16995 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16996 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16998 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17003 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17015 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17018 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17031 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17046 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17095 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17102 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17109 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17120 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17143 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17164 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17178 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17188 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17192 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17247 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17249 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17395 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17422 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17513 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17659 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17691 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17704 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17720 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17721 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17723 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17735 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17748 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17755 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17759 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17770 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17976 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17993 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18159 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18177 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18180 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18204 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18224 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18231 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18256 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18269 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18335 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18448 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18483 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18496 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18526 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18548 | 1 | — | 0260-volume.js |
| shapeTo3d | 18550 | 7 | — | 0260-volume.js |
| buildVolume3d | 18557 | 146 | — | 0260-volume.js |
| volumeAuto | 18705 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18717 | 7 | — | 0260-volume.js |
| drawSphere | 18726 | 26 | — | 0260-volume.js |
| clearVolume | 18753 | 8 | — | 0260-volume.js |
| setVolumeShade | 18763 | 15 | — | 0260-volume.js |
| solidNow | 18786 | 7 | — | 0260-volume.js |
| showSolidValues | 18793 | 17 | — | 0260-volume.js |
| solidRefresh | 18811 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18816 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18823 | 30 | — | 0260-volume.js |
| volumeSetup | 18854 | 10 | — | 0260-volume.js |
| realRegion | 18874 | 10 | — | 0260-volume.js |
| findRealRegion | 18884 | 58 | — | 0260-volume.js |
| signChanges | 18943 | 9 | — | 0260-volume.js |
| polar | 18952 | 1 | — | 0260-volume.js |
| regionExpr | 18955 | 6 | — | 0260-volume.js |
| regionNumeric | 18963 | 10 | — | 0260-volume.js |
| regionDigits | 18974 | 1 | — | 0260-volume.js |
| regionExact | 18980 | 1 | — | 0260-volume.js |
| regionIntegral | 18983 | 8 | — | 0260-volume.js |
| aboutValue | 18992 | 1 | — | 0260-volume.js |
| computeVolume | 18995 | 32 | — | 0260-volume.js |
| encOffer | 19030 | 9 | — | 0260-volume.js |
| computeSurface | 19041 | 71 | — | 0260-volume.js |
| encD | 19135 | 1 | — | 0260-volume.js |
| encGrid | 19137 | 5 | — | 0260-volume.js |
| encParts | 19143 | 22 | — | 0260-volume.js |
| encEdge | 19167 | 14 | — | 0260-volume.js |
| nearSimples | 19182 | 12 | — | 0260-volume.js |
| nearSimple | 19194 | 1 | — | 0260-volume.js |
| shiftSq | 19196 | 1 | — | 0260-volume.js |
| encValues | 19198 | 1 | — | 0260-volume.js |
| encRound | 19200 | 39 | — | 0260-volume.js |
| encRect | 19241 | 33 | — | 0260-volume.js |
| encSum | 19276 | 28 | — | 0260-volume.js |
| encNumeric | 19306 | 6 | — | 0260-volume.js |
| encText | 19313 | 12 | — | 0260-volume.js |
| encExpr | 19327 | 13 | — | 0260-volume.js |
| encIntegral | 19342 | 20 | — | 0260-volume.js |
| encRegion | 19365 | 34 | — | 0260-volume.js |
| computeEnclosed | 19400 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19490 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19491 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19504 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19516 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19537 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19539 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19639 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19712 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19729 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19729 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19731 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19739 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19754 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19762 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19768 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19803 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19813 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19825 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19909 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19915 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19924 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20003 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20005 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20014 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20039 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20070 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20136 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20156 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20169 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20180 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20181 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20187 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20245 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20246 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20246 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20247 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20248 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20249 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20250 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20287 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20301 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20302 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20308 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20332 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20341 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20376 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20383 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20386 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20393 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20411 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20418 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20446 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20453 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20458 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20459 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20649 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20662 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20712 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20720 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20736 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20770 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20788 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20789 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20796 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20802 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20814 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20819 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20834 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20853 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20874 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20924 | 10 | — | 0290-3d-plot-1.js |
| labText | 20935 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20938 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20939 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20950 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20965 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20970 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20989 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21004 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21033 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21035 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21037 | 1 | — | 0290-3d-plot-1.js |
| digits | 21039 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21049 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21053 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21060 | 29 | — | 0290-3d-plot-1.js |
| digText | 21090 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21099 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21101 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21103 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21107 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21119 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21199 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21208 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21224 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21231 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21404 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21431 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21460 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21481 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21493 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21506 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21519 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21577 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21580 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21609 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21687 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21718 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21759 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21804 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21811 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21817 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21826 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21831 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21837 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21838 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21839 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21843 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21844 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21845 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21853 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21905 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21929 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21986 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22016 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22049 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22073 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22080 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22139 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22146 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22357 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22376 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22419 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22422 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22423 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22425 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22429 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22435 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22550 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22599 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22619 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22754 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22767 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22824 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22945 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23110 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23153 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23354 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23375 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23377 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23388 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23407 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23438 | 1 | — | 0310-3d-plot-3.js |
| pp | 23440 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23443 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23450 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23460 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23467 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23505 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23545 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23553 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23560 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23590 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23592 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23599 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23616 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23630 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23705 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23820 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23890 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23919 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23972 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23997 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24056 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24068 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24320 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24324 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25111 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25124 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25145 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25176 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25396 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25397 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25399 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25408 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25409 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25411 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25414 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25415 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25421 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25432 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25433 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25446 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25479 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25493 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25513 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25536 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25560 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25580 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25597 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25602 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25608 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25622 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25623 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25640 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25666 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25677 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25701 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25714 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25740 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26283 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26289 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26291 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26310 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26368 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26372 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26378 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26386 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26398 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26600 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26662 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26665 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26668 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26669 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26670 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26696 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26703 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26715 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26724 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26744 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26767 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26773 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26777 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26796 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26834 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26878 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26912 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26914 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26915 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26921 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26923 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26935 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26948 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26960 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26971 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26990 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27003 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27025 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27032 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27044 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27049 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27094 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27122 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27137 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27185 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27405 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27430 | 14 | — | 0380-user-definitions.js |
| noteNames | 27445 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27464 | 8 | — | 0380-user-definitions.js |
| noArgument | 27473 | 1 | — | 0380-user-definitions.js |
| savedForm | 27475 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27480 | 30 | — | 0380-user-definitions.js |
| renameDef | 27514 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27525 | 5 | — | 0380-user-definitions.js |
| defsNow | 27531 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27537 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27553 | 1 | — | 0380-user-definitions.js |
| openDefs | 27554 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27709 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27717 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27736 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27764 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27774 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27775 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27784 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27795 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27805 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27849 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27870 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27882 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27895 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27908 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27909 | 28 | — | 0400-history-search-selection.js |
| selKey | 27942 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27943 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27967 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27992 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28000 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28029 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28037 | 12 | — | 0400-history-search-selection.js |
| selMore | 28049 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28122 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28127 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28139 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28140 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28156 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28165 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28195 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28209 | 7 | — | 0410-memory-keys.js |
| showMemory | 28216 | 10 | — | 0410-memory-keys.js |
| memOp | 28232 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28251 | 1 | — | 0410-memory-keys.js |
| memRecall | 28260 | 3 | — | 0410-memory-keys.js |
| memAdd | 28265 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28335 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28341 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28358 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28363 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28380 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28390 | 5 | — | 0420-what-is-new.js |
| CARDS | 28397 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28405 | 5 | — | 0420-what-is-new.js |
| closeNews | 28412 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28413 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28457 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28480 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28481 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28484 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28495 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28497 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28526 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28536 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28541 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28550 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28600 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28602 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28618 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28627 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28636 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28644 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28646 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28664 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28686 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28704 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28713 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28730 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28733 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28739 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28748 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28758 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28769 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28794 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28798 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28805 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28826 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28827 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28841 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28847 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28853 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28868 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28972 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28979 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29007 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29013 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29022 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29029 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29036 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29038 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29044 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29049 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29054 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29055 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29056 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29065 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29070 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29081 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29088 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29112 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29115 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29132 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29163 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29170 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29173 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29176 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29180 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29191 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29210 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29432 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29450 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29452 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29460 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29463 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29472 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29479 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29486 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29514 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29515 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29519 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29531 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29545 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29607 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29640 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29727 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29740 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29777 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29779 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29781 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29784 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29791 | 1 | — | 0440-everyday-calculations.js |
| grown | 29794 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29796 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29875 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29877 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29916 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29923 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29925 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29926 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29928 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29928 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29930 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29932 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29935 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29939 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29939 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29941 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29942 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29943 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29945 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29947 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29960 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29964 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29965 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29969 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30028 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30038 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30048 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30146 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30220 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30269 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30346 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30390 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30400 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30460 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30467 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30469 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30489 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30490 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30491 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30493 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30496 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30497 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30543 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30558 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30562 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30568 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30574 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30621 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30637 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30639 | 5 | — | 0460-statistics-1.js |
| statNum | 30645 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30660 | 5 | — | 0460-statistics-1.js |
| statVal | 30669 | 4 | — | 0460-statistics-1.js |
| statPlain | 30681 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30692 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30704 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30716 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30729 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30736 | 4 | — | 0460-statistics-1.js |
| statMedian | 30746 | 1 | — | 0460-statistics-1.js |
| statSum | 30750 | 5 | — | 0460-statistics-1.js |
| statOne | 30756 | 17 | — | 0460-statistics-1.js |
| allSame | 30776 | 1 | — | 0460-statistics-1.js |
| statLine | 30779 | 17 | — | 0460-statistics-1.js |
| statR2 | 30798 | 10 | — | 0460-statistics-1.js |
| statModels | 30809 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30926 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30940 | 1 | — | 0460-statistics-1.js |
| notePut | 30941 | 1 | — | 0460-statistics-1.js |
| noteSum | 30942 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30943 | 21 | — | 0460-statistics-1.js |
| slipKey | 30992 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30994 | 155 | — | 0460-statistics-1.js |
| importDecode | 31164 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31181 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31202 | 7 | — | 0460-statistics-1.js |
| importParse | 31210 | 33 | — | 0460-statistics-1.js |
| importFailText | 31243 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31254 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31269 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31344 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31368 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31374 | 2 | — | 0460-statistics-1.js |
| noteWord | 31378 | 1 | — | 0460-statistics-1.js |
| noteUses | 31380 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31394 | 679 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32078 | 9 | — | 0460-statistics-1.js |
| DISTS | 32088 | 7 | — | 0460-statistics-1.js |
| distCheck | 32097 | 7 | — | 0460-statistics-1.js |
| distPdf | 32105 | 14 | — | 0460-statistics-1.js |
| distMoments | 32140 | 7 | — | 0470-statistics-2.js |
| distRange | 32147 | 8 | — | 0470-statistics-2.js |
| distExpr | 32161 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32178 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32221 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32249 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32265 | 8 | — | 0470-statistics-2.js |
| tickNum | 32273 | 1 | — | 0470-statistics-2.js |
| binStep | 32277 | 10 | — | 0470-statistics-2.js |
| statPoly | 32288 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32309 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32311 | 1 | — | 0470-statistics-2.js |
| statsNow | 32317 | 1 | — | 0470-statistics-2.js |
| statsWith | 32324 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32336 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32359 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32373 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33118 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33122 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33123 | 1 | — | 0470-statistics-2.js |
| unitKind | 33134 | 1 | — | 0470-statistics-2.js |
| convUnits | 33137 | 1 | — | 0470-statistics-2.js |
| unitShort | 33139 | 1 | — | 0470-statistics-2.js |
| unitName | 33141 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33143 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33144 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33146 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33148 | 4 | — | 0470-statistics-2.js |
| plainText | 33158 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33160 | 6 | — | 0470-statistics-2.js |
| currencySign | 33167 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33172 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33174 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33177 | 1 | — | 0470-statistics-2.js |
| unitParts | 33179 | 12 | — | 0470-statistics-2.js |
| unitFind | 33192 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33206 | 33 | — | 0470-statistics-2.js |
| openConverter | 33241 | 5 | — | 0470-statistics-2.js |
| convertPane | 33253 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33260 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33713 | 1 | — | 0480-tools-1.js |
| toolMatches | 33714 | 6 | — | 0480-tools-1.js |
| toolTexts | 33725 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33738 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33747 | 4 | — | 0480-tools-1.js |
| toolMoment | 33756 | 1 | — | 0480-tools-1.js |
| toolCopy | 33757 | 1 | — | 0480-tools-1.js |
| toolKeep | 33758 | 1 | — | 0480-tools-1.js |
| toolMemo | 33760 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33761 | 1 | — | 0480-tools-1.js |
| itApi | 33762 | 8 | — | 0480-tools-1.js |
| loadCAD | 33771 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33777 | 4 | — | 0480-tools-1.js |
| cadApi | 33781 | 12 | — | 0480-tools-1.js |
| openCAD | 33793 | 4 | — | 0480-tools-1.js |
| pickCad | 33799 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33824 | 8 | — | 0480-tools-1.js |
| cadArrived | 33832 | 26 | — | 0480-tools-1.js |
| loadAR | 33859 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33862 | 4 | — | 0480-tools-1.js |
| arApi | 33868 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33875 | 3 | — | 0480-tools-1.js |
| loadTech | 33881 | 4 | — | 0480-tools-1.js |
| jsonOf | 33885 | 1 | — | 0480-tools-1.js |
| techApi | 33886 | 23 | — | 0480-tools-1.js |
| openTech | 33909 | 3 | — | 0480-tools-1.js |
| openToolLine | 33913 | 1 | — | 0480-tools-1.js |
| itKindOf | 33918 | 15 | — | 0480-tools-1.js |
| itWork | 33933 | 4 | — | 0480-tools-1.js |
| itPreview | 33938 | 8 | — | 0480-tools-1.js |
| itCommit | 33947 | 11 | — | 0480-tools-1.js |
| updateItBand | 33961 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33977 | 3 | — | 0480-tools-1.js |
| useTool | 33980 | 11 | — | 0480-tools-1.js |
| toolRow | 33991 | 5 | — | 0480-tools-1.js |
| openTools | 33996 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34062 | 2 | — | 0480-tools-1.js |
| PV | 34065 | 23 | — | 0480-tools-1.js |
| PHYS | 34090 | 146 | — | 0480-tools-1.js |
| sigDigits | 34237 | 8 | — | 0480-tools-1.js |
| sigRound | 34247 | 13 | — | 0480-tools-1.js |
| unitShow | 34261 | 1 | — | 0480-tools-1.js |
| supNum | 34262 | 1 | — | 0480-tools-1.js |
| unitDim | 34265 | 8 | — | 0480-tools-1.js |
| closedExpr | 34276 | 1 | — | 0480-tools-1.js |
| physValue | 34277 | 16 | — | 0480-tools-1.js |
| physParse | 34294 | 6 | — | 0480-tools-1.js |
| physAsk | 34313 | 1 | — | 0480-tools-1.js |
| physGate | 34315 | 21 | — | 0480-tools-1.js |
| physSolve | 34336 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34388 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34585 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34586 | 1 | — | 0480-tools-1.js |
| prRng | 34589 | 5 | — | 0480-tools-1.js |
| prGcd | 34594 | 1 | — | 0480-tools-1.js |
| prQ | 34595 | 1 | — | 0480-tools-1.js |
| prQtext | 34596 | 1 | — | 0480-tools-1.js |
| prPoly | 34599 | 9 | — | 0480-tools-1.js |
| prMake | 34609 | 75 | — | 0480-tools-1.js |
| prSteps | 34685 | 1 | — | 0480-tools-1.js |
| prAsk | 34686 | 6 | — | 0480-tools-1.js |
| prAnswer | 34693 | 8 | — | 0480-tools-1.js |
| prParts | 34702 | 7 | — | 0480-tools-1.js |
| prJudge | 34710 | 23 | — | 0480-tools-1.js |
| prHint | 34734 | 11 | — | 0480-tools-1.js |
| prRedo | 34745 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34746 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34747 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34751 | 2 | — | 0480-tools-1.js |
| prIsIT | 34753 | 1 | — | 0480-tools-1.js |
| prSub | 34754 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34755 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34756 | 76 | — | 0480-tools-1.js |
| prAskIT | 34832 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34858 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34870 | 18 | — | 0480-tools-1.js |
| prHintIT | 34889 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34917 | 32 | — | 0480-tools-1.js |
| itGoName | 35065 | 6 | — | 0490-tools-2.js |
| itGo | 35071 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35076 | 23 | — | 0490-tools-2.js |
| openITIndex | 35099 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35113 | 13 | — | 0490-tools-2.js |
| prPrint | 35126 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35136 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35246 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35330 | 1 | — | 0490-tools-2.js |
| cardOf | 35339 | 1 | — | 0490-tools-2.js |
| levelName | 35340 | 1 | — | 0490-tools-2.js |
| openLearn | 35341 | 30 | — | 0490-tools-2.js |
| cardGraph | 35372 | 37 | — | 0490-tools-2.js |
| cardExample | 35413 | 18 | — | 0490-tools-2.js |
| cardSection | 35431 | 1 | — | 0490-tools-2.js |
| symLearned | 35448 | 1 | — | 0490-tools-2.js |
| symDictInto | 35449 | 25 | — | 0490-tools-2.js |
| symExample | 35478 | 7 | — | 0490-tools-2.js |
| symSlider | 35486 | 28 | — | 0490-tools-2.js |
| openSymCard | 35515 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35542 | 33 | — | 0490-tools-2.js |
| openCard | 35576 | 34 | — | 0490-tools-2.js |
| autoArgs | 35611 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35612 | 27 | — | 0490-tools-2.js |
| keyWhere | 35643 | 8 | — | 0490-tools-2.js |
| howShown | 35651 | 1 | — | 0490-tools-2.js |
| howGo | 35652 | 1 | — | 0490-tools-2.js |
| howRow | 35653 | 9 | — | 0490-tools-2.js |
| cardForLine | 35663 | 24 | — | 0490-tools-2.js |
| cardKeys | 35688 | 1 | — | 0490-tools-2.js |
| cardHow | 35693 | 7 | — | 0490-tools-2.js |
| lsE | 35701 | 1 | — | 0490-tools-2.js |
| lsS | 35702 | 1 | — | 0490-tools-2.js |
| ownText | 35704 | 1 | — | 0490-tools-2.js |
| lessonFill | 35715 | 10 | — | 0490-tools-2.js |
| prHow | 35727 | 1 | — | 0490-tools-2.js |
| unitSheet | 35730 | 10 | — | 0490-tools-2.js |
| newestLine | 35743 | 1 | — | 0490-tools-2.js |
| openToolId | 35744 | 1 | — | 0490-tools-2.js |
| open3dTry | 35745 | 7 | — | 0490-tools-2.js |
| needLine | 35752 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35753 | 36 | — | 0490-tools-2.js |
| openAppCard | 35789 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35808 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35813 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35821 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35833 | 8 | — | 0500-lists.js |
| openLists | 35841 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35865 | 2 | — | 0510-result-actions.js |
| copyActs | 35867 | 1 | — | 0510-result-actions.js |
| valueSheet | 35868 | 6 | — | 0510-result-actions.js |
| resultSheet | 35882 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35895 | 7 | — | 0510-result-actions.js |
| keepResult | 35910 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36088 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36296 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36339 | 1 | — | 0520-settings.js |
| updateChips | 36340 | 12 | — | 0520-settings.js |
| fitBar | 36360 | 6 | — | 0520-settings.js |
| fitEntry | 36385 | 27 | — | 0520-settings.js |
| fieldInSight | 36414 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36424 | 10 | — | 0520-settings.js |
| precisionOther | 36435 | 6 | — | 0520-settings.js |
| cycle | 36441 | 7 | — | 0520-settings.js |
| quickNow | 36452 | 1 | — | 0520-settings.js |
| quickSheet | 36453 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36475 | 6 | — | 0520-settings.js |
| saveSettings | 36486 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36504 | 5 | — | 0530-about.js |
| shareApp | 36510 | 6 | — | 0530-about.js |
| sendFeedback | 36518 | 9 | — | 0530-about.js |
| openAbout | 36527 | 51 | — | 0530-about.js |
| loadLicenses | 36579 | 10 | — | 0530-about.js |
| openLicenses | 36589 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36618 | 1 | — | 0540-pro.js |
| proPrompt | 36624 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36661 | 5 | — | 0540-pro.js |
| openTerms | 36669 | 1 | — | 0540-pro.js |
| cautionLine | 36675 | 4 | — | 0540-pro.js |
| joinSentences | 36680 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36685 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36697 | 1 | — | 0540-pro.js |
| PRO_LINE | 36699 | 24 | — | 0540-pro.js |
| PRO_INFO | 36724 | 32 | — | 0540-pro.js |
| proFeatures | 36760 | 7 | — | 0540-pro.js |
| proIco | 36790 | 6 | — | 0540-pro.js |
| freeFeatures | 36797 | 6 | — | 0540-pro.js |
| openPro | 36803 | 7 | — | 0540-pro.js |
| proStrip | 36814 | 18 | — | 0540-pro.js |
| fillPro | 36832 | 78 | — | 0540-pro.js |
| buyPro | 36910 | 4 | — | 0540-pro.js |
| restorePro | 36914 | 5 | — | 0540-pro.js |
| proChanged | 36920 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36936 | 30 | — | 0550-export.js |
| plainNumber | 36971 | 4 | — | 0550-export.js |
| clearHistImport | 36983 | 4 | histImport | 0550-export.js |
| importHistory | 36987 | 6 | histImport | 0550-export.js |
| csvContext | 37008 | 6 | — | 0550-export.js |
| readContext | 37014 | 13 | — | 0550-export.js |
| mapSnapshot | 37027 | 1 | — | 0550-export.js |
| fitFormOk | 37032 | 1 | — | 0550-export.js |
| histArith | 37033 | 1 | — | 0550-export.js |
| histValueOk | 37034 | 1 | — | 0550-export.js |
| saysExact | 37037 | 1 | — | 0550-export.js |
| keptValueOk | 37038 | 1 | — | 0550-export.js |
| histDec | 37046 | 1 | — | 0550-export.js |
| histKindCell | 37054 | 1 | — | 0550-export.js |
| histValueCell | 37062 | 1 | — | 0550-export.js |
| histSolFits | 37065 | 9 | — | 0550-export.js |
| histValueFits | 37077 | 21 | — | 0550-export.js |
| histToolFromFile | 37102 | 15 | — | 0550-export.js |
| exprForm | 37121 | 1 | — | 0550-export.js |
| histKeyExpr | 37122 | 1 | — | 0550-export.js |
| histFromComma | 37124 | 7 | — | 0550-export.js |
| histFromFile | 37135 | 6 | — | 0550-export.js |
| histExprFromFile | 37144 | 4 | — | 0550-export.js |
| histMinute | 37150 | 1 | — | 0550-export.js |
| histFileSame | 37163 | 23 | — | 0550-export.js |
| histAnswerKey | 37189 | 6 | — | 0550-export.js |
| histSameLine | 37198 | 2 | — | 0550-export.js |
| renumberRead | 37204 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37219 | 6 | — | 0550-export.js |
| parseHistoryFile | 37226 | 94 | — | 0550-export.js |
| histCsvKey | 37345 | 1 | — | 0550-export.js |
| readHistoryFile | 37354 | 85 | histPinned | 0550-export.js |
| historyFileText | 37443 | 1 | — | 0550-export.js |
| exportHistory | 37446 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37477 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37482 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37490 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37500 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37506 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37515 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37533 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37563 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37586 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37593 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37630 | 7 | — | 0570-back-pause.js |
| resetKeys | 37641 | 5 | — | 0570-back-pause.js |
| resetSheet | 37646 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37671 | 12 | — | 0570-back-pause.js |
| undoReady | 37685 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37689 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37691 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37694 | 7 | — | 0570-back-pause.js |
| resetAll | 37701 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37731 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37740 | 23 | — | 0570-back-pause.js |
| defsOf | 37763 | 1 | — | 0570-back-pause.js |
| namesGone | 37765 | 10 | — | 0570-back-pause.js |
| putBackLater | 37778 | 7 | — | 0570-back-pause.js |
| lostSheet | 37787 | 10 | — | 0570-back-pause.js |
| resetUndo | 37797 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37858 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37867 | 4 | — | 0570-back-pause.js |
| plainObj | 37871 | 1 | — | 0570-back-pause.js |
| keptInner | 37873 | 1 | — | 0570-back-pause.js |
| nameOk | 37875 | 1 | — | 0570-back-pause.js |
| textOk | 37876 | 1 | — | 0570-back-pause.js |
| defVarOk | 37877 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37878 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37881 | 2 | — | 0570-back-pause.js |
| backupValue | 37884 | 57 | — | 0570-back-pause.js |
| backupCheck | 37944 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37993 | 4 | — | 0570-back-pause.js |
| utf8Size | 38018 | 10 | — | 0570-back-pause.js |
| megabytes | 38028 | 1 | — | 0570-back-pause.js |
| groupedInt | 38029 | 1 | — | 0570-back-pause.js |
| backupOver | 38031 | 35 | — | 0570-back-pause.js |
| backupData | 38067 | 24 | — | 0570-back-pause.js |
| backupExport | 38091 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38128 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38142 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38160 | 13 | — | 0570-back-pause.js |
| backupArrived | 38174 | 7 | — | 0570-back-pause.js |
| backupSheet | 38182 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38212 | 1 | — | 0570-back-pause.js |
| defineEach | 38214 | 13 | — | 0570-back-pause.js |
| backupApply | 38227 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38278 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38279 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38312 | 3 | — | 0580-boot.js |
| activeSkin | 38315 | 1 | — | 0580-boot.js |
| skinFace | 38317 | 6 | — | 0580-boot.js |
| openSettingAt | 38324 | 8 | — | 0580-boot.js |
| openThemes | 38333 | 5 | — | 0580-boot.js |
| closeSkinTip | 38343 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38344 | 21 | skinTip | 0580-boot.js |
| tellBars | 38368 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38378 | 7 | — | 0580-boot.js |
| addKeyHint | 38386 | 4 | — | 0580-boot.js |
| syncKeyHints | 38390 | 6 | — | 0580-boot.js |
| fitKeyHints | 38398 | 13 | — | 0580-boot.js |
| applyTheme | 38412 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38443 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38468 | 19 | — | 0580-boot.js |
| chooseLanguage | 38490 | 5 | — | 0580-boot.js |
| langAutoLabel | 38496 | 5 | — | 0580-boot.js |
| langAutoNote | 38501 | 1 | — | 0580-boot.js |
| setLanguage | 38502 | 25 | — | 0580-boot.js |
| boot | 38551 | 29 | — | 0580-boot.js |
| startupMark | 38585 | 8 | — | 0580-boot.js |
| startEngine | 38593 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
