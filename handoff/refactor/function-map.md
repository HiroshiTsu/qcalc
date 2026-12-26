# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,815、ページの関数の一番上の関数 1,773、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24458 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32533 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31544 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25874 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5641 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24202 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33425 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27322 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29350 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14541 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36253 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17904 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26532 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23287 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9561 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20593 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34553 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22280 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21365 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18127 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23079 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11982 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31142 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27694 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18691 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34255 | 146 | tools | 0480-tools-1.js |
| revShells | 17383 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17647 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4975 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15245 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12151 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29587 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11303 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27875 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8677 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27988 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31416 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13293 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38442 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5570 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5570 | 3 | 2 | commit, commitWork |
| skinTip | 38507 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5570 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12640 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13293 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37145 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 45 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3551 | 11 | 1 | startEngine |
| ansNos | 1683 | 10 | 1 | setAnsNos |
| PRO | 1228 | 6 | 1 | proChanged |
| keysFolded | 2387 | 6 | 1 | foldKeys |
| rpnKeys | 2298 | 5 | 1 | buildKeypad |
| dualKeys | 2343 | 5 | 1 | applyDualKeys |
| histTouching | 1866 | 4 | 1 | histTouchEnd |
| digitsSeen | 28775 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36659 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5570 | 2 | 1 | commitWork |
| flashTimer | 5935 | 2 | 1 | flashRecorded |
| iRad | 15651 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 582 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 814 | 1 | — | 0040-settings.js |
| clampText | 815 | 1 | — | 0040-settings.js |
| textFactor | 816 | 1 | — | 0040-settings.js |
| textScale | 817 | 1 | — | 0040-settings.js |
| histScale | 818 | 1 | — | 0040-settings.js |
| wrapMode | 826 | 1 | — | 0040-settings.js |
| wrapChars | 827 | 1 | — | 0040-settings.js |
| applyWrap | 828 | 5 | — | 0040-settings.js |
| applyTextSize | 837 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 853 | 5 | refitT | 0040-settings.js |
| setTextFactor | 860 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 931 | 4 | — | 0050-number-format.js |
| localeFormat | 938 | 11 | — | 0050-number-format.js |
| groupLike | 956 | 14 | — | 0050-number-format.js |
| applyNumFmt | 971 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1003 | 14 | — | 0050-number-format.js |
| isDigit | 1017 | 1 | — | 0050-number-format.js |
| ungroupDots | 1023 | 5 | — | 0050-number-format.js |
| unApart | 1031 | 1 | — | 0050-number-format.js |
| toInternal | 1032 | 12 | — | 0050-number-format.js |
| basedPoint | 1045 | 1 | — | 0050-number-format.js |
| toDisplay | 1050 | 1 | — | 0050-number-format.js |
| answerDisplay | 1052 | 1 | — | 0050-number-format.js |
| withSigns | 1053 | 7 | — | 0050-number-format.js |
| displayed | 1060 | 8 | — | 0050-number-format.js |
| mathSource | 1085 | 13 | — | 0050-number-format.js |
| commaMath | 1099 | 17 | — | 0050-number-format.js |
| decSign | 1117 | 1 | — | 0050-number-format.js |
| digitSpaces | 1129 | 27 | — | 0050-number-format.js |
| groupedRun | 1159 | 11 | — | 0050-number-format.js |
| barsProblem | 1173 | 5 | — | 0050-number-format.js |
| formatProblem | 1179 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1229 | 8 | — | 0060-pro.js |
| proOffered | 1237 | 1 | — | 0060-pro.js |
| hasPro | 1238 | 1 | — | 0060-pro.js |
| proGate | 1309 | 6 | — | 0060-pro.js |
| maxPrecision | 1315 | 1 | — | 0060-pro.js |
| try3dLeft | 1325 | 4 | — | 0060-pro.js |
| can3d | 1329 | 1 | — | 0060-pro.js |
| may3d | 1331 | 1 | — | 0060-pro.js |
| open3dOk | 1333 | 6 | — | 0060-pro.js |
| startTry3d | 1339 | 6 | — | 0060-pro.js |
| endTry3d | 1346 | 7 | — | 0060-pro.js |
| showTry3d | 1353 | 1 | — | 0060-pro.js |
| trycadLeft | 1358 | 1 | — | 0060-pro.js |
| trycadMark | 1362 | 1 | — | 0060-pro.js |
| trycadWasOn | 1363 | 1 | — | 0060-pro.js |
| cadOk | 1364 | 12 | — | 0060-pro.js |
| endTrycad | 1376 | 6 | — | 0060-pro.js |
| left3d | 1384 | 6 | — | 0060-pro.js |
| reviewApi | 1414 | 4 | — | 0060-pro.js |
| reviewRec | 1418 | 1 | — | 0060-pro.js |
| installTime | 1426 | 6 | — | 0060-pro.js |
| reviewWhy | 1433 | 22 | — | 0060-pro.js |
| reviewMoment | 1456 | 6 | — | 0060-pro.js |
| askReview | 1462 | 6 | — | 0060-pro.js |
| reviewNote | 1468 | 1 | — | 0060-pro.js |
| noteUse | 1474 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1479 | 9 | — | 0060-pro.js |
| reviewDone | 1489 | 7 | — | 0060-pro.js |
| decimalsOnly | 1503 | 1 | — | 0060-pro.js |
| optsFor | 1504 | 4 | — | 0060-pro.js |
| addNotes | 1511 | 4 | — | 0060-pro.js |
| exactBeside | 1518 | 4 | — | 0060-pro.js |
| plainerForms | 1522 | 18 | — | 0060-pro.js |
| engineOpts | 1540 | 7 | — | 0060-pro.js |
| timeLimit | 1570 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1588 | 14 | — | 0070-history.js |
| histLineCheck | 1630 | 16 | — | 0070-history.js |
| validAnsNo | 1646 | 1 | — | 0070-history.js |
| histNoOf | 1664 | 1 | — | 0070-history.js |
| numberLines | 1667 | 6 | histNo | 0070-history.js |
| ansSkip | 1682 | 1 | — | 0070-history.js |
| setAnsNos | 1691 | 4 | ansNos | 0070-history.js |
| ansOf | 1697 | 13 | — | 0070-history.js |
| ansFollowHistory | 1712 | 9 | — | 0070-history.js |
| ansOfNow | 1722 | 7 | — | 0070-history.js |
| keepAsAns | 1731 | 15 | — | 0070-history.js |
| ansAgain | 1746 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1769 | 6 | — | 0070-history.js |
| ansNowAt | 1776 | 6 | — | 0070-history.js |
| toAsk | 1797 | 1 | — | 0070-history.js |
| askUses | 1798 | 16 | — | 0070-history.js |
| saveHistoryNow | 1815 | 1 | — | 0070-history.js |
| trimHistory | 1818 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1877 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1883 | 1 | — | 0080-elements-1.js |
| histUser | 1884 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1885 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1911 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1926 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1937 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1959 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1965 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1984 | 1 | — | 0080-elements-1.js |
| pinchApply | 1987 | 9 | — | 0080-elements-1.js |
| freezeLong | 2000 | 9 | — | 0080-elements-1.js |
| thawLong | 2009 | 1 | — | 0080-elements-1.js |
| bindPinch | 2010 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2120 | 1 | — | 0080-elements-1.js |
| makeKey | 2159 | 46 | — | 0080-elements-1.js |
| bindPress | 2208 | 25 | — | 0080-elements-1.js |
| openVarPop | 2236 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2248 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2254 | 1 | — | 0080-elements-1.js |
| symPage | 2258 | 23 | — | 0080-elements-1.js |
| symFields | 2282 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2299 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2345 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2368 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2369 | 12 | — | 0080-elements-1.js |
| foldKeys | 2388 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2404 | 35 | — | 0080-elements-1.js |
| setPage | 2439 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2452 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2465 | 9 | — | 0080-elements-1.js |
| progOn | 2485 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2486 | 4 | — | 0080-elements-1.js |
| progType | 2491 | 7 | — | 0080-elements-1.js |
| progInt | 2499 | 5 | — | 0080-elements-1.js |
| progParts | 2504 | 11 | — | 0080-elements-1.js |
| progBand | 2516 | 10 | progEl | 0080-elements-1.js |
| progSave | 2526 | 1 | — | 0080-elements-1.js |
| rpnClean | 2542 | 10 | — | 0080-elements-1.js |
| rpnItem | 2553 | 8 | — | 0080-elements-1.js |
| rpnLine | 2562 | 1 | — | 0080-elements-1.js |
| rpnFill | 2564 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2571 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2578 | 1 | — | 0080-elements-1.js |
| rpnSave | 2580 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2581 | 1 | — | 0080-elements-1.js |
| rpnKey | 2585 | 7 | — | 0080-elements-1.js |
| rpnArg | 2595 | 14 | — | 0080-elements-1.js |
| rpnWork | 2612 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2622 | 1 | — | 0080-elements-1.js |
| rpnTake | 2623 | 16 | — | 0080-elements-1.js |
| rpnOp | 2639 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2664 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2675 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2686 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2692 | 7 | — | 0080-elements-1.js |
| rpnShown | 2703 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2716 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2745 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2748 | 6 | — | 0080-elements-1.js |
| progRefresh | 2755 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2760 | 37 | — | 0080-elements-1.js |
| offerUndo | 2806 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2811 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2829 | 6 | — | 0080-elements-1.js |
| nfOpts | 2839 | 1 | — | 0080-elements-1.js |
| tgt | 2843 | 1 | — | 0080-elements-1.js |
| boxed | 2843 | 1 | — | 0080-elements-1.js |
| targetChanged | 2846 | 1 | — | 0080-elements-1.js |
| boxSelected | 2848 | 1 | — | 0080-elements-1.js |
| insert | 2851 | 34 | — | 0080-elements-1.js |
| naturalKey | 2890 | 17 | — | 0080-elements-1.js |
| naturalMove | 2909 | 11 | — | 0080-elements-1.js |
| mlOn | 2928 | 1 | — | 0080-elements-1.js |
| mlSetup | 2939 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2970 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2972 | 1 | — | 0080-elements-1.js |
| mlFromField | 2976 | 22 | — | 0080-elements-1.js |
| mlPlain | 2998 | 5 | — | 0080-elements-1.js |
| mlChanged | 3005 | 9 | — | 0080-elements-1.js |
| mlText | 3014 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3015 | 2 | — | 0080-elements-1.js |
| mlWords | 3018 | 5 | — | 0080-elements-1.js |
| mlInsert | 3024 | 14 | — | 0080-elements-1.js |
| mlAction | 3039 | 8 | — | 0080-elements-1.js |
| action | 3047 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3137 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3256 | 14 | — | 0080-elements-1.js |
| autosize | 3270 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3292 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3299 | 15 | — | 0080-elements-1.js |
| revealX | 3314 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3337 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3372 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3373 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3409 | 1 | — | 0086-key-modes.js |
| kmParen | 3411 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3417 | 5 | — | 0086-key-modes.js |
| kmBuild | 3422 | 12 | — | 0086-key-modes.js |
| kmTitle | 3434 | 1 | — | 0086-key-modes.js |
| kmChoose | 3435 | 5 | — | 0086-key-modes.js |
| kmSet | 3440 | 4 | — | 0086-key-modes.js |
| kmSync | 3445 | 22 | — | 0086-key-modes.js |
| kmLeave | 3468 | 1 | — | 0086-key-modes.js |
| focusExpr | 3469 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3483 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3502 | 9 | — | 0090-elements-2.js |
| givenExpr | 3518 | 23 | — | 0090-elements-2.js |
| normalizeField | 3541 | 7 | — | 0090-elements-2.js |
| noteField | 3558 | 9 | — | 0090-elements-2.js |
| stepField | 3567 | 13 | — | 0090-elements-2.js |
| syncTyping | 3582 | 1 | — | 0090-elements-2.js |
| exprChanged | 3583 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3604 | 1 | — | 0090-elements-2.js |
| asRead | 3605 | 1 | — | 0090-elements-2.js |
| treeProblem | 3607 | 23 | — | 0090-elements-2.js |
| isOpen | 3631 | 1 | — | 0090-elements-2.js |
| updateMathView | 3635 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3668 | 9 | — | 0090-elements-2.js |
| mathMarks | 3680 | 9 | — | 0090-elements-2.js |
| naturalSource | 3693 | 8 | — | 0090-elements-2.js |
| revealAt | 3701 | 10 | — | 0090-elements-2.js |
| revealIn | 3712 | 5 | — | 0090-elements-2.js |
| inputNotes | 3762 | 70 | — | 0090-elements-2.js |
| withNotes | 3834 | 10 | — | 0090-elements-2.js |
| previewFor | 3846 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3871 | 9 | — | 0090-elements-2.js |
| previewRefs | 3883 | 9 | — | 0090-elements-2.js |
| runPreview | 3892 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3929 | 16 | — | 0090-elements-2.js |
| resultOf | 3947 | 1 | — | 0090-elements-2.js |
| shownText | 3948 | 6 | — | 0090-elements-2.js |
| displayResult | 3954 | 6 | — | 0090-elements-2.js |
| copyResultText | 3962 | 5 | — | 0090-elements-2.js |
| latexOf | 3970 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4004 | 20 | — | 0090-elements-2.js |
| ungroupText | 4026 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4032 | 4 | — | 0090-elements-2.js |
| resultText | 4036 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4047 | 40 | — | 0090-elements-2.js |
| supText | 4100 | 1 | — | 0090-elements-2.js |
| topApprox | 4102 | 13 | — | 0090-elements-2.js |
| resultLines | 4116 | 7 | — | 0090-elements-2.js |
| hasUnits | 4124 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4130 | 7 | — | 0090-elements-2.js |
| numberNodes | 4140 | 41 | — | 0090-elements-2.js |
| plainInto | 4182 | 14 | — | 0090-elements-2.js |
| groupText | 4202 | 14 | — | 0090-elements-2.js |
| mathWords | 4220 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4284 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4315 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4352 | 7 | — | 0090-elements-2.js |
| showResult | 4359 | 20 | — | 0090-elements-2.js |
| showReply | 4379 | 1 | — | 0090-elements-2.js |
| fitLines | 4382 | 33 | — | 0090-elements-2.js |
| isMathWord | 4418 | 1 | — | 0090-elements-2.js |
| mathResult | 4421 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4632 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4633 | 6 | — | 0090-elements-2.js |
| argName | 4719 | 8 | — | 0090-elements-2.js |
| argNames | 4727 | 1 | — | 0090-elements-2.js |
| kindText | 4728 | 7 | — | 0090-elements-2.js |
| localMessage | 4737 | 16 | — | 0090-elements-2.js |
| sayable | 4761 | 1 | — | 0090-elements-2.js |
| POLE | 4762 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4763 | 1 | — | 0090-elements-2.js |
| typedCall | 4765 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4769 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4780 | 1 | — | 0100-giac-1.js |
| casKind | 4784 | 4 | — | 0100-giac-1.js |
| lateReply | 4788 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4790 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4803 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4804 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4814 | 7 | — | 0100-giac-1.js |
| casHint | 4822 | 13 | — | 0100-giac-1.js |
| casLoad | 4838 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4842 | 9 | — | 0100-giac-1.js |
| casFailText | 4853 | 1 | — | 0100-giac-1.js |
| casPlain | 4860 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4861 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4866 | 6 | — | 0100-giac-1.js |
| casChecks | 4875 | 1 | — | 0100-giac-1.js |
| casSame | 4876 | 1 | — | 0100-giac-1.js |
| casClose | 4876 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4877 | 1 | — | 0100-giac-1.js |
| casCheck | 4877 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4884 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4914 | 21 | — | 0100-giac-1.js |
| casAngled | 4940 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4946 | 16 | — | 0100-giac-1.js |
| casSigned | 4965 | 9 | — | 0100-giac-1.js |
| casTry | 4975 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5123 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5146 | 64 | — | 0100-giac-1.js |
| whyNone | 5211 | 6 | — | 0100-giac-1.js |
| topArgs | 5218 | 10 | — | 0100-giac-1.js |
| orderNote | 5230 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5233 | 1 | — | 0100-giac-1.js |
| engineForm | 5234 | 1 | — | 0100-giac-1.js |
| exactAgain | 5245 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5256 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5294 | 15 | — | 0100-giac-1.js |
| quantityName | 5309 | 1 | — | 0100-giac-1.js |
| dimText | 5311 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5323 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5333 | 11 | — | 0100-giac-1.js |
| targetOf | 5344 | 13 | — | 0100-giac-1.js |
| dimSum | 5358 | 1 | — | 0100-giac-1.js |
| powersOf | 5359 | 1 | — | 0100-giac-1.js |
| sourceOf | 5361 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5380 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5381 | 1 | — | 0100-giac-1.js |
| otherKind | 5382 | 1 | — | 0100-giac-1.js |
| nearKind | 5385 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5423 | 25 | — | 0100-giac-1.js |
| showPreview | 5456 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5468 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5469 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5470 | 36 | — | 0100-giac-1.js |
| inchHint | 5509 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5523 | 1 | — | 0100-giac-1.js |
| symbolNote | 5526 | 21 | — | 0100-giac-1.js |
| inNote | 5548 | 4 | — | 0100-giac-1.js |
| inchNote | 5552 | 10 | — | 0100-giac-1.js |
| cutMessage | 5563 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5585 | 1 | — | 0100-giac-1.js |
| fieldStep | 5586 | 1 | — | 0100-giac-1.js |
| later | 5587 | 1 | — | 0100-giac-1.js |
| waits | 5588 | 1 | — | 0100-giac-1.js |
| commit | 5609 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5628 | 7 | — | 0100-giac-1.js |
| exactCame | 5638 | 3 | — | 0100-giac-1.js |
| commitWork | 5641 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5927 | 1 | — | 0100-giac-1.js |
| keptStale | 5928 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5932 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5936 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5946 | 12 | — | 0100-giac-1.js |
| keepLine | 5958 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5999 | 20 | — | 0100-giac-1.js |
| releaseKept | 6021 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6053 | 1 | — | 0100-giac-1.js |
| keptCut | 6060 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6111 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6136 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6164 | 16 | — | 0100-giac-1.js |
| definitionMade | 6180 | 27 | — | 0100-giac-1.js |
| setInput | 6207 | 12 | — | 0100-giac-1.js |
| hasAns | 6225 | 1 | — | 0110-giac-2.js |
| ansResolved | 6226 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6247 | 7 | — | 0110-giac-2.js |
| announce | 6279 | 7 | — | 0110-giac-2.js |
| formBoxes | 6312 | 1 | — | 0110-giac-2.js |
| cfRow | 6314 | 1 | — | 0110-giac-2.js |
| cfCol | 6315 | 1 | — | 0110-giac-2.js |
| cfOp | 6316 | 1 | — | 0110-giac-2.js |
| cfBig | 6317 | 1 | — | 0110-giac-2.js |
| cfT | 6318 | 1 | — | 0110-giac-2.js |
| cfLbl | 6319 | 1 | — | 0110-giac-2.js |
| textWidth | 6419 | 1 | — | 0110-giac-2.js |
| cfTeX | 6421 | 1 | — | 0110-giac-2.js |
| renderTeX | 6422 | 4 | — | 0110-giac-2.js |
| scanBox | 6430 | 11 | — | 0110-giac-2.js |
| boxText | 6442 | 5 | — | 0110-giac-2.js |
| asUnknown | 6450 | 5 | — | 0110-giac-2.js |
| formUnknown | 6458 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6460 | 9 | — | 0110-giac-2.js |
| formVar | 6470 | 5 | — | 0110-giac-2.js |
| formValue | 6475 | 10 | — | 0110-giac-2.js |
| eqNames | 6486 | 4 | — | 0110-giac-2.js |
| countEq | 6490 | 1 | — | 0110-giac-2.js |
| formProblems | 6492 | 36 | — | 0110-giac-2.js |
| formMissing | 6529 | 9 | — | 0110-giac-2.js |
| openForm | 6539 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6662 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6724 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6748 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6798 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6802 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6837 | 7 | — | 0110-giac-2.js |
| showCellPos | 6844 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6849 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6878 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6888 | 1 | — | 0110-giac-2.js |
| buildEquations | 6889 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6923 | 2 | — | 0110-giac-2.js |
| removeEquation | 6925 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6936 | 6 | — | 0110-giac-2.js |
| eqSide | 6943 | 5 | — | 0110-giac-2.js |
| solveExpr | 6948 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6962 | 4 | — | 0110-giac-2.js |
| closeForm | 6966 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6978 | 4 | — | 0110-giac-2.js |
| focusBox | 6985 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6994 | 11 | — | 0110-giac-2.js |
| formEnter | 7008 | 17 | — | 0110-giac-2.js |
| formChanged | 7025 | 68 | — | 0110-giac-2.js |
| revealResult | 7097 | 14 | — | 0110-giac-2.js |
| formInsert | 7112 | 17 | — | 0110-giac-2.js |
| formCalculate | 7129 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7162 | 8 | — | 0110-giac-2.js |
| formRestore | 7170 | 8 | — | 0110-giac-2.js |
| formRemember | 7179 | 19 | — | 0110-giac-2.js |
| keepDraft | 7201 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7206 | 5 | — | 0110-giac-2.js |
| formStep | 7212 | 14 | — | 0110-giac-2.js |
| formClear | 7226 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7237 | 23 | — | 0110-giac-2.js |
| matrixCells | 7261 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7271 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7284 | 8 | — | 0110-giac-2.js |
| tableIn | 7301 | 18 | — | 0110-giac-2.js |
| splitRow | 7319 | 1 | — | 0110-giac-2.js |
| pasteValue | 7326 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7334 | 10 | — | 0110-giac-2.js |
| pastedValues | 7345 | 7 | — | 0110-giac-2.js |
| pastedCells | 7353 | 8 | — | 0110-giac-2.js |
| pasteText | 7363 | 6 | — | 0110-giac-2.js |
| clipApi | 7372 | 1 | — | 0110-giac-2.js |
| clipShow | 7375 | 4 | — | 0110-giac-2.js |
| clipLook | 7379 | 8 | — | 0110-giac-2.js |
| clipPaste | 7387 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7400 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7469 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7478 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7507 | 27 | — | 0110-giac-2.js |
| parseBlock | 7535 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7549 | 21 | — | 0110-giac-2.js |
| formPaste | 7570 | 28 | — | 0110-giac-2.js |
| splitTop | 7600 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7611 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7654 | 9 | — | 0110-giac-2.js |
| hasX | 7669 | 1 | — | 0110-giac-2.js |
| r6 | 7670 | 1 | — | 0110-giac-2.js |
| eqVars | 7671 | 4 | — | 0110-giac-2.js |
| formGraphable | 7675 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7695 | 12 | — | 0110-giac-2.js |
| around | 7707 | 1 | — | 0110-giac-2.js |
| pairText | 7708 | 1 | — | 0110-giac-2.js |
| formGraph | 7709 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7793 | 11 | — | 0120-giac-3.js |
| plotSystem | 7805 | 15 | — | 0120-giac-3.js |
| matrixRows | 7831 | 15 | — | 0120-giac-3.js |
| graphRoute | 7846 | 39 | — | 0120-giac-3.js |
| graphOf | 7885 | 23 | — | 0120-giac-3.js |
| graphLabel | 7909 | 2 | — | 0120-giac-3.js |
| plottable | 7916 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7925 | 1 | — | 0120-giac-3.js |
| beforeClose | 7927 | 4 | — | 0120-giac-3.js |
| selectBox | 7933 | 17 | — | 0120-giac-3.js |
| firstPart | 7952 | 1 | — | 0120-giac-3.js |
| referenceParts | 7966 | 1 | — | 0120-giac-3.js |
| referenceText | 7967 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7968 | 1 | — | 0120-giac-3.js |
| lineRefs | 7970 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7971 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7998 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8020 | 1 | — | 0120-giac-3.js |
| refsPut | 8022 | 22 | — | 0120-giac-3.js |
| putAns | 8048 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8059 | 1 | — | 0120-giac-3.js |
| isOwnName | 8070 | 1 | — | 0120-giac-3.js |
| ansApart | 8071 | 1 | — | 0120-giac-3.js |
| ansFixed | 8072 | 12 | — | 0120-giac-3.js |
| ansNot | 8084 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8098 | 1 | — | 0120-giac-3.js |
| hasConstant | 8131 | 4 | — | 0120-giac-3.js |
| rowValue | 8136 | 9 | — | 0120-giac-3.js |
| insertText | 8149 | 1 | — | 0120-giac-3.js |
| wrapValue | 8150 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8153 | 7 | — | 0120-giac-3.js |
| roundHowText | 8161 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8167 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8173 | 1 | — | 0120-giac-3.js |
| sureZeros | 8178 | 5 | — | 0120-giac-3.js |
| farFrom | 8184 | 8 | — | 0120-giac-3.js |
| halfUlp | 8193 | 1 | — | 0120-giac-3.js |
| keptValue | 8201 | 10 | — | 0120-giac-3.js |
| applyUnc | 8213 | 1 | — | 0120-giac-3.js |
| settlePM | 8218 | 1 | — | 0120-giac-3.js |
| settleUnc | 8223 | 23 | — | 0120-giac-3.js |
| pmRight | 8263 | 1 | — | 0120-giac-3.js |
| lossKind | 8264 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8279 | 1 | — | 0120-giac-3.js |
| lossFound | 8283 | 18 | — | 0120-giac-3.js |
| settleLoss | 8303 | 35 | — | 0120-giac-3.js |
| lossPreview | 8340 | 6 | — | 0120-giac-3.js |
| decParts | 8348 | 1 | — | 0120-giac-3.js |
| sigDigits | 8350 | 1 | — | 0120-giac-3.js |
| roundSig | 8352 | 1 | — | 0120-giac-3.js |
| decAgree | 8354 | 1 | — | 0120-giac-3.js |
| curPrecision | 8356 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8360 | 1 | — | 0120-giac-3.js |
| ansBack | 8376 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8394 | 1 | — | 0120-giac-3.js |
| bigGet | 8400 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8403 | 1 | — | 0120-giac-3.js |
| bigTried | 8404 | 1 | — | 0120-giac-3.js |
| hpGet | 8405 | 1 | — | 0120-giac-3.js |
| selUnc | 8409 | 5 | — | 0120-giac-3.js |
| lineUsable | 8415 | 1 | — | 0120-giac-3.js |
| refApprox | 8417 | 7 | — | 0120-giac-3.js |
| refineRefs | 8428 | 36 | — | 0120-giac-3.js |
| askExact | 8472 | 6 | — | 0120-giac-3.js |
| askValue | 8478 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8487 | 12 | — | 0120-giac-3.js |
| knowSure | 8501 | 26 | — | 0120-giac-3.js |
| sureRefs | 8528 | 6 | — | 0120-giac-3.js |
| lineAgain | 8539 | 1 | — | 0120-giac-3.js |
| ungrouped | 8540 | 1 | — | 0120-giac-3.js |
| bigExact | 8541 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8582 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8594 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8600 | 4 | — | 0120-giac-3.js |
| insertResult | 8605 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8644 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8653 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8655 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8661 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8662 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8670 | 1 | — | 0120-giac-3.js |
| renderHistory | 8678 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8717 | 4 | — | 0120-giac-3.js |
| drawOlder | 8721 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8736 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8740 | 12 | — | 0120-giac-3.js |
| historyItem | 8753 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8816 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8842 | 16 | — | 0120-giac-3.js |
| oneItems | 8865 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8866 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8867 | 11 | — | 0120-giac-3.js |
| oneLines | 8878 | 14 | — | 0120-giac-3.js |
| edgeFade | 8894 | 6 | — | 0120-giac-3.js |
| fadeSel | 8904 | 1 | — | 0120-giac-3.js |
| fadesIn | 8905 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8918 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8930 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8961 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9013 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9014 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9022 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9057 | 1 | — | 0120-giac-3.js |
| historyMenu | 9058 | 93 | — | 0120-giac-3.js |
| functionOfX | 9154 | 8 | — | 0120-giac-3.js |
| outerParens | 9163 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9182 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9241 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9251 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9261 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9274 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9279 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9291 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9293 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9306 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9309 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9329 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9335 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9336 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9343 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9373 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9374 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9378 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9396 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9514 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9561 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9752 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9814 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9849 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9870 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10984 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10998 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11001 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11007 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11008 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11025 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11029 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11030 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11042 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11052 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11114 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11154 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11287 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11329 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11336 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11337 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11349 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11350 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11351 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11352 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11358 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11384 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11395 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11409 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11477 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11519 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11528 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11537 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11546 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11556 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11572 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11580 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11586 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11602 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11607 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11619 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11620 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11622 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11625 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11631 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11644 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11645 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11647 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11654 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11672 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11683 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11688 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11702 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11718 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11725 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11733 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11734 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11783 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11785 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11832 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11850 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11858 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11879 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11880 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11893 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11909 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11943 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11957 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11964 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11965 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11977 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11982 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12143 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12153 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12171 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12180 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12201 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12207 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12228 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12234 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12244 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12259 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12291 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12296 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12335 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12365 | 4 | — | 0150-a-line-of-the.js |
| layers | 12369 | 17 | — | 0150-a-line-of-the.js |
| panel | 12388 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12433 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12508 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12516 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12533 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12584 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12614 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12641 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12646 | 14 | — | 0160-examples.js |
| runStarter | 12660 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12670 | 1 | — | 0160-examples.js |
| useExample | 12812 | 4 | — | 0160-examples.js |
| openExamples | 12816 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12852 | 8 | — | 0170-catalogs.js |
| readCatalog | 12860 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12914 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12922 | 7 | — | 0170-catalogs.js |
| catName | 12970 | 1 | — | 0170-catalogs.js |
| openCatalog | 13132 | 68 | — | 0170-catalogs.js |
| localName | 13205 | 8 | — | 0170-catalogs.js |
| catalogRow | 13213 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13253 | 6 | — | 0170-catalogs.js |
| argSep | 13261 | 1 | — | 0170-catalogs.js |
| syntaxText | 13262 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13273 | 4 | — | 0170-catalogs.js |
| useItem | 13277 | 5 | — | 0170-catalogs.js |
| unitText | 13320 | 5 | — | 0170-catalogs.js |
| loadSugData | 13325 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13332 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13360 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13376 | 15 | — | 0170-catalogs.js |
| unitsIn | 13393 | 14 | — | 0170-catalogs.js |
| unitNote | 13407 | 1 | — | 0170-catalogs.js |
| conversionChips | 13435 | 13 | — | 0170-catalogs.js |
| nameChips | 13450 | 40 | — | 0170-catalogs.js |
| unitCategory | 13491 | 4 | — | 0170-catalogs.js |
| showSuggest | 13495 | 11 | — | 0170-catalogs.js |
| applySuggest | 13507 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13534 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13576 | 62 | — | 0170-catalogs.js |
| argContext | 13644 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13662 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13699 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13731 | 1 | — | 0180-plot.js |
| topParts | 13733 | 12 | — | 0180-plot.js |
| topEquals | 13746 | 9 | — | 0180-plot.js |
| polarText | 13756 | 1 | — | 0180-plot.js |
| lineItems | 13758 | 28 | — | 0180-plot.js |
| equal2dKey | 13790 | 1 | — | 0180-plot.js |
| equal2dFor | 13791 | 9 | — | 0180-plot.js |
| plotItems | 13800 | 7 | — | 0180-plot.js |
| itemDefines | 13810 | 1 | — | 0180-plot.js |
| boxKind | 13825 | 1 | — | 0180-plot.js |
| tRange | 13827 | 1 | — | 0180-plot.js |
| sampleCurve | 13829 | 28 | — | 0180-plot.js |
| marchCells | 13859 | 48 | — | 0180-plot.js |
| gridAxis | 13907 | 1 | — | 0180-plot.js |
| computeImplicit | 13909 | 50 | — | 0180-plot.js |
| implicitWindow | 13960 | 8 | — | 0180-plot.js |
| shownExpr | 13971 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13983 | 1 | — | 0190-sliders.js |
| fkLetters | 13986 | 4 | — | 0190-sliders.js |
| sliderLetters | 13990 | 10 | — | 0190-sliders.js |
| withSliders | 14001 | 4 | — | 0190-sliders.js |
| sliderOf | 14008 | 9 | — | 0190-sliders.js |
| sliderSet | 14017 | 5 | — | 0190-sliders.js |
| sliderValues | 14022 | 5 | — | 0190-sliders.js |
| sliderShown | 14027 | 1 | — | 0190-sliders.js |
| sliderBox | 14030 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14158 | 22 | — | 0190-sliders.js |
| sliderGif | 14182 | 39 | — | 0190-sliders.js |
| frameWithBand | 14222 | 12 | — | 0190-sliders.js |
| closedCurve | 14236 | 6 | — | 0190-sliders.js |
| selfCrossings | 14248 | 35 | — | 0190-sliders.js |
| crossesItself | 14283 | 40 | — | 0190-sliders.js |
| polarCover | 14332 | 42 | — | 0190-sliders.js |
| overlapShare | 14374 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14414 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14445 | 1 | — | 0190-sliders.js |
| curveValue | 14446 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14467 | 23 | — | 0190-sliders.js |
| computeCurves | 14490 | 12 | — | 0190-sliders.js |
| curvesBox | 14503 | 8 | — | 0190-sliders.js |
| drawCurves | 14511 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14531 | 10 | — | 0190-sliders.js |
| openPlot | 14541 | 213 | — | 0190-sliders.js |
| openPlotWith | 14762 | 30 | — | 0190-sliders.js |
| askEngine | 14797 | 4 | — | 0190-sliders.js |
| askNumber | 14806 | 4 | — | 0190-sliders.js |
| askText | 14812 | 1 | — | 0190-sliders.js |
| withoutC | 14816 | 8 | — | 0190-sliders.js |
| applyPending | 14825 | 45 | — | 0190-sliders.js |
| compute | 14870 | 98 | — | 0190-sliders.js |
| autoView | 14968 | 50 | — | 0190-sliders.js |
| ctlRoom | 15019 | 4 | — | 0190-sliders.js |
| withoutRoom | 15024 | 5 | — | 0190-sliders.js |
| gifRoom | 15030 | 5 | — | 0190-sliders.js |
| niceStep | 15035 | 6 | — | 0190-sliders.js |
| fmt | 15042 | 7 | — | 0190-sliders.js |
| gridValues | 15051 | 8 | — | 0190-sliders.js |
| viewOk | 15060 | 4 | — | 0190-sliders.js |
| draw | 15064 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15175 | 27 | — | 0190-sliders.js |
| shortValue | 15204 | 10 | — | 0190-sliders.js |
| zoom | 15214 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15245 | 134 | — | 0190-sliders.js |
| showPoint | 15379 | 22 | — | 0190-sliders.js |
| setItems | 15402 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15434 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15482 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15483 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15488 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15504 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15508 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15509 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15524 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15553 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15563 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15588 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15657 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15661 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15672 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15683 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15693 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15719 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15737 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15761 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15773 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15782 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15785 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15787 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15795 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15815 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15838 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15846 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15848 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15862 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15888 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15890 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15896 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15911 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15921 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15941 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15964 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15970 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15977 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15999 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16030 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16036 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16046 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16078 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16098 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16100 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16110 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16128 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16136 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16143 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16160 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16172 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16185 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16187 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16192 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16198 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16199 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16201 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16202 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16209 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16219 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16227 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16279 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16284 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16292 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16307 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16339 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16408 | 65 | — | 0230-area.js |
| syncAreaBox | 16474 | 8 | — | 0230-area.js |
| setAreaOpen | 16484 | 11 | — | 0230-area.js |
| revToggled | 16497 | 11 | — | 0230-area.js |
| revFailed | 16516 | 6 | — | 0230-area.js |
| revLit | 16522 | 1 | — | 0230-area.js |
| revTo3d | 16523 | 25 | — | 0230-area.js |
| revHint | 16550 | 13 | — | 0230-area.js |
| revReady | 16565 | 7 | — | 0230-area.js |
| buildShapes | 16576 | 27 | — | 0230-area.js |
| buildShapes2d | 16603 | 1 | — | 0230-area.js |
| drawShape2d | 16606 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16618 | 23 | — | 0230-area.js |
| areaG | 16641 | 1 | — | 0230-area.js |
| areaTyped | 16645 | 1 | — | 0230-area.js |
| areaPairChanged | 16646 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16718 | 16 | — | 0230-area.js |
| findCrossings | 16738 | 44 | — | 0230-area.js |
| crossingsOver | 16785 | 12 | — | 0230-area.js |
| niceNumber | 16799 | 14 | — | 0230-area.js |
| short | 16813 | 1 | — | 0230-area.js |
| splitRoots | 16815 | 8 | — | 0230-area.js |
| computeArea | 16826 | 12 | — | 0230-area.js |
| areaNotDrawn | 16839 | 10 | — | 0230-area.js |
| areaKey | 16850 | 4 | — | 0230-area.js |
| showAreaMode | 16854 | 7 | — | 0230-area.js |
| setAreaMode | 16861 | 11 | — | 0230-area.js |
| revealArea | 16873 | 9 | — | 0230-area.js |
| computeAreaOnly | 16883 | 95 | — | 0230-area.js |
| seriesY | 16980 | 11 | — | 0230-area.js |
| drawArea | 16991 | 88 | — | 0230-area.js |
| fmtK | 17080 | 5 | — | 0230-area.js |
| revState | 17086 | 4 | — | 0230-area.js |
| revUndoable | 17090 | 12 | — | 0230-area.js |
| revRestore | 17102 | 7 | — | 0230-area.js |
| revOpen | 17110 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17129 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17130 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17132 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17137 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17149 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17152 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17165 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17180 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17229 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17236 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17243 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17254 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17277 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17298 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17312 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17322 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17326 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17381 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17383 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17529 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17556 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17647 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17793 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17825 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17838 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17854 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17855 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17857 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17869 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17882 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17889 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17893 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17904 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18110 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18127 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18293 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18311 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18314 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18338 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18358 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18365 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18390 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18403 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18469 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18582 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18617 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18630 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18660 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18682 | 1 | — | 0260-volume.js |
| shapeTo3d | 18684 | 7 | — | 0260-volume.js |
| buildVolume3d | 18691 | 146 | — | 0260-volume.js |
| volumeAuto | 18839 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18851 | 7 | — | 0260-volume.js |
| drawSphere | 18860 | 26 | — | 0260-volume.js |
| clearVolume | 18887 | 8 | — | 0260-volume.js |
| setVolumeShade | 18897 | 15 | — | 0260-volume.js |
| solidNow | 18920 | 7 | — | 0260-volume.js |
| showSolidValues | 18927 | 17 | — | 0260-volume.js |
| solidRefresh | 18945 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18950 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18957 | 30 | — | 0260-volume.js |
| volumeSetup | 18988 | 10 | — | 0260-volume.js |
| realRegion | 19008 | 10 | — | 0260-volume.js |
| findRealRegion | 19018 | 58 | — | 0260-volume.js |
| signChanges | 19077 | 9 | — | 0260-volume.js |
| polar | 19086 | 1 | — | 0260-volume.js |
| regionExpr | 19089 | 6 | — | 0260-volume.js |
| regionNumeric | 19097 | 10 | — | 0260-volume.js |
| regionDigits | 19108 | 1 | — | 0260-volume.js |
| regionExact | 19114 | 1 | — | 0260-volume.js |
| regionIntegral | 19117 | 8 | — | 0260-volume.js |
| aboutValue | 19126 | 1 | — | 0260-volume.js |
| computeVolume | 19129 | 32 | — | 0260-volume.js |
| encOffer | 19164 | 9 | — | 0260-volume.js |
| computeSurface | 19175 | 71 | — | 0260-volume.js |
| encD | 19269 | 1 | — | 0260-volume.js |
| encGrid | 19271 | 5 | — | 0260-volume.js |
| encParts | 19277 | 22 | — | 0260-volume.js |
| encEdge | 19301 | 14 | — | 0260-volume.js |
| nearSimples | 19316 | 12 | — | 0260-volume.js |
| nearSimple | 19328 | 1 | — | 0260-volume.js |
| shiftSq | 19330 | 1 | — | 0260-volume.js |
| encValues | 19332 | 1 | — | 0260-volume.js |
| encRound | 19334 | 39 | — | 0260-volume.js |
| encRect | 19375 | 33 | — | 0260-volume.js |
| encSum | 19410 | 28 | — | 0260-volume.js |
| encNumeric | 19440 | 6 | — | 0260-volume.js |
| encText | 19447 | 12 | — | 0260-volume.js |
| encExpr | 19461 | 13 | — | 0260-volume.js |
| encIntegral | 19476 | 20 | — | 0260-volume.js |
| encRegion | 19499 | 34 | — | 0260-volume.js |
| computeEnclosed | 19534 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19624 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19625 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19638 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19650 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19671 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19673 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19773 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19846 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19863 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19863 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19865 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19873 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19888 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19896 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19902 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19937 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19947 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19959 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20043 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20049 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20058 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20137 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20139 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20148 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20173 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20204 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20270 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20290 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20303 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20314 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20315 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20321 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20379 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20380 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20380 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20381 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20382 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20383 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20384 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20421 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20435 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20436 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20442 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20466 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20475 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20510 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20517 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20520 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20527 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20545 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20552 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20580 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20587 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20592 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20593 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20783 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20796 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20846 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20854 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20870 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20904 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20922 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20923 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20930 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20936 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20948 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20953 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20968 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20987 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21008 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21058 | 10 | — | 0290-3d-plot-1.js |
| labText | 21069 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21072 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21073 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21084 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21099 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21104 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21123 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21138 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21167 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21169 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21171 | 1 | — | 0290-3d-plot-1.js |
| digits | 21173 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21183 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21187 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21194 | 29 | — | 0290-3d-plot-1.js |
| digText | 21224 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21233 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21235 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21237 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21241 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21253 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21333 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21342 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21358 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21365 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21538 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21565 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21594 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21615 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21627 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21640 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21653 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21711 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21714 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21743 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21821 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21852 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21893 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21938 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21945 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21951 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21960 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21965 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21971 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21972 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21973 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21977 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21978 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21979 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21987 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22039 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22063 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22120 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22150 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22183 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22207 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22214 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22273 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22280 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22491 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22510 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22553 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22556 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22557 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22559 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22563 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22569 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22684 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22733 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22753 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22888 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22901 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22958 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23079 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23244 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23287 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23488 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23509 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23511 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23522 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23541 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23572 | 1 | — | 0310-3d-plot-3.js |
| pp | 23574 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23577 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23584 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23594 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23601 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23639 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23679 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23687 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23694 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23724 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23726 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23733 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23750 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23764 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23839 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23954 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24024 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24053 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24106 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24131 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24190 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24202 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24454 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24458 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25245 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25258 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25279 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25310 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25530 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25531 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25533 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25542 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25543 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25545 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25548 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25549 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25555 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25566 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25567 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25580 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25613 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25627 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25647 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25670 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25694 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25714 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25731 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25736 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25742 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25756 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25757 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25774 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25800 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25811 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25835 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25848 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25874 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26417 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26423 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26425 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26444 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26502 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26506 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26512 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26520 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26532 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26737 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26799 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26802 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26805 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26806 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26807 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26833 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26840 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26852 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26861 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26881 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26904 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26910 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26914 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26933 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26971 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27015 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27049 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27051 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27052 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27058 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27060 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27072 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27085 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27097 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27108 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27127 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27140 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27162 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27169 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27181 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27186 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27231 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27259 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27274 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27322 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27545 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27570 | 14 | — | 0380-user-definitions.js |
| noteNames | 27585 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27604 | 8 | — | 0380-user-definitions.js |
| noArgument | 27613 | 1 | — | 0380-user-definitions.js |
| savedForm | 27615 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27620 | 30 | — | 0380-user-definitions.js |
| renameDef | 27654 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27665 | 5 | — | 0380-user-definitions.js |
| defsNow | 27671 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27677 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27693 | 1 | — | 0380-user-definitions.js |
| openDefs | 27694 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27849 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27857 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27876 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27904 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27914 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27915 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27924 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27935 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27945 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27989 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28010 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28022 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28035 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28048 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28049 | 28 | — | 0400-history-search-selection.js |
| selKey | 28082 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28083 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28107 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28132 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28140 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28169 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28177 | 12 | — | 0400-history-search-selection.js |
| selMore | 28189 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28262 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28267 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28279 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28280 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28296 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28305 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28335 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28349 | 7 | — | 0410-memory-keys.js |
| showMemory | 28356 | 10 | — | 0410-memory-keys.js |
| memOp | 28372 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28391 | 1 | — | 0410-memory-keys.js |
| memRecall | 28400 | 3 | — | 0410-memory-keys.js |
| memAdd | 28405 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28475 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28481 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28498 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28503 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28520 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28530 | 5 | — | 0420-what-is-new.js |
| CARDS | 28537 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28545 | 5 | — | 0420-what-is-new.js |
| closeNews | 28552 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28553 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28597 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28620 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28621 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28624 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28635 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28637 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28666 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28676 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28681 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28690 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28740 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28742 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28758 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28767 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28776 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28784 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28786 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28804 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28826 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28844 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28853 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28870 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28873 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28879 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28888 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28898 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28909 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28934 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28938 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28945 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28966 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28967 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28981 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28987 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28993 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29008 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29112 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29119 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29147 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29153 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29162 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29169 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29176 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29178 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29184 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29189 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29194 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29195 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29196 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29205 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29210 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29221 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29228 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29252 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29255 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29272 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29303 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29310 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29313 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29316 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29320 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29331 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29350 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29572 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29590 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29592 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29600 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29604 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29611 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29620 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29627 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29634 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29662 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29663 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29667 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29679 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29693 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29755 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29788 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29875 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29888 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29925 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29927 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29929 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29932 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29939 | 1 | — | 0440-everyday-calculations.js |
| grown | 29942 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29944 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30023 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30025 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30064 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30071 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30073 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30074 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30076 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30076 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30078 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30080 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30083 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30087 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30087 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30089 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30090 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30091 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30093 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30095 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30108 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30112 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30113 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30117 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30176 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30186 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30196 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30294 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30368 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30417 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30494 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30538 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30548 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30608 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30615 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30617 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30638 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30641 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30644 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30645 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30691 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30710 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30716 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30722 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30769 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30785 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30787 | 5 | — | 0460-statistics-1.js |
| statNum | 30793 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30808 | 5 | — | 0460-statistics-1.js |
| statVal | 30817 | 4 | — | 0460-statistics-1.js |
| statPlain | 30829 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30840 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30852 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30864 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30877 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30884 | 4 | — | 0460-statistics-1.js |
| statMedian | 30894 | 1 | — | 0460-statistics-1.js |
| statSum | 30898 | 5 | — | 0460-statistics-1.js |
| statOne | 30904 | 17 | — | 0460-statistics-1.js |
| allSame | 30924 | 1 | — | 0460-statistics-1.js |
| statLine | 30927 | 17 | — | 0460-statistics-1.js |
| statR2 | 30946 | 10 | — | 0460-statistics-1.js |
| statModels | 30957 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31074 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31088 | 1 | — | 0460-statistics-1.js |
| notePut | 31089 | 1 | — | 0460-statistics-1.js |
| noteSum | 31090 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31091 | 21 | — | 0460-statistics-1.js |
| slipKey | 31140 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31142 | 155 | — | 0460-statistics-1.js |
| importDecode | 31312 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31330 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31351 | 7 | — | 0460-statistics-1.js |
| importParse | 31359 | 33 | — | 0460-statistics-1.js |
| importFailText | 31392 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31403 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31418 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31494 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31518 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31524 | 2 | — | 0460-statistics-1.js |
| noteWord | 31528 | 1 | — | 0460-statistics-1.js |
| noteUses | 31530 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31544 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32238 | 9 | — | 0470-statistics-2.js |
| DISTS | 32248 | 7 | — | 0470-statistics-2.js |
| distCheck | 32257 | 7 | — | 0470-statistics-2.js |
| distPdf | 32265 | 14 | — | 0470-statistics-2.js |
| distMoments | 32300 | 7 | — | 0470-statistics-2.js |
| distRange | 32307 | 8 | — | 0470-statistics-2.js |
| distExpr | 32321 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32338 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32381 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32409 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32425 | 8 | — | 0470-statistics-2.js |
| tickNum | 32433 | 1 | — | 0470-statistics-2.js |
| binStep | 32437 | 10 | — | 0470-statistics-2.js |
| statPoly | 32448 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32469 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32471 | 1 | — | 0470-statistics-2.js |
| statsNow | 32477 | 1 | — | 0470-statistics-2.js |
| statsWith | 32484 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32496 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32519 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32533 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33283 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33287 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33288 | 1 | — | 0470-statistics-2.js |
| unitKind | 33299 | 1 | — | 0470-statistics-2.js |
| convUnits | 33302 | 1 | — | 0470-statistics-2.js |
| unitShort | 33304 | 1 | — | 0470-statistics-2.js |
| unitName | 33306 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33308 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33309 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33311 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33313 | 4 | — | 0470-statistics-2.js |
| plainText | 33323 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33325 | 6 | — | 0470-statistics-2.js |
| currencySign | 33332 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33337 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33339 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33342 | 1 | — | 0470-statistics-2.js |
| unitParts | 33344 | 12 | — | 0470-statistics-2.js |
| unitFind | 33357 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33371 | 33 | — | 0470-statistics-2.js |
| openConverter | 33406 | 5 | — | 0470-statistics-2.js |
| convertPane | 33418 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33425 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33878 | 1 | — | 0480-tools-1.js |
| toolMatches | 33879 | 6 | — | 0480-tools-1.js |
| toolTexts | 33890 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33903 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33912 | 4 | — | 0480-tools-1.js |
| toolMoment | 33921 | 1 | — | 0480-tools-1.js |
| toolCopy | 33922 | 1 | — | 0480-tools-1.js |
| toolKeep | 33923 | 1 | — | 0480-tools-1.js |
| toolMemo | 33925 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33926 | 1 | — | 0480-tools-1.js |
| itApi | 33927 | 8 | — | 0480-tools-1.js |
| loadCAD | 33936 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33942 | 4 | — | 0480-tools-1.js |
| cadApi | 33946 | 12 | — | 0480-tools-1.js |
| openCAD | 33958 | 4 | — | 0480-tools-1.js |
| pickCad | 33964 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33989 | 8 | — | 0480-tools-1.js |
| cadArrived | 33997 | 26 | — | 0480-tools-1.js |
| loadAR | 34024 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34027 | 4 | — | 0480-tools-1.js |
| arApi | 34033 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34040 | 3 | — | 0480-tools-1.js |
| loadTech | 34046 | 4 | — | 0480-tools-1.js |
| jsonOf | 34050 | 1 | — | 0480-tools-1.js |
| techApi | 34051 | 23 | — | 0480-tools-1.js |
| openTech | 34074 | 3 | — | 0480-tools-1.js |
| openToolLine | 34078 | 1 | — | 0480-tools-1.js |
| itKindOf | 34083 | 15 | — | 0480-tools-1.js |
| itWork | 34098 | 4 | — | 0480-tools-1.js |
| itPreview | 34103 | 8 | — | 0480-tools-1.js |
| itCommit | 34112 | 11 | — | 0480-tools-1.js |
| updateItBand | 34126 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34142 | 3 | — | 0480-tools-1.js |
| useTool | 34145 | 11 | — | 0480-tools-1.js |
| toolRow | 34156 | 5 | — | 0480-tools-1.js |
| openTools | 34161 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34227 | 2 | — | 0480-tools-1.js |
| PV | 34230 | 23 | — | 0480-tools-1.js |
| PHYS | 34255 | 146 | — | 0480-tools-1.js |
| sigDigits | 34402 | 8 | — | 0480-tools-1.js |
| sigRound | 34412 | 13 | — | 0480-tools-1.js |
| unitShow | 34426 | 1 | — | 0480-tools-1.js |
| supNum | 34427 | 1 | — | 0480-tools-1.js |
| unitDim | 34430 | 8 | — | 0480-tools-1.js |
| closedExpr | 34441 | 1 | — | 0480-tools-1.js |
| physValue | 34442 | 16 | — | 0480-tools-1.js |
| physParse | 34459 | 6 | — | 0480-tools-1.js |
| physAsk | 34478 | 1 | — | 0480-tools-1.js |
| physGate | 34480 | 21 | — | 0480-tools-1.js |
| physSolve | 34501 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34553 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34750 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34751 | 1 | — | 0480-tools-1.js |
| prRng | 34754 | 5 | — | 0480-tools-1.js |
| prGcd | 34759 | 1 | — | 0480-tools-1.js |
| prQ | 34760 | 1 | — | 0480-tools-1.js |
| prQtext | 34761 | 1 | — | 0480-tools-1.js |
| prPoly | 34764 | 9 | — | 0480-tools-1.js |
| prMake | 34774 | 75 | — | 0480-tools-1.js |
| prSteps | 34850 | 1 | — | 0480-tools-1.js |
| prAsk | 34851 | 6 | — | 0480-tools-1.js |
| prAnswer | 34858 | 8 | — | 0480-tools-1.js |
| prParts | 34867 | 7 | — | 0480-tools-1.js |
| prJudge | 34875 | 23 | — | 0480-tools-1.js |
| prHint | 34899 | 11 | — | 0480-tools-1.js |
| prRedo | 34910 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34911 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34912 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34916 | 2 | — | 0480-tools-1.js |
| prIsIT | 34918 | 1 | — | 0480-tools-1.js |
| prSub | 34919 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34920 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34921 | 76 | — | 0480-tools-1.js |
| prAskIT | 34997 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35023 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35035 | 18 | — | 0480-tools-1.js |
| prHintIT | 35054 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35082 | 32 | — | 0480-tools-1.js |
| itGoName | 35230 | 6 | — | 0490-tools-2.js |
| itGo | 35236 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35241 | 23 | — | 0490-tools-2.js |
| openITIndex | 35264 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35278 | 13 | — | 0490-tools-2.js |
| prPrint | 35291 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35301 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35411 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35495 | 1 | — | 0490-tools-2.js |
| cardOf | 35504 | 1 | — | 0490-tools-2.js |
| levelName | 35505 | 1 | — | 0490-tools-2.js |
| openLearn | 35506 | 30 | — | 0490-tools-2.js |
| cardGraph | 35537 | 37 | — | 0490-tools-2.js |
| cardExample | 35578 | 18 | — | 0490-tools-2.js |
| cardSection | 35596 | 1 | — | 0490-tools-2.js |
| symLearned | 35613 | 1 | — | 0490-tools-2.js |
| symDictInto | 35614 | 25 | — | 0490-tools-2.js |
| symExample | 35643 | 7 | — | 0490-tools-2.js |
| symSlider | 35651 | 28 | — | 0490-tools-2.js |
| openSymCard | 35680 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35707 | 33 | — | 0490-tools-2.js |
| openCard | 35741 | 34 | — | 0490-tools-2.js |
| autoArgs | 35776 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35777 | 27 | — | 0490-tools-2.js |
| keyWhere | 35808 | 8 | — | 0490-tools-2.js |
| howShown | 35816 | 1 | — | 0490-tools-2.js |
| howGo | 35817 | 1 | — | 0490-tools-2.js |
| howRow | 35818 | 9 | — | 0490-tools-2.js |
| cardForLine | 35828 | 24 | — | 0490-tools-2.js |
| cardKeys | 35853 | 1 | — | 0490-tools-2.js |
| cardHow | 35858 | 7 | — | 0490-tools-2.js |
| lsE | 35866 | 1 | — | 0490-tools-2.js |
| lsS | 35867 | 1 | — | 0490-tools-2.js |
| ownText | 35869 | 1 | — | 0490-tools-2.js |
| lessonFill | 35880 | 10 | — | 0490-tools-2.js |
| prHow | 35892 | 1 | — | 0490-tools-2.js |
| unitSheet | 35895 | 10 | — | 0490-tools-2.js |
| newestLine | 35908 | 1 | — | 0490-tools-2.js |
| openToolId | 35909 | 1 | — | 0490-tools-2.js |
| open3dTry | 35910 | 7 | — | 0490-tools-2.js |
| needLine | 35917 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35918 | 36 | — | 0490-tools-2.js |
| openAppCard | 35954 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35973 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35978 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35986 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35998 | 8 | — | 0500-lists.js |
| openLists | 36006 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36030 | 2 | — | 0510-result-actions.js |
| copyActs | 36032 | 1 | — | 0510-result-actions.js |
| valueSheet | 36033 | 6 | — | 0510-result-actions.js |
| resultSheet | 36047 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36060 | 7 | — | 0510-result-actions.js |
| keepResult | 36075 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36253 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36461 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36504 | 1 | — | 0520-settings.js |
| updateChips | 36505 | 12 | — | 0520-settings.js |
| fitBar | 36525 | 6 | — | 0520-settings.js |
| fitEntry | 36550 | 27 | — | 0520-settings.js |
| fieldInSight | 36579 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36589 | 10 | — | 0520-settings.js |
| precisionOther | 36600 | 6 | — | 0520-settings.js |
| cycle | 36606 | 7 | — | 0520-settings.js |
| quickNow | 36617 | 1 | — | 0520-settings.js |
| quickSheet | 36618 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36640 | 6 | — | 0520-settings.js |
| saveSettings | 36651 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36669 | 5 | — | 0530-about.js |
| shareApp | 36675 | 6 | — | 0530-about.js |
| sendFeedback | 36683 | 9 | — | 0530-about.js |
| openAbout | 36692 | 51 | — | 0530-about.js |
| loadLicenses | 36744 | 10 | — | 0530-about.js |
| openLicenses | 36754 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36783 | 1 | — | 0540-pro.js |
| proPrompt | 36789 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36826 | 5 | — | 0540-pro.js |
| openTerms | 36834 | 1 | — | 0540-pro.js |
| cautionLine | 36840 | 4 | — | 0540-pro.js |
| joinSentences | 36845 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36850 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36862 | 1 | — | 0540-pro.js |
| PRO_LINE | 36864 | 24 | — | 0540-pro.js |
| PRO_INFO | 36889 | 32 | — | 0540-pro.js |
| proFeatures | 36925 | 7 | — | 0540-pro.js |
| proIco | 36955 | 6 | — | 0540-pro.js |
| freeFeatures | 36962 | 6 | — | 0540-pro.js |
| openPro | 36968 | 7 | — | 0540-pro.js |
| proStrip | 36979 | 18 | — | 0540-pro.js |
| fillPro | 36997 | 78 | — | 0540-pro.js |
| buyPro | 37075 | 4 | — | 0540-pro.js |
| restorePro | 37079 | 5 | — | 0540-pro.js |
| proChanged | 37085 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37101 | 30 | — | 0550-export.js |
| plainNumber | 37136 | 4 | — | 0550-export.js |
| clearHistImport | 37148 | 4 | histImport | 0550-export.js |
| importHistory | 37152 | 6 | histImport | 0550-export.js |
| csvContext | 37173 | 6 | — | 0550-export.js |
| readContext | 37179 | 13 | — | 0550-export.js |
| mapSnapshot | 37192 | 1 | — | 0550-export.js |
| fitFormOk | 37197 | 1 | — | 0550-export.js |
| histArith | 37198 | 1 | — | 0550-export.js |
| histValueOk | 37199 | 1 | — | 0550-export.js |
| saysExact | 37202 | 1 | — | 0550-export.js |
| keptValueOk | 37203 | 1 | — | 0550-export.js |
| histDec | 37211 | 1 | — | 0550-export.js |
| histKindCell | 37219 | 1 | — | 0550-export.js |
| histValueCell | 37227 | 1 | — | 0550-export.js |
| histSolFits | 37230 | 9 | — | 0550-export.js |
| histValueFits | 37242 | 21 | — | 0550-export.js |
| histToolFromFile | 37267 | 15 | — | 0550-export.js |
| exprForm | 37286 | 1 | — | 0550-export.js |
| histKeyExpr | 37287 | 1 | — | 0550-export.js |
| histFromComma | 37289 | 7 | — | 0550-export.js |
| histFromFile | 37300 | 6 | — | 0550-export.js |
| histExprFromFile | 37309 | 4 | — | 0550-export.js |
| histMinute | 37315 | 1 | — | 0550-export.js |
| histFileSame | 37328 | 23 | — | 0550-export.js |
| histAnswerKey | 37354 | 6 | — | 0550-export.js |
| histSameLine | 37363 | 2 | — | 0550-export.js |
| renumberRead | 37369 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37384 | 6 | — | 0550-export.js |
| parseHistoryFile | 37391 | 94 | — | 0550-export.js |
| histCsvKey | 37510 | 1 | — | 0550-export.js |
| readHistoryFile | 37519 | 85 | histPinned | 0550-export.js |
| historyFileText | 37608 | 1 | — | 0550-export.js |
| exportHistory | 37611 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37642 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37647 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37655 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37665 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37671 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37680 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37698 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37728 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37751 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37758 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37795 | 7 | — | 0570-back-pause.js |
| resetKeys | 37806 | 5 | — | 0570-back-pause.js |
| resetSheet | 37811 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37836 | 12 | — | 0570-back-pause.js |
| undoReady | 37850 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37854 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37856 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37859 | 7 | — | 0570-back-pause.js |
| resetAll | 37866 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37896 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37905 | 23 | — | 0570-back-pause.js |
| defsOf | 37928 | 1 | — | 0570-back-pause.js |
| namesGone | 37930 | 10 | — | 0570-back-pause.js |
| putBackLater | 37943 | 7 | — | 0570-back-pause.js |
| lostSheet | 37952 | 10 | — | 0570-back-pause.js |
| resetUndo | 37962 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38023 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38032 | 4 | — | 0570-back-pause.js |
| plainObj | 38036 | 1 | — | 0570-back-pause.js |
| keptInner | 38038 | 1 | — | 0570-back-pause.js |
| nameOk | 38040 | 1 | — | 0570-back-pause.js |
| textOk | 38041 | 1 | — | 0570-back-pause.js |
| defVarOk | 38042 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38043 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38046 | 2 | — | 0570-back-pause.js |
| backupValue | 38049 | 57 | — | 0570-back-pause.js |
| backupCheck | 38109 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38158 | 4 | — | 0570-back-pause.js |
| utf8Size | 38183 | 10 | — | 0570-back-pause.js |
| megabytes | 38193 | 1 | — | 0570-back-pause.js |
| groupedInt | 38194 | 1 | — | 0570-back-pause.js |
| backupOver | 38196 | 35 | — | 0570-back-pause.js |
| backupData | 38232 | 24 | — | 0570-back-pause.js |
| backupExport | 38256 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38293 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38307 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38325 | 13 | — | 0570-back-pause.js |
| backupArrived | 38339 | 7 | — | 0570-back-pause.js |
| backupSheet | 38347 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38377 | 1 | — | 0570-back-pause.js |
| defineEach | 38379 | 13 | — | 0570-back-pause.js |
| backupApply | 38392 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38443 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38444 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38477 | 3 | — | 0580-boot.js |
| activeSkin | 38480 | 1 | — | 0580-boot.js |
| skinFace | 38482 | 6 | — | 0580-boot.js |
| openSettingAt | 38489 | 8 | — | 0580-boot.js |
| openThemes | 38498 | 5 | — | 0580-boot.js |
| closeSkinTip | 38508 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38509 | 21 | skinTip | 0580-boot.js |
| tellBars | 38533 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38543 | 7 | — | 0580-boot.js |
| addKeyHint | 38551 | 4 | — | 0580-boot.js |
| syncKeyHints | 38555 | 6 | — | 0580-boot.js |
| fitKeyHints | 38563 | 13 | — | 0580-boot.js |
| applyTheme | 38577 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38608 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38633 | 19 | — | 0580-boot.js |
| chooseLanguage | 38655 | 5 | — | 0580-boot.js |
| langAutoLabel | 38661 | 5 | — | 0580-boot.js |
| langAutoNote | 38666 | 1 | — | 0580-boot.js |
| setLanguage | 38667 | 25 | — | 0580-boot.js |
| boot | 38716 | 29 | — | 0580-boot.js |
| startupMark | 38750 | 8 | — | 0580-boot.js |
| startEngine | 38758 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
