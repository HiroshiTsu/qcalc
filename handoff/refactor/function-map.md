# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,921、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24533 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32618 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31629 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25950 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5682 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24277 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33510 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27399 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29432 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14616 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36353 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17979 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26609 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23362 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9624 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20668 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34648 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22355 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21440 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18202 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23154 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12057 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31227 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27771 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18766 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34345 | 146 | tools | 0480-tools-1.js |
| revShells | 17458 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17722 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4998 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15320 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12226 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1851 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2846 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29669 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1673 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11366 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1858 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2351 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27952 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8740 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2813 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28065 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31501 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1855 | 57 | 2 | keepLine, releaseKept |
| histSel | 1833 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1860 | 8 | 2 | liveCell, liveCellOff |
| page | 2142 | 7 | 2 | setPage, settingsChanged |
| sugData | 13368 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1835 | 5 | 2 | memAdd, memOp |
| backupTip | 38542 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1833 | 4 | 2 | closeNews, showNews |
| fromBand | 1861 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5611 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5611 | 3 | 2 | commit, commitWork |
| skinTip | 38607 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1833 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1860 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1931 | 2 | 2 | autoFold, foldKeys |
| refitT | 844 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 925 | 1 | 2 | openSettings, saveSettings |
| livePending | 1859 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5611 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12715 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13368 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37245 | 1 | 2 | clearHistImport, importHistory |
| S | 893 | 81 | 1 | openSettings |
| NF | 957 | 46 | 1 | applyNumFmt |
| commaMode | 957 | 30 | 1 | applyNumFmt |
| engineReady | 3559 | 11 | 1 | startEngine |
| ansNos | 1691 | 10 | 1 | setAnsNos |
| PRO | 1236 | 6 | 1 | proChanged |
| keysFolded | 2395 | 6 | 1 | foldKeys |
| rpnKeys | 2306 | 5 | 1 | buildKeypad |
| dualKeys | 2351 | 5 | 1 | applyDualKeys |
| histTouching | 1874 | 4 | 1 | histTouchEnd |
| digitsSeen | 28854 | 4 | 1 | digitsMark |
| histReveal | 1864 | 3 | 1 | revealHistLine |
| pinch | 1991 | 3 | 1 | bindPinch |
| engineName | 36759 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1859 | 2 | 1 | showPreview |
| progEl | 2523 | 2 | 1 | progBand |
| rpnEl | 2723 | 2 | 1 | rpnPaint |
| previewTimer | 3559 | 2 | 1 | exprChanged |
| busyTimer | 5611 | 2 | 1 | commitWork |
| flashTimer | 5976 | 2 | 1 | flashRecorded |
| iRad | 15726 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 822 | 1 | — | 0040-settings.js |
| clampText | 823 | 1 | — | 0040-settings.js |
| textFactor | 824 | 1 | — | 0040-settings.js |
| textScale | 825 | 1 | — | 0040-settings.js |
| histScale | 826 | 1 | — | 0040-settings.js |
| wrapMode | 834 | 1 | — | 0040-settings.js |
| wrapChars | 835 | 1 | — | 0040-settings.js |
| applyWrap | 836 | 5 | — | 0040-settings.js |
| applyTextSize | 845 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 861 | 5 | refitT | 0040-settings.js |
| setTextFactor | 868 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 939 | 4 | — | 0050-number-format.js |
| localeFormat | 946 | 11 | — | 0050-number-format.js |
| groupLike | 964 | 14 | — | 0050-number-format.js |
| applyNumFmt | 979 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1011 | 14 | — | 0050-number-format.js |
| isDigit | 1025 | 1 | — | 0050-number-format.js |
| ungroupDots | 1031 | 5 | — | 0050-number-format.js |
| unApart | 1039 | 1 | — | 0050-number-format.js |
| toInternal | 1040 | 12 | — | 0050-number-format.js |
| basedPoint | 1053 | 1 | — | 0050-number-format.js |
| toDisplay | 1058 | 1 | — | 0050-number-format.js |
| answerDisplay | 1060 | 1 | — | 0050-number-format.js |
| withSigns | 1061 | 7 | — | 0050-number-format.js |
| displayed | 1068 | 8 | — | 0050-number-format.js |
| mathSource | 1093 | 13 | — | 0050-number-format.js |
| commaMath | 1107 | 17 | — | 0050-number-format.js |
| decSign | 1125 | 1 | — | 0050-number-format.js |
| digitSpaces | 1137 | 27 | — | 0050-number-format.js |
| groupedRun | 1167 | 11 | — | 0050-number-format.js |
| barsProblem | 1181 | 5 | — | 0050-number-format.js |
| formatProblem | 1187 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1237 | 8 | — | 0060-pro.js |
| proOffered | 1245 | 1 | — | 0060-pro.js |
| hasPro | 1246 | 1 | — | 0060-pro.js |
| proGate | 1317 | 6 | — | 0060-pro.js |
| maxPrecision | 1323 | 1 | — | 0060-pro.js |
| try3dLeft | 1333 | 4 | — | 0060-pro.js |
| can3d | 1337 | 1 | — | 0060-pro.js |
| may3d | 1339 | 1 | — | 0060-pro.js |
| open3dOk | 1341 | 6 | — | 0060-pro.js |
| startTry3d | 1347 | 6 | — | 0060-pro.js |
| endTry3d | 1354 | 7 | — | 0060-pro.js |
| showTry3d | 1361 | 1 | — | 0060-pro.js |
| trycadLeft | 1366 | 1 | — | 0060-pro.js |
| trycadMark | 1370 | 1 | — | 0060-pro.js |
| trycadWasOn | 1371 | 1 | — | 0060-pro.js |
| cadOk | 1372 | 12 | — | 0060-pro.js |
| endTrycad | 1384 | 6 | — | 0060-pro.js |
| left3d | 1392 | 6 | — | 0060-pro.js |
| reviewApi | 1422 | 4 | — | 0060-pro.js |
| reviewRec | 1426 | 1 | — | 0060-pro.js |
| installTime | 1434 | 6 | — | 0060-pro.js |
| reviewWhy | 1441 | 22 | — | 0060-pro.js |
| reviewMoment | 1464 | 6 | — | 0060-pro.js |
| askReview | 1470 | 6 | — | 0060-pro.js |
| reviewNote | 1476 | 1 | — | 0060-pro.js |
| noteUse | 1482 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1487 | 9 | — | 0060-pro.js |
| reviewDone | 1497 | 7 | — | 0060-pro.js |
| decimalsOnly | 1511 | 1 | — | 0060-pro.js |
| optsFor | 1512 | 4 | — | 0060-pro.js |
| addNotes | 1519 | 4 | — | 0060-pro.js |
| exactBeside | 1526 | 4 | — | 0060-pro.js |
| plainerForms | 1530 | 18 | — | 0060-pro.js |
| engineOpts | 1548 | 7 | — | 0060-pro.js |
| timeLimit | 1578 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1596 | 14 | — | 0070-history.js |
| histLineCheck | 1638 | 16 | — | 0070-history.js |
| validAnsNo | 1654 | 1 | — | 0070-history.js |
| histNoOf | 1672 | 1 | — | 0070-history.js |
| numberLines | 1675 | 6 | histNo | 0070-history.js |
| ansSkip | 1690 | 1 | — | 0070-history.js |
| setAnsNos | 1699 | 4 | ansNos | 0070-history.js |
| ansOf | 1705 | 13 | — | 0070-history.js |
| ansFollowHistory | 1720 | 9 | — | 0070-history.js |
| ansOfNow | 1730 | 7 | — | 0070-history.js |
| keepAsAns | 1739 | 15 | — | 0070-history.js |
| ansAgain | 1754 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1777 | 6 | — | 0070-history.js |
| ansNowAt | 1784 | 6 | — | 0070-history.js |
| toAsk | 1805 | 1 | — | 0070-history.js |
| askUses | 1806 | 16 | — | 0070-history.js |
| saveHistoryNow | 1823 | 1 | — | 0070-history.js |
| trimHistory | 1826 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1885 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1891 | 1 | — | 0080-elements-1.js |
| histUser | 1892 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1893 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1919 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1934 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1945 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1967 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1973 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1992 | 1 | — | 0080-elements-1.js |
| pinchApply | 1995 | 9 | — | 0080-elements-1.js |
| freezeLong | 2008 | 9 | — | 0080-elements-1.js |
| thawLong | 2017 | 1 | — | 0080-elements-1.js |
| bindPinch | 2018 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2128 | 1 | — | 0080-elements-1.js |
| makeKey | 2167 | 46 | — | 0080-elements-1.js |
| bindPress | 2216 | 25 | — | 0080-elements-1.js |
| openVarPop | 2244 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2256 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2262 | 1 | — | 0080-elements-1.js |
| symPage | 2266 | 23 | — | 0080-elements-1.js |
| symFields | 2290 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2307 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2353 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2376 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2377 | 12 | — | 0080-elements-1.js |
| foldKeys | 2396 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2412 | 35 | — | 0080-elements-1.js |
| setPage | 2447 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2460 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2473 | 9 | — | 0080-elements-1.js |
| progOn | 2493 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2494 | 4 | — | 0080-elements-1.js |
| progType | 2499 | 7 | — | 0080-elements-1.js |
| progInt | 2507 | 5 | — | 0080-elements-1.js |
| progParts | 2512 | 11 | — | 0080-elements-1.js |
| progBand | 2524 | 10 | progEl | 0080-elements-1.js |
| progSave | 2534 | 1 | — | 0080-elements-1.js |
| rpnClean | 2550 | 10 | — | 0080-elements-1.js |
| rpnItem | 2561 | 8 | — | 0080-elements-1.js |
| rpnLine | 2570 | 1 | — | 0080-elements-1.js |
| rpnFill | 2572 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2579 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2586 | 1 | — | 0080-elements-1.js |
| rpnSave | 2588 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2589 | 1 | — | 0080-elements-1.js |
| rpnKey | 2593 | 7 | — | 0080-elements-1.js |
| rpnArg | 2603 | 14 | — | 0080-elements-1.js |
| rpnWork | 2620 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2630 | 1 | — | 0080-elements-1.js |
| rpnTake | 2631 | 16 | — | 0080-elements-1.js |
| rpnOp | 2647 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2672 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2683 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2694 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2700 | 7 | — | 0080-elements-1.js |
| rpnShown | 2711 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2724 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2753 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2756 | 6 | — | 0080-elements-1.js |
| progRefresh | 2763 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2768 | 37 | — | 0080-elements-1.js |
| offerUndo | 2814 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2819 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2837 | 6 | — | 0080-elements-1.js |
| nfOpts | 2847 | 1 | — | 0080-elements-1.js |
| tgt | 2851 | 1 | — | 0080-elements-1.js |
| boxed | 2851 | 1 | — | 0080-elements-1.js |
| targetChanged | 2854 | 1 | — | 0080-elements-1.js |
| boxSelected | 2856 | 1 | — | 0080-elements-1.js |
| insert | 2859 | 34 | — | 0080-elements-1.js |
| naturalKey | 2898 | 17 | — | 0080-elements-1.js |
| naturalMove | 2917 | 11 | — | 0080-elements-1.js |
| mlOn | 2936 | 1 | — | 0080-elements-1.js |
| mlSetup | 2947 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2978 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2980 | 1 | — | 0080-elements-1.js |
| mlFromField | 2984 | 22 | — | 0080-elements-1.js |
| mlPlain | 3006 | 5 | — | 0080-elements-1.js |
| mlChanged | 3013 | 9 | — | 0080-elements-1.js |
| mlText | 3022 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3023 | 2 | — | 0080-elements-1.js |
| mlWords | 3026 | 5 | — | 0080-elements-1.js |
| mlInsert | 3032 | 14 | — | 0080-elements-1.js |
| mlAction | 3047 | 8 | — | 0080-elements-1.js |
| action | 3055 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3145 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3264 | 14 | — | 0080-elements-1.js |
| autosize | 3278 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3300 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3307 | 15 | — | 0080-elements-1.js |
| revealX | 3322 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3345 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3380 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3381 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3417 | 1 | — | 0086-key-modes.js |
| kmParen | 3419 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3425 | 5 | — | 0086-key-modes.js |
| kmBuild | 3430 | 12 | — | 0086-key-modes.js |
| kmTitle | 3442 | 1 | — | 0086-key-modes.js |
| kmChoose | 3443 | 5 | — | 0086-key-modes.js |
| kmSet | 3448 | 4 | — | 0086-key-modes.js |
| kmSync | 3453 | 22 | — | 0086-key-modes.js |
| kmLeave | 3476 | 1 | — | 0086-key-modes.js |
| focusExpr | 3477 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3491 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3510 | 9 | — | 0090-elements-2.js |
| givenExpr | 3526 | 23 | — | 0090-elements-2.js |
| normalizeField | 3549 | 7 | — | 0090-elements-2.js |
| noteField | 3566 | 9 | — | 0090-elements-2.js |
| stepField | 3575 | 13 | — | 0090-elements-2.js |
| syncTyping | 3590 | 1 | — | 0090-elements-2.js |
| exprChanged | 3591 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3612 | 1 | — | 0090-elements-2.js |
| asRead | 3613 | 1 | — | 0090-elements-2.js |
| treeProblem | 3615 | 23 | — | 0090-elements-2.js |
| isOpen | 3639 | 1 | — | 0090-elements-2.js |
| updateMathView | 3643 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3676 | 9 | — | 0090-elements-2.js |
| mathMarks | 3688 | 9 | — | 0090-elements-2.js |
| naturalSource | 3701 | 8 | — | 0090-elements-2.js |
| revealAt | 3709 | 10 | — | 0090-elements-2.js |
| revealIn | 3720 | 5 | — | 0090-elements-2.js |
| inputNotes | 3770 | 72 | — | 0090-elements-2.js |
| withNotes | 3844 | 10 | — | 0090-elements-2.js |
| previewFor | 3856 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3881 | 9 | — | 0090-elements-2.js |
| previewRefs | 3893 | 9 | — | 0090-elements-2.js |
| runPreview | 3902 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3941 | 17 | — | 0090-elements-2.js |
| resultOf | 3960 | 1 | — | 0090-elements-2.js |
| shownText | 3961 | 6 | — | 0090-elements-2.js |
| displayResult | 3967 | 7 | — | 0090-elements-2.js |
| copyResultText | 3976 | 5 | — | 0090-elements-2.js |
| latexOf | 3984 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4018 | 20 | — | 0090-elements-2.js |
| ungroupText | 4040 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4046 | 4 | — | 0090-elements-2.js |
| resultText | 4050 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4061 | 40 | — | 0090-elements-2.js |
| supText | 4114 | 1 | — | 0090-elements-2.js |
| topApprox | 4116 | 13 | — | 0090-elements-2.js |
| answerWords | 4132 | 6 | — | 0090-elements-2.js |
| resultLines | 4139 | 7 | — | 0090-elements-2.js |
| hasUnits | 4147 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4153 | 7 | — | 0090-elements-2.js |
| numberNodes | 4163 | 41 | — | 0090-elements-2.js |
| plainInto | 4205 | 14 | — | 0090-elements-2.js |
| groupText | 4225 | 14 | — | 0090-elements-2.js |
| mathWords | 4243 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4307 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4338 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4375 | 7 | — | 0090-elements-2.js |
| showResult | 4382 | 20 | — | 0090-elements-2.js |
| showReply | 4402 | 1 | — | 0090-elements-2.js |
| fitLines | 4405 | 33 | — | 0090-elements-2.js |
| isMathWord | 4441 | 1 | — | 0090-elements-2.js |
| mathResult | 4444 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4655 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4656 | 6 | — | 0090-elements-2.js |
| argName | 4742 | 8 | — | 0090-elements-2.js |
| argNames | 4750 | 1 | — | 0090-elements-2.js |
| kindText | 4751 | 7 | — | 0090-elements-2.js |
| localMessage | 4760 | 16 | — | 0090-elements-2.js |
| sayable | 4784 | 1 | — | 0090-elements-2.js |
| POLE | 4785 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4786 | 1 | — | 0090-elements-2.js |
| typedCall | 4788 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4792 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4803 | 1 | — | 0100-giac-1.js |
| casKind | 4807 | 4 | — | 0100-giac-1.js |
| lateReply | 4811 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4813 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4826 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4827 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4837 | 7 | — | 0100-giac-1.js |
| casHint | 4845 | 13 | — | 0100-giac-1.js |
| casLoad | 4861 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4865 | 9 | — | 0100-giac-1.js |
| casFailText | 4876 | 1 | — | 0100-giac-1.js |
| casPlain | 4883 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4884 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4889 | 6 | — | 0100-giac-1.js |
| casChecks | 4898 | 1 | — | 0100-giac-1.js |
| casSame | 4899 | 1 | — | 0100-giac-1.js |
| casClose | 4899 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4900 | 1 | — | 0100-giac-1.js |
| casCheck | 4900 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4907 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4937 | 21 | — | 0100-giac-1.js |
| casAngled | 4963 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4969 | 16 | — | 0100-giac-1.js |
| casSigned | 4988 | 9 | — | 0100-giac-1.js |
| casTry | 4998 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5146 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5169 | 64 | — | 0100-giac-1.js |
| whyNone | 5234 | 6 | — | 0100-giac-1.js |
| topArgs | 5241 | 10 | — | 0100-giac-1.js |
| orderNote | 5253 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5256 | 1 | — | 0100-giac-1.js |
| engineForm | 5257 | 1 | — | 0100-giac-1.js |
| exactAgain | 5268 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5279 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5317 | 15 | — | 0100-giac-1.js |
| quantityName | 5332 | 1 | — | 0100-giac-1.js |
| dimText | 5334 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5346 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5356 | 11 | — | 0100-giac-1.js |
| targetOf | 5367 | 19 | — | 0100-giac-1.js |
| dimSum | 5387 | 1 | — | 0100-giac-1.js |
| powersOf | 5388 | 1 | — | 0100-giac-1.js |
| sourceOf | 5390 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5409 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5410 | 1 | — | 0100-giac-1.js |
| otherKind | 5411 | 1 | — | 0100-giac-1.js |
| nearKind | 5414 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5464 | 25 | — | 0100-giac-1.js |
| showPreview | 5497 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5509 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5510 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5511 | 36 | — | 0100-giac-1.js |
| inchHint | 5550 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5564 | 1 | — | 0100-giac-1.js |
| symbolNote | 5567 | 21 | — | 0100-giac-1.js |
| inNote | 5589 | 4 | — | 0100-giac-1.js |
| inchNote | 5593 | 10 | — | 0100-giac-1.js |
| cutMessage | 5604 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5626 | 1 | — | 0100-giac-1.js |
| fieldStep | 5627 | 1 | — | 0100-giac-1.js |
| later | 5628 | 1 | — | 0100-giac-1.js |
| waits | 5629 | 1 | — | 0100-giac-1.js |
| commit | 5650 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5669 | 7 | — | 0100-giac-1.js |
| exactCame | 5679 | 3 | — | 0100-giac-1.js |
| commitWork | 5682 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5968 | 1 | — | 0100-giac-1.js |
| keptStale | 5969 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5973 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5977 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5987 | 12 | — | 0100-giac-1.js |
| keepLine | 5999 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6040 | 20 | — | 0100-giac-1.js |
| releaseKept | 6062 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6094 | 1 | — | 0100-giac-1.js |
| keptCut | 6101 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6152 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6177 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6209 | 16 | — | 0100-giac-1.js |
| definitionMade | 6225 | 27 | — | 0100-giac-1.js |
| setInput | 6252 | 12 | — | 0100-giac-1.js |
| hasAns | 6270 | 1 | — | 0110-giac-2.js |
| ansResolved | 6271 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6292 | 7 | — | 0110-giac-2.js |
| announce | 6324 | 7 | — | 0110-giac-2.js |
| formBoxes | 6357 | 1 | — | 0110-giac-2.js |
| cfRow | 6359 | 1 | — | 0110-giac-2.js |
| cfCol | 6360 | 1 | — | 0110-giac-2.js |
| cfOp | 6361 | 1 | — | 0110-giac-2.js |
| cfBig | 6362 | 1 | — | 0110-giac-2.js |
| cfT | 6363 | 1 | — | 0110-giac-2.js |
| cfLbl | 6364 | 1 | — | 0110-giac-2.js |
| textWidth | 6464 | 1 | — | 0110-giac-2.js |
| cfTeX | 6466 | 1 | — | 0110-giac-2.js |
| renderTeX | 6467 | 4 | — | 0110-giac-2.js |
| scanBox | 6475 | 11 | — | 0110-giac-2.js |
| boxText | 6487 | 5 | — | 0110-giac-2.js |
| asUnknown | 6495 | 5 | — | 0110-giac-2.js |
| formUnknown | 6503 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6505 | 9 | — | 0110-giac-2.js |
| formVar | 6515 | 5 | — | 0110-giac-2.js |
| formValue | 6520 | 10 | — | 0110-giac-2.js |
| eqNames | 6531 | 4 | — | 0110-giac-2.js |
| countEq | 6535 | 1 | — | 0110-giac-2.js |
| formProblems | 6537 | 36 | — | 0110-giac-2.js |
| formMissing | 6574 | 9 | — | 0110-giac-2.js |
| openForm | 6584 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6707 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6769 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6793 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6843 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6847 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6882 | 7 | — | 0110-giac-2.js |
| showCellPos | 6889 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6894 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6923 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6933 | 1 | — | 0110-giac-2.js |
| buildEquations | 6934 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6968 | 2 | — | 0110-giac-2.js |
| removeEquation | 6970 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6981 | 6 | — | 0110-giac-2.js |
| eqSide | 6988 | 5 | — | 0110-giac-2.js |
| solveExpr | 6993 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7007 | 4 | — | 0110-giac-2.js |
| closeForm | 7011 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7023 | 4 | — | 0110-giac-2.js |
| focusBox | 7030 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7039 | 11 | — | 0110-giac-2.js |
| formEnter | 7053 | 17 | — | 0110-giac-2.js |
| formChanged | 7070 | 68 | — | 0110-giac-2.js |
| revealResult | 7142 | 14 | — | 0110-giac-2.js |
| formInsert | 7157 | 17 | — | 0110-giac-2.js |
| formCalculate | 7174 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7207 | 8 | — | 0110-giac-2.js |
| formRestore | 7215 | 8 | — | 0110-giac-2.js |
| formRemember | 7224 | 19 | — | 0110-giac-2.js |
| keepDraft | 7246 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7251 | 5 | — | 0110-giac-2.js |
| formStep | 7257 | 14 | — | 0110-giac-2.js |
| formClear | 7271 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7282 | 23 | — | 0110-giac-2.js |
| matrixCells | 7306 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7316 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7329 | 8 | — | 0110-giac-2.js |
| tableIn | 7346 | 18 | — | 0110-giac-2.js |
| splitRow | 7364 | 1 | — | 0110-giac-2.js |
| pasteValue | 7371 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7379 | 10 | — | 0110-giac-2.js |
| pastedValues | 7390 | 7 | — | 0110-giac-2.js |
| pastedCells | 7398 | 8 | — | 0110-giac-2.js |
| pasteText | 7408 | 6 | — | 0110-giac-2.js |
| clipApi | 7417 | 1 | — | 0110-giac-2.js |
| clipShow | 7420 | 4 | — | 0110-giac-2.js |
| clipLook | 7424 | 8 | — | 0110-giac-2.js |
| clipPaste | 7432 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7445 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7514 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7523 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7552 | 27 | — | 0110-giac-2.js |
| parseBlock | 7580 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7594 | 21 | — | 0110-giac-2.js |
| formPaste | 7615 | 28 | — | 0110-giac-2.js |
| splitTop | 7645 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7656 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7699 | 9 | — | 0110-giac-2.js |
| hasX | 7714 | 1 | — | 0110-giac-2.js |
| r6 | 7715 | 1 | — | 0110-giac-2.js |
| eqVars | 7716 | 4 | — | 0110-giac-2.js |
| formGraphable | 7720 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7740 | 12 | — | 0110-giac-2.js |
| around | 7752 | 1 | — | 0110-giac-2.js |
| pairText | 7753 | 1 | — | 0110-giac-2.js |
| formGraph | 7754 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7838 | 11 | — | 0120-giac-3.js |
| plotSystem | 7850 | 15 | — | 0120-giac-3.js |
| matrixRows | 7876 | 15 | — | 0120-giac-3.js |
| graphRoute | 7891 | 39 | — | 0120-giac-3.js |
| graphOf | 7930 | 23 | — | 0120-giac-3.js |
| graphLabel | 7954 | 2 | — | 0120-giac-3.js |
| plottable | 7961 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7970 | 1 | — | 0120-giac-3.js |
| beforeClose | 7972 | 4 | — | 0120-giac-3.js |
| selectBox | 7978 | 17 | — | 0120-giac-3.js |
| firstPart | 7997 | 1 | — | 0120-giac-3.js |
| referenceParts | 8011 | 1 | — | 0120-giac-3.js |
| referenceText | 8012 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8013 | 1 | — | 0120-giac-3.js |
| lineRefs | 8015 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8016 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8043 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8065 | 1 | — | 0120-giac-3.js |
| refsPut | 8067 | 22 | — | 0120-giac-3.js |
| putAns | 8095 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8106 | 1 | — | 0120-giac-3.js |
| isOwnName | 8117 | 1 | — | 0120-giac-3.js |
| ansApart | 8118 | 1 | — | 0120-giac-3.js |
| ansFixed | 8119 | 12 | — | 0120-giac-3.js |
| ansNot | 8131 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8145 | 1 | — | 0120-giac-3.js |
| hasConstant | 8178 | 4 | — | 0120-giac-3.js |
| rowValue | 8183 | 9 | — | 0120-giac-3.js |
| insertText | 8196 | 1 | — | 0120-giac-3.js |
| wrapValue | 8197 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8200 | 7 | — | 0120-giac-3.js |
| roundHowText | 8208 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8214 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8220 | 1 | — | 0120-giac-3.js |
| sureZeros | 8225 | 5 | — | 0120-giac-3.js |
| farFrom | 8231 | 8 | — | 0120-giac-3.js |
| halfUlp | 8240 | 1 | — | 0120-giac-3.js |
| keptValue | 8248 | 10 | — | 0120-giac-3.js |
| applyUnc | 8260 | 1 | — | 0120-giac-3.js |
| settlePM | 8265 | 1 | — | 0120-giac-3.js |
| settleUnc | 8270 | 23 | — | 0120-giac-3.js |
| pmRight | 8310 | 1 | — | 0120-giac-3.js |
| lossKind | 8311 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8326 | 1 | — | 0120-giac-3.js |
| lossFound | 8330 | 18 | — | 0120-giac-3.js |
| settleLoss | 8350 | 35 | — | 0120-giac-3.js |
| lossPreview | 8387 | 6 | — | 0120-giac-3.js |
| decParts | 8395 | 1 | — | 0120-giac-3.js |
| sigDigits | 8397 | 1 | — | 0120-giac-3.js |
| roundSig | 8399 | 1 | — | 0120-giac-3.js |
| decAgree | 8401 | 1 | — | 0120-giac-3.js |
| curPrecision | 8403 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8407 | 1 | — | 0120-giac-3.js |
| ansBack | 8423 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8441 | 1 | — | 0120-giac-3.js |
| bigGet | 8447 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8450 | 1 | — | 0120-giac-3.js |
| bigTried | 8451 | 1 | — | 0120-giac-3.js |
| hpGet | 8452 | 1 | — | 0120-giac-3.js |
| selUnc | 8456 | 5 | — | 0120-giac-3.js |
| lineUsable | 8462 | 1 | — | 0120-giac-3.js |
| refApprox | 8464 | 7 | — | 0120-giac-3.js |
| refineRefs | 8475 | 36 | — | 0120-giac-3.js |
| askExact | 8521 | 8 | — | 0120-giac-3.js |
| askValue | 8529 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8539 | 23 | — | 0120-giac-3.js |
| knowSure | 8564 | 26 | — | 0120-giac-3.js |
| sureRefs | 8591 | 6 | — | 0120-giac-3.js |
| lineAgain | 8602 | 1 | — | 0120-giac-3.js |
| ungrouped | 8603 | 1 | — | 0120-giac-3.js |
| bigExact | 8604 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8645 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8657 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8663 | 4 | — | 0120-giac-3.js |
| insertResult | 8668 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8707 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8716 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8718 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8724 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8725 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8733 | 1 | — | 0120-giac-3.js |
| renderHistory | 8741 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8780 | 4 | — | 0120-giac-3.js |
| drawOlder | 8784 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8799 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8803 | 12 | — | 0120-giac-3.js |
| historyItem | 8816 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8879 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8905 | 16 | — | 0120-giac-3.js |
| oneItems | 8928 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8929 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8930 | 11 | — | 0120-giac-3.js |
| oneLines | 8941 | 14 | — | 0120-giac-3.js |
| edgeFade | 8957 | 6 | — | 0120-giac-3.js |
| fadeSel | 8967 | 1 | — | 0120-giac-3.js |
| fadesIn | 8968 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8981 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8993 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9024 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9076 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9077 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9085 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9120 | 1 | — | 0120-giac-3.js |
| historyMenu | 9121 | 93 | — | 0120-giac-3.js |
| functionOfX | 9217 | 8 | — | 0120-giac-3.js |
| outerParens | 9226 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9245 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9304 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9314 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9324 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9337 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9342 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9354 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9356 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9369 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9372 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9392 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9398 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9399 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9406 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9436 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9437 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9441 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9459 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9577 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9624 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9815 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9877 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9912 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9933 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11047 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11061 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11064 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11070 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11071 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11088 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11092 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11093 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11105 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11115 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11177 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11217 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11350 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11392 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11399 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11400 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11412 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11413 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11414 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11415 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11421 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11447 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11461 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11468 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11484 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11552 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11594 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11603 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11612 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11621 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11631 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11647 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11655 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11661 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11677 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11682 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11694 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11695 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11697 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11700 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11706 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11719 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11720 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11722 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11729 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11747 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11758 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11763 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11777 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11793 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11800 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11808 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11809 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11858 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11860 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11907 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11925 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11933 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11954 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11955 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11968 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11984 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12018 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12032 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12039 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12040 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12052 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12057 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12218 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12228 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12246 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12255 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12276 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12282 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12303 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12309 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12319 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12334 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12366 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12371 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12410 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12440 | 4 | — | 0150-a-line-of-the.js |
| layers | 12444 | 17 | — | 0150-a-line-of-the.js |
| panel | 12463 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12508 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12583 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12591 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12608 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12659 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12689 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12716 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12721 | 14 | — | 0160-examples.js |
| runStarter | 12735 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12745 | 1 | — | 0160-examples.js |
| useExample | 12887 | 4 | — | 0160-examples.js |
| openExamples | 12891 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12927 | 8 | — | 0170-catalogs.js |
| readCatalog | 12935 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12989 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12997 | 7 | — | 0170-catalogs.js |
| catName | 13045 | 1 | — | 0170-catalogs.js |
| openCatalog | 13207 | 68 | — | 0170-catalogs.js |
| localName | 13280 | 8 | — | 0170-catalogs.js |
| catalogRow | 13288 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13328 | 6 | — | 0170-catalogs.js |
| argSep | 13336 | 1 | — | 0170-catalogs.js |
| syntaxText | 13337 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13348 | 4 | — | 0170-catalogs.js |
| useItem | 13352 | 5 | — | 0170-catalogs.js |
| unitText | 13395 | 5 | — | 0170-catalogs.js |
| loadSugData | 13400 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13407 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13435 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13451 | 15 | — | 0170-catalogs.js |
| unitsIn | 13468 | 14 | — | 0170-catalogs.js |
| unitNote | 13482 | 1 | — | 0170-catalogs.js |
| conversionChips | 13510 | 13 | — | 0170-catalogs.js |
| nameChips | 13525 | 40 | — | 0170-catalogs.js |
| unitCategory | 13566 | 4 | — | 0170-catalogs.js |
| showSuggest | 13570 | 11 | — | 0170-catalogs.js |
| applySuggest | 13582 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13609 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13651 | 62 | — | 0170-catalogs.js |
| argContext | 13719 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13737 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13774 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13806 | 1 | — | 0180-plot.js |
| topParts | 13808 | 12 | — | 0180-plot.js |
| topEquals | 13821 | 9 | — | 0180-plot.js |
| polarText | 13831 | 1 | — | 0180-plot.js |
| lineItems | 13833 | 28 | — | 0180-plot.js |
| equal2dKey | 13865 | 1 | — | 0180-plot.js |
| equal2dFor | 13866 | 9 | — | 0180-plot.js |
| plotItems | 13875 | 7 | — | 0180-plot.js |
| itemDefines | 13885 | 1 | — | 0180-plot.js |
| boxKind | 13900 | 1 | — | 0180-plot.js |
| tRange | 13902 | 1 | — | 0180-plot.js |
| sampleCurve | 13904 | 28 | — | 0180-plot.js |
| marchCells | 13934 | 48 | — | 0180-plot.js |
| gridAxis | 13982 | 1 | — | 0180-plot.js |
| computeImplicit | 13984 | 50 | — | 0180-plot.js |
| implicitWindow | 14035 | 8 | — | 0180-plot.js |
| shownExpr | 14046 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14058 | 1 | — | 0190-sliders.js |
| fkLetters | 14061 | 4 | — | 0190-sliders.js |
| sliderLetters | 14065 | 10 | — | 0190-sliders.js |
| withSliders | 14076 | 4 | — | 0190-sliders.js |
| sliderOf | 14083 | 9 | — | 0190-sliders.js |
| sliderSet | 14092 | 5 | — | 0190-sliders.js |
| sliderValues | 14097 | 5 | — | 0190-sliders.js |
| sliderShown | 14102 | 1 | — | 0190-sliders.js |
| sliderBox | 14105 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14233 | 22 | — | 0190-sliders.js |
| sliderGif | 14257 | 39 | — | 0190-sliders.js |
| frameWithBand | 14297 | 12 | — | 0190-sliders.js |
| closedCurve | 14311 | 6 | — | 0190-sliders.js |
| selfCrossings | 14323 | 35 | — | 0190-sliders.js |
| crossesItself | 14358 | 40 | — | 0190-sliders.js |
| polarCover | 14407 | 42 | — | 0190-sliders.js |
| overlapShare | 14449 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14489 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14520 | 1 | — | 0190-sliders.js |
| curveValue | 14521 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14542 | 23 | — | 0190-sliders.js |
| computeCurves | 14565 | 12 | — | 0190-sliders.js |
| curvesBox | 14578 | 8 | — | 0190-sliders.js |
| drawCurves | 14586 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14606 | 10 | — | 0190-sliders.js |
| openPlot | 14616 | 213 | — | 0190-sliders.js |
| openPlotWith | 14837 | 30 | — | 0190-sliders.js |
| askEngine | 14872 | 4 | — | 0190-sliders.js |
| askNumber | 14881 | 4 | — | 0190-sliders.js |
| askText | 14887 | 1 | — | 0190-sliders.js |
| withoutC | 14891 | 8 | — | 0190-sliders.js |
| applyPending | 14900 | 45 | — | 0190-sliders.js |
| compute | 14945 | 98 | — | 0190-sliders.js |
| autoView | 15043 | 50 | — | 0190-sliders.js |
| ctlRoom | 15094 | 4 | — | 0190-sliders.js |
| withoutRoom | 15099 | 5 | — | 0190-sliders.js |
| gifRoom | 15105 | 5 | — | 0190-sliders.js |
| niceStep | 15110 | 6 | — | 0190-sliders.js |
| fmt | 15117 | 7 | — | 0190-sliders.js |
| gridValues | 15126 | 8 | — | 0190-sliders.js |
| viewOk | 15135 | 4 | — | 0190-sliders.js |
| draw | 15139 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15250 | 27 | — | 0190-sliders.js |
| shortValue | 15279 | 10 | — | 0190-sliders.js |
| zoom | 15289 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15320 | 134 | — | 0190-sliders.js |
| showPoint | 15454 | 22 | — | 0190-sliders.js |
| setItems | 15477 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15509 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15557 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15558 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15563 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15579 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15583 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15584 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15599 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15628 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15638 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15663 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15724 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15730 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15732 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15736 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15747 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15758 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15768 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15794 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15812 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15836 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15848 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15857 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15860 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15862 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15870 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15890 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15913 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15921 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15923 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15937 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15963 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15965 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15971 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15986 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15994 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15996 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16016 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16039 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16045 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16052 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16074 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16105 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16111 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16121 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16153 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16173 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16175 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16185 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16203 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16211 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16218 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16235 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16247 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16260 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16262 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16267 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16273 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16274 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16276 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16277 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16284 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16294 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16302 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16354 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16359 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16367 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16382 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16414 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16483 | 65 | — | 0230-area.js |
| syncAreaBox | 16549 | 8 | — | 0230-area.js |
| setAreaOpen | 16559 | 11 | — | 0230-area.js |
| revToggled | 16572 | 11 | — | 0230-area.js |
| revFailed | 16591 | 6 | — | 0230-area.js |
| revLit | 16597 | 1 | — | 0230-area.js |
| revTo3d | 16598 | 25 | — | 0230-area.js |
| revHint | 16625 | 13 | — | 0230-area.js |
| revReady | 16640 | 7 | — | 0230-area.js |
| buildShapes | 16651 | 27 | — | 0230-area.js |
| buildShapes2d | 16678 | 1 | — | 0230-area.js |
| drawShape2d | 16681 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16693 | 23 | — | 0230-area.js |
| areaG | 16716 | 1 | — | 0230-area.js |
| areaTyped | 16720 | 1 | — | 0230-area.js |
| areaPairChanged | 16721 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16793 | 16 | — | 0230-area.js |
| findCrossings | 16813 | 44 | — | 0230-area.js |
| crossingsOver | 16860 | 12 | — | 0230-area.js |
| niceNumber | 16874 | 14 | — | 0230-area.js |
| short | 16888 | 1 | — | 0230-area.js |
| splitRoots | 16890 | 8 | — | 0230-area.js |
| computeArea | 16901 | 12 | — | 0230-area.js |
| areaNotDrawn | 16914 | 10 | — | 0230-area.js |
| areaKey | 16925 | 4 | — | 0230-area.js |
| showAreaMode | 16929 | 7 | — | 0230-area.js |
| setAreaMode | 16936 | 11 | — | 0230-area.js |
| revealArea | 16948 | 9 | — | 0230-area.js |
| computeAreaOnly | 16958 | 95 | — | 0230-area.js |
| seriesY | 17055 | 11 | — | 0230-area.js |
| drawArea | 17066 | 88 | — | 0230-area.js |
| fmtK | 17155 | 5 | — | 0230-area.js |
| revState | 17161 | 4 | — | 0230-area.js |
| revUndoable | 17165 | 12 | — | 0230-area.js |
| revRestore | 17177 | 7 | — | 0230-area.js |
| revOpen | 17185 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17204 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17205 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17207 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17212 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17224 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17227 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17240 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17255 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17304 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17311 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17318 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17329 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17352 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17373 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17387 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17397 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17401 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17456 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17458 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17604 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17631 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17722 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17868 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17900 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17913 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17929 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17930 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17932 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17944 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17957 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17964 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17968 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17979 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18185 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18202 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18368 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18386 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18389 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18413 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18433 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18440 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18465 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18478 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18544 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18657 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18692 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18705 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18735 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18757 | 1 | — | 0260-volume.js |
| shapeTo3d | 18759 | 7 | — | 0260-volume.js |
| buildVolume3d | 18766 | 146 | — | 0260-volume.js |
| volumeAuto | 18914 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18926 | 7 | — | 0260-volume.js |
| drawSphere | 18935 | 26 | — | 0260-volume.js |
| clearVolume | 18962 | 8 | — | 0260-volume.js |
| setVolumeShade | 18972 | 15 | — | 0260-volume.js |
| solidNow | 18995 | 7 | — | 0260-volume.js |
| showSolidValues | 19002 | 17 | — | 0260-volume.js |
| solidRefresh | 19020 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19025 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19032 | 30 | — | 0260-volume.js |
| volumeSetup | 19063 | 10 | — | 0260-volume.js |
| realRegion | 19083 | 10 | — | 0260-volume.js |
| findRealRegion | 19093 | 58 | — | 0260-volume.js |
| signChanges | 19152 | 9 | — | 0260-volume.js |
| polar | 19161 | 1 | — | 0260-volume.js |
| regionExpr | 19164 | 6 | — | 0260-volume.js |
| regionNumeric | 19172 | 10 | — | 0260-volume.js |
| regionDigits | 19183 | 1 | — | 0260-volume.js |
| regionExact | 19189 | 1 | — | 0260-volume.js |
| regionIntegral | 19192 | 8 | — | 0260-volume.js |
| aboutValue | 19201 | 1 | — | 0260-volume.js |
| computeVolume | 19204 | 32 | — | 0260-volume.js |
| encOffer | 19239 | 9 | — | 0260-volume.js |
| computeSurface | 19250 | 71 | — | 0260-volume.js |
| encD | 19344 | 1 | — | 0260-volume.js |
| encGrid | 19346 | 5 | — | 0260-volume.js |
| encParts | 19352 | 22 | — | 0260-volume.js |
| encEdge | 19376 | 14 | — | 0260-volume.js |
| nearSimples | 19391 | 12 | — | 0260-volume.js |
| nearSimple | 19403 | 1 | — | 0260-volume.js |
| shiftSq | 19405 | 1 | — | 0260-volume.js |
| encValues | 19407 | 1 | — | 0260-volume.js |
| encRound | 19409 | 39 | — | 0260-volume.js |
| encRect | 19450 | 33 | — | 0260-volume.js |
| encSum | 19485 | 28 | — | 0260-volume.js |
| encNumeric | 19515 | 6 | — | 0260-volume.js |
| encText | 19522 | 12 | — | 0260-volume.js |
| encExpr | 19536 | 13 | — | 0260-volume.js |
| encIntegral | 19551 | 20 | — | 0260-volume.js |
| encRegion | 19574 | 34 | — | 0260-volume.js |
| computeEnclosed | 19609 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19699 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19700 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19713 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19725 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19746 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19748 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19848 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19921 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19938 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19938 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19940 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19948 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19963 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19971 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19977 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20012 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20022 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20034 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20118 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20124 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20133 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20212 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20214 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20223 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20248 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20279 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20345 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20365 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20378 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20389 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20390 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20396 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20454 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20455 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20455 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20456 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20457 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20458 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20459 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20496 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20510 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20511 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20517 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20541 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20550 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20585 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20592 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20595 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20602 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20620 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20627 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20655 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20662 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20667 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20668 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20858 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20871 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20921 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20929 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20945 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20979 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20997 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20998 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21005 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21011 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21023 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21028 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21043 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21062 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21083 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21133 | 10 | — | 0290-3d-plot-1.js |
| labText | 21144 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21147 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21148 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21159 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21174 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21179 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21198 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21213 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21242 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21244 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21246 | 1 | — | 0290-3d-plot-1.js |
| digits | 21248 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21258 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21262 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21269 | 29 | — | 0290-3d-plot-1.js |
| digText | 21299 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21308 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21310 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21312 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21316 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21328 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21408 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21417 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21433 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21440 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21613 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21640 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21669 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21690 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21702 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21715 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21728 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21786 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21789 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21818 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21896 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21927 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21968 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22013 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22020 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22026 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22035 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22040 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22046 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22047 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22048 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22052 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22053 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22054 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22062 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22114 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22138 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22195 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22225 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22258 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22282 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22289 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22348 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22355 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22566 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22585 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22628 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22631 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22632 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22634 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22638 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22644 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22759 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22808 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22828 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22963 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22976 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23033 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23154 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23319 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23362 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23563 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23584 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23586 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23597 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23616 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23647 | 1 | — | 0310-3d-plot-3.js |
| pp | 23649 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23652 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23659 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23669 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23676 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23714 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23754 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23762 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23769 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23799 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23801 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23808 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23825 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23839 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23914 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24029 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24099 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24128 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24181 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24206 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24265 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24277 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24529 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24533 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25320 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25333 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25354 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25385 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25605 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25606 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25608 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25617 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25618 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25620 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25623 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25624 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25630 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25641 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25642 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25655 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25688 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25702 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25722 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25745 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25769 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25789 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25806 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25811 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25817 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25831 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25832 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25849 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25875 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25886 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25910 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25923 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25950 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26493 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26499 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26501 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26520 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26578 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26582 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26588 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26596 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26609 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26814 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26876 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26879 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26882 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26883 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26884 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26910 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26917 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26929 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26938 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26958 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26981 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26987 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26991 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27010 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27048 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27092 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27126 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27128 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27129 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27135 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27137 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27149 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27162 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27174 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27185 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27204 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27217 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27239 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27246 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27258 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27263 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27308 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27336 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27351 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27399 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27622 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27647 | 14 | — | 0380-user-definitions.js |
| noteNames | 27662 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27681 | 8 | — | 0380-user-definitions.js |
| noArgument | 27690 | 1 | — | 0380-user-definitions.js |
| savedForm | 27692 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27697 | 30 | — | 0380-user-definitions.js |
| renameDef | 27731 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27742 | 5 | — | 0380-user-definitions.js |
| defsNow | 27748 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27754 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27770 | 1 | — | 0380-user-definitions.js |
| openDefs | 27771 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27926 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27934 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27953 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27981 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27991 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27992 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28001 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28012 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28022 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28066 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28087 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28099 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28112 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28125 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28126 | 28 | — | 0400-history-search-selection.js |
| selKey | 28159 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28160 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28184 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28209 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28217 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28246 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28254 | 12 | — | 0400-history-search-selection.js |
| selMore | 28266 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28339 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28344 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28356 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28357 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28373 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28382 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28412 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28426 | 7 | — | 0410-memory-keys.js |
| showMemory | 28433 | 10 | — | 0410-memory-keys.js |
| memOp | 28449 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28468 | 1 | — | 0410-memory-keys.js |
| memRecall | 28477 | 3 | — | 0410-memory-keys.js |
| memAdd | 28482 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28552 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28558 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28575 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28580 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28597 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28607 | 5 | — | 0420-what-is-new.js |
| CARDS | 28614 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28622 | 5 | — | 0420-what-is-new.js |
| closeNews | 28629 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28630 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28674 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28697 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28698 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28701 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28712 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28714 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28743 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28753 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28758 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28767 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28817 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28819 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28835 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28845 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28855 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28863 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28865 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28886 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28908 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28926 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28935 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28952 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28955 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28961 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28970 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28980 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28991 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29016 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29020 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29027 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29048 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29049 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29063 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29069 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29075 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29090 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29194 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29201 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29229 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29235 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29244 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29251 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29258 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29260 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29266 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29271 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29276 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29277 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29278 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29287 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29292 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29303 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29310 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29334 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29337 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29354 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29385 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29392 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29395 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29398 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29402 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29413 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29432 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29654 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29672 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29674 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29682 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29686 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29693 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29702 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29709 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29716 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29744 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29745 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29749 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29761 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29775 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29837 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29870 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29957 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29970 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30007 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30009 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30011 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30014 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30021 | 1 | — | 0440-everyday-calculations.js |
| grown | 30024 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30026 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30105 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30107 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30146 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30153 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30155 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30156 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30158 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30158 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30160 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30162 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30165 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30169 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30169 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30171 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30172 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30173 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30175 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30177 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30190 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30194 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30195 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30199 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30258 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30268 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30278 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30376 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30450 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30499 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30576 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30620 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30630 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30690 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30697 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30699 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30719 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30720 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30721 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30723 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30726 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30727 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30773 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30788 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30792 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30798 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30804 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30851 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30867 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30869 | 5 | — | 0460-statistics-1.js |
| statNum | 30875 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30890 | 5 | — | 0460-statistics-1.js |
| statVal | 30899 | 4 | — | 0460-statistics-1.js |
| statPlain | 30911 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30922 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30934 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30946 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30959 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30966 | 4 | — | 0460-statistics-1.js |
| statMedian | 30976 | 1 | — | 0460-statistics-1.js |
| statSum | 30980 | 5 | — | 0460-statistics-1.js |
| statOne | 30986 | 17 | — | 0460-statistics-1.js |
| allSame | 31006 | 1 | — | 0460-statistics-1.js |
| statLine | 31009 | 17 | — | 0460-statistics-1.js |
| statR2 | 31028 | 10 | — | 0460-statistics-1.js |
| statModels | 31039 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31159 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31173 | 1 | — | 0460-statistics-1.js |
| notePut | 31174 | 1 | — | 0460-statistics-1.js |
| noteSum | 31175 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31176 | 21 | — | 0460-statistics-1.js |
| slipKey | 31225 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31227 | 155 | — | 0460-statistics-1.js |
| importDecode | 31397 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31415 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31436 | 7 | — | 0460-statistics-1.js |
| importParse | 31444 | 33 | — | 0460-statistics-1.js |
| importFailText | 31477 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31488 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31503 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31579 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31603 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31609 | 2 | — | 0460-statistics-1.js |
| noteWord | 31613 | 1 | — | 0460-statistics-1.js |
| noteUses | 31615 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31629 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32323 | 9 | — | 0470-statistics-2.js |
| DISTS | 32333 | 7 | — | 0470-statistics-2.js |
| distCheck | 32342 | 7 | — | 0470-statistics-2.js |
| distPdf | 32350 | 14 | — | 0470-statistics-2.js |
| distMoments | 32385 | 7 | — | 0470-statistics-2.js |
| distRange | 32392 | 8 | — | 0470-statistics-2.js |
| distExpr | 32406 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32423 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32466 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32494 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32510 | 8 | — | 0470-statistics-2.js |
| tickNum | 32518 | 1 | — | 0470-statistics-2.js |
| binStep | 32522 | 10 | — | 0470-statistics-2.js |
| statPoly | 32533 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32554 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32556 | 1 | — | 0470-statistics-2.js |
| statsNow | 32562 | 1 | — | 0470-statistics-2.js |
| statsWith | 32569 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32581 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32604 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32618 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33368 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33372 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33373 | 1 | — | 0470-statistics-2.js |
| unitKind | 33384 | 1 | — | 0470-statistics-2.js |
| convUnits | 33387 | 1 | — | 0470-statistics-2.js |
| unitShort | 33389 | 1 | — | 0470-statistics-2.js |
| unitName | 33391 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33393 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33394 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33396 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33398 | 4 | — | 0470-statistics-2.js |
| plainText | 33408 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33410 | 6 | — | 0470-statistics-2.js |
| currencySign | 33417 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33422 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33424 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33427 | 1 | — | 0470-statistics-2.js |
| unitParts | 33429 | 12 | — | 0470-statistics-2.js |
| unitFind | 33442 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33456 | 33 | — | 0470-statistics-2.js |
| openConverter | 33491 | 5 | — | 0470-statistics-2.js |
| convertPane | 33503 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33510 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33964 | 1 | — | 0480-tools-1.js |
| toolMatches | 33965 | 6 | — | 0480-tools-1.js |
| toolTexts | 33976 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33989 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33998 | 4 | — | 0480-tools-1.js |
| toolMoment | 34007 | 1 | — | 0480-tools-1.js |
| toolCopy | 34008 | 1 | — | 0480-tools-1.js |
| toolKeep | 34009 | 1 | — | 0480-tools-1.js |
| toolMemo | 34011 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34012 | 1 | — | 0480-tools-1.js |
| itApi | 34013 | 8 | — | 0480-tools-1.js |
| loadCAD | 34022 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34028 | 4 | — | 0480-tools-1.js |
| cadApi | 34032 | 12 | — | 0480-tools-1.js |
| openCAD | 34044 | 4 | — | 0480-tools-1.js |
| pickCad | 34050 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34075 | 8 | — | 0480-tools-1.js |
| cadArrived | 34083 | 26 | — | 0480-tools-1.js |
| loadAR | 34110 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34113 | 4 | — | 0480-tools-1.js |
| arApi | 34119 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34126 | 3 | — | 0480-tools-1.js |
| loadTech | 34132 | 4 | — | 0480-tools-1.js |
| jsonOf | 34136 | 1 | — | 0480-tools-1.js |
| techApi | 34137 | 23 | — | 0480-tools-1.js |
| openTech | 34160 | 3 | — | 0480-tools-1.js |
| openToolLine | 34164 | 1 | — | 0480-tools-1.js |
| itKindOf | 34169 | 17 | — | 0480-tools-1.js |
| itWork | 34186 | 4 | — | 0480-tools-1.js |
| itPreview | 34191 | 8 | — | 0480-tools-1.js |
| itCommit | 34200 | 13 | — | 0480-tools-1.js |
| updateItBand | 34216 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34232 | 3 | — | 0480-tools-1.js |
| useTool | 34235 | 11 | — | 0480-tools-1.js |
| toolRow | 34246 | 5 | — | 0480-tools-1.js |
| openTools | 34251 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34317 | 2 | — | 0480-tools-1.js |
| PV | 34320 | 23 | — | 0480-tools-1.js |
| PHYS | 34345 | 146 | — | 0480-tools-1.js |
| sigDigits | 34492 | 8 | — | 0480-tools-1.js |
| sigRound | 34504 | 16 | — | 0480-tools-1.js |
| unitShow | 34521 | 1 | — | 0480-tools-1.js |
| supNum | 34522 | 1 | — | 0480-tools-1.js |
| unitDim | 34525 | 8 | — | 0480-tools-1.js |
| closedExpr | 34536 | 1 | — | 0480-tools-1.js |
| physValue | 34537 | 16 | — | 0480-tools-1.js |
| physParse | 34554 | 6 | — | 0480-tools-1.js |
| physAsk | 34573 | 1 | — | 0480-tools-1.js |
| physGate | 34575 | 21 | — | 0480-tools-1.js |
| physSolve | 34596 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34648 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34845 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34846 | 1 | — | 0480-tools-1.js |
| prRng | 34849 | 5 | — | 0480-tools-1.js |
| prGcd | 34854 | 1 | — | 0480-tools-1.js |
| prQ | 34855 | 1 | — | 0480-tools-1.js |
| prQtext | 34856 | 1 | — | 0480-tools-1.js |
| prPoly | 34859 | 9 | — | 0480-tools-1.js |
| prMake | 34869 | 75 | — | 0480-tools-1.js |
| prSteps | 34945 | 1 | — | 0480-tools-1.js |
| prAsk | 34946 | 6 | — | 0480-tools-1.js |
| prAnswer | 34953 | 8 | — | 0480-tools-1.js |
| prParts | 34962 | 7 | — | 0480-tools-1.js |
| prJudge | 34970 | 23 | — | 0480-tools-1.js |
| prHint | 34994 | 11 | — | 0480-tools-1.js |
| prRedo | 35005 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35006 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35007 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35011 | 2 | — | 0480-tools-1.js |
| prIsIT | 35013 | 1 | — | 0480-tools-1.js |
| prSub | 35014 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35015 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35016 | 76 | — | 0480-tools-1.js |
| prAskIT | 35092 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35118 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35130 | 18 | — | 0480-tools-1.js |
| prHintIT | 35149 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35177 | 32 | — | 0480-tools-1.js |
| itGoName | 35325 | 6 | — | 0490-tools-2.js |
| itGo | 35331 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35336 | 23 | — | 0490-tools-2.js |
| openITIndex | 35359 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35373 | 13 | — | 0490-tools-2.js |
| prPrint | 35386 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35396 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35506 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35590 | 1 | — | 0490-tools-2.js |
| cardOf | 35599 | 1 | — | 0490-tools-2.js |
| levelName | 35600 | 1 | — | 0490-tools-2.js |
| openLearn | 35601 | 30 | — | 0490-tools-2.js |
| cardGraph | 35632 | 37 | — | 0490-tools-2.js |
| cardExample | 35673 | 18 | — | 0490-tools-2.js |
| cardSection | 35691 | 1 | — | 0490-tools-2.js |
| symLearned | 35708 | 1 | — | 0490-tools-2.js |
| symDictInto | 35709 | 25 | — | 0490-tools-2.js |
| symExample | 35738 | 7 | — | 0490-tools-2.js |
| symSlider | 35746 | 28 | — | 0490-tools-2.js |
| openSymCard | 35775 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35802 | 33 | — | 0490-tools-2.js |
| openCard | 35836 | 34 | — | 0490-tools-2.js |
| autoArgs | 35871 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35872 | 27 | — | 0490-tools-2.js |
| keyWhere | 35903 | 8 | — | 0490-tools-2.js |
| howShown | 35911 | 1 | — | 0490-tools-2.js |
| howGo | 35912 | 1 | — | 0490-tools-2.js |
| howRow | 35913 | 9 | — | 0490-tools-2.js |
| cardForLine | 35923 | 24 | — | 0490-tools-2.js |
| cardKeys | 35948 | 1 | — | 0490-tools-2.js |
| cardHow | 35953 | 7 | — | 0490-tools-2.js |
| lsE | 35961 | 1 | — | 0490-tools-2.js |
| lsS | 35962 | 1 | — | 0490-tools-2.js |
| ownText | 35964 | 1 | — | 0490-tools-2.js |
| lessonFill | 35975 | 10 | — | 0490-tools-2.js |
| prHow | 35987 | 1 | — | 0490-tools-2.js |
| unitSheet | 35990 | 10 | — | 0490-tools-2.js |
| newestLine | 36003 | 1 | — | 0490-tools-2.js |
| openToolId | 36004 | 1 | — | 0490-tools-2.js |
| open3dTry | 36005 | 7 | — | 0490-tools-2.js |
| needLine | 36012 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36013 | 36 | — | 0490-tools-2.js |
| openAppCard | 36049 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36068 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36073 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36081 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36093 | 8 | — | 0500-lists.js |
| openLists | 36101 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36125 | 2 | — | 0510-result-actions.js |
| copyActs | 36127 | 1 | — | 0510-result-actions.js |
| valueSheet | 36128 | 6 | — | 0510-result-actions.js |
| resultSheet | 36142 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36155 | 7 | — | 0510-result-actions.js |
| keepResult | 36170 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36180 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36353 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36561 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36604 | 1 | — | 0520-settings.js |
| updateChips | 36605 | 12 | — | 0520-settings.js |
| fitBar | 36625 | 6 | — | 0520-settings.js |
| fitEntry | 36650 | 27 | — | 0520-settings.js |
| fieldInSight | 36679 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36689 | 10 | — | 0520-settings.js |
| precisionOther | 36700 | 6 | — | 0520-settings.js |
| cycle | 36706 | 7 | — | 0520-settings.js |
| quickNow | 36717 | 1 | — | 0520-settings.js |
| quickSheet | 36718 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36740 | 6 | — | 0520-settings.js |
| saveSettings | 36751 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36769 | 5 | — | 0530-about.js |
| shareApp | 36775 | 6 | — | 0530-about.js |
| sendFeedback | 36783 | 9 | — | 0530-about.js |
| openAbout | 36792 | 51 | — | 0530-about.js |
| loadLicenses | 36844 | 10 | — | 0530-about.js |
| openLicenses | 36854 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36883 | 1 | — | 0540-pro.js |
| proPrompt | 36889 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36926 | 5 | — | 0540-pro.js |
| openTerms | 36934 | 1 | — | 0540-pro.js |
| cautionLine | 36940 | 4 | — | 0540-pro.js |
| joinSentences | 36945 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36950 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36962 | 1 | — | 0540-pro.js |
| PRO_LINE | 36964 | 24 | — | 0540-pro.js |
| PRO_INFO | 36989 | 32 | — | 0540-pro.js |
| proFeatures | 37025 | 7 | — | 0540-pro.js |
| proIco | 37055 | 6 | — | 0540-pro.js |
| freeFeatures | 37062 | 6 | — | 0540-pro.js |
| openPro | 37068 | 7 | — | 0540-pro.js |
| proStrip | 37079 | 18 | — | 0540-pro.js |
| fillPro | 37097 | 78 | — | 0540-pro.js |
| buyPro | 37175 | 4 | — | 0540-pro.js |
| restorePro | 37179 | 5 | — | 0540-pro.js |
| proChanged | 37185 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37201 | 30 | — | 0550-export.js |
| plainNumber | 37236 | 4 | — | 0550-export.js |
| clearHistImport | 37248 | 4 | histImport | 0550-export.js |
| importHistory | 37252 | 6 | histImport | 0550-export.js |
| csvContext | 37273 | 6 | — | 0550-export.js |
| readContext | 37279 | 13 | — | 0550-export.js |
| mapSnapshot | 37292 | 1 | — | 0550-export.js |
| fitFormOk | 37297 | 1 | — | 0550-export.js |
| histArith | 37298 | 1 | — | 0550-export.js |
| histValueOk | 37299 | 1 | — | 0550-export.js |
| saysExact | 37302 | 1 | — | 0550-export.js |
| keptValueOk | 37303 | 1 | — | 0550-export.js |
| histDec | 37311 | 1 | — | 0550-export.js |
| histKindCell | 37319 | 1 | — | 0550-export.js |
| histValueCell | 37327 | 1 | — | 0550-export.js |
| histSolFits | 37330 | 9 | — | 0550-export.js |
| histValueFits | 37342 | 21 | — | 0550-export.js |
| histToolFromFile | 37367 | 15 | — | 0550-export.js |
| exprForm | 37386 | 1 | — | 0550-export.js |
| histKeyExpr | 37387 | 1 | — | 0550-export.js |
| histFromComma | 37389 | 7 | — | 0550-export.js |
| histFromFile | 37400 | 6 | — | 0550-export.js |
| histExprFromFile | 37409 | 4 | — | 0550-export.js |
| histMinute | 37415 | 1 | — | 0550-export.js |
| histFileSame | 37428 | 23 | — | 0550-export.js |
| histAnswerKey | 37454 | 6 | — | 0550-export.js |
| histSameLine | 37463 | 2 | — | 0550-export.js |
| renumberRead | 37469 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37484 | 6 | — | 0550-export.js |
| parseHistoryFile | 37491 | 94 | — | 0550-export.js |
| histCsvKey | 37610 | 1 | — | 0550-export.js |
| readHistoryFile | 37619 | 85 | histPinned | 0550-export.js |
| historyFileText | 37708 | 1 | — | 0550-export.js |
| exportHistory | 37711 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37742 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37747 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37755 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37765 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37771 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37780 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37798 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37828 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37851 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37858 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37895 | 7 | — | 0570-back-pause.js |
| resetKeys | 37906 | 5 | — | 0570-back-pause.js |
| resetSheet | 37911 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37936 | 12 | — | 0570-back-pause.js |
| undoReady | 37950 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37954 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37956 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37959 | 7 | — | 0570-back-pause.js |
| resetAll | 37966 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37996 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38005 | 23 | — | 0570-back-pause.js |
| defsOf | 38028 | 1 | — | 0570-back-pause.js |
| namesGone | 38030 | 10 | — | 0570-back-pause.js |
| putBackLater | 38043 | 7 | — | 0570-back-pause.js |
| lostSheet | 38052 | 10 | — | 0570-back-pause.js |
| resetUndo | 38062 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38123 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38132 | 4 | — | 0570-back-pause.js |
| plainObj | 38136 | 1 | — | 0570-back-pause.js |
| keptInner | 38138 | 1 | — | 0570-back-pause.js |
| nameOk | 38140 | 1 | — | 0570-back-pause.js |
| textOk | 38141 | 1 | — | 0570-back-pause.js |
| defVarOk | 38142 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38143 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38146 | 2 | — | 0570-back-pause.js |
| backupValue | 38149 | 57 | — | 0570-back-pause.js |
| backupCheck | 38209 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38258 | 4 | — | 0570-back-pause.js |
| utf8Size | 38283 | 10 | — | 0570-back-pause.js |
| megabytes | 38293 | 1 | — | 0570-back-pause.js |
| groupedInt | 38294 | 1 | — | 0570-back-pause.js |
| backupOver | 38296 | 35 | — | 0570-back-pause.js |
| backupData | 38332 | 24 | — | 0570-back-pause.js |
| backupExport | 38356 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38393 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38407 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38425 | 13 | — | 0570-back-pause.js |
| backupArrived | 38439 | 7 | — | 0570-back-pause.js |
| backupSheet | 38447 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38477 | 1 | — | 0570-back-pause.js |
| defineEach | 38479 | 13 | — | 0570-back-pause.js |
| backupApply | 38492 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38543 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38544 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38577 | 3 | — | 0580-boot.js |
| activeSkin | 38580 | 1 | — | 0580-boot.js |
| skinFace | 38582 | 6 | — | 0580-boot.js |
| openSettingAt | 38589 | 8 | — | 0580-boot.js |
| openThemes | 38598 | 5 | — | 0580-boot.js |
| closeSkinTip | 38608 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38609 | 21 | skinTip | 0580-boot.js |
| tellBars | 38633 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38643 | 7 | — | 0580-boot.js |
| addKeyHint | 38651 | 4 | — | 0580-boot.js |
| syncKeyHints | 38655 | 6 | — | 0580-boot.js |
| fitKeyHints | 38663 | 13 | — | 0580-boot.js |
| applyTheme | 38677 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38708 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38733 | 19 | — | 0580-boot.js |
| chooseLanguage | 38755 | 5 | — | 0580-boot.js |
| langAutoLabel | 38761 | 5 | — | 0580-boot.js |
| langAutoNote | 38766 | 1 | — | 0580-boot.js |
| setLanguage | 38767 | 25 | — | 0580-boot.js |
| boot | 38816 | 29 | — | 0580-boot.js |
| startupMark | 38850 | 8 | — | 0580-boot.js |
| startEngine | 38858 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
