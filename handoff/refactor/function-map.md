# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,572、ページの関数の一番上の関数 1,755、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24306 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32336 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31363 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25722 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5535 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24050 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33223 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29179 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27164 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14401 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36010 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17758 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26377 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23135 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9421 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34314 | 189 | tools | 0480-tools-1.js |
| build3d | 20443 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22128 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21213 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17981 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22927 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11842 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30963 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27533 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17237 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34053 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17501 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18545 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4964 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15104 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12011 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1832 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2827 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29416 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1654 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11163 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1839 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2332 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27714 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8537 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2794 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27827 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31236 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1836 | 57 | 2 | keepLine, releaseKept |
| histSel | 1814 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1841 | 8 | 2 | liveCell, liveCellOff |
| page | 2123 | 7 | 2 | setPage, settingsChanged |
| sugData | 13153 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1816 | 5 | 2 | memAdd, memOp |
| backupTip | 38199 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1814 | 4 | 2 | closeNews, showNews |
| fromBand | 1842 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5464 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5464 | 3 | 2 | commit, commitWork |
| skinTip | 38264 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1814 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1841 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1912 | 2 | 2 | autoFold, foldKeys |
| refitT | 827 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 908 | 1 | 2 | openSettings, saveSettings |
| livePending | 1840 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5464 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12500 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13153 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36902 | 1 | 2 | clearHistImport, importHistory |
| S | 876 | 81 | 1 | openSettings |
| NF | 940 | 44 | 1 | applyNumFmt |
| commaMode | 940 | 33 | 1 | applyNumFmt |
| engineReady | 3540 | 11 | 1 | startEngine |
| ansNos | 1672 | 10 | 1 | setAnsNos |
| PRO | 1217 | 6 | 1 | proChanged |
| keysFolded | 2376 | 6 | 1 | foldKeys |
| rpnKeys | 2287 | 5 | 1 | buildKeypad |
| dualKeys | 2332 | 5 | 1 | applyDualKeys |
| histTouching | 1855 | 4 | 1 | histTouchEnd |
| digitsSeen | 28605 | 4 | 1 | digitsMark |
| histReveal | 1845 | 3 | 1 | revealHistLine |
| pinch | 1972 | 3 | 1 | bindPinch |
| engineName | 36416 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1840 | 2 | 1 | showPreview |
| progEl | 2504 | 2 | 1 | progBand |
| rpnEl | 2704 | 2 | 1 | rpnPaint |
| previewTimer | 3540 | 2 | 1 | exprChanged |
| busyTimer | 5464 | 2 | 1 | commitWork |
| flashTimer | 5829 | 2 | 1 | flashRecorded |
| iRad | 15510 | 2 | 1 | computeCurveSolid |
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
| textMax | 805 | 1 | — | 0040-settings.js |
| clampText | 806 | 1 | — | 0040-settings.js |
| textFactor | 807 | 1 | — | 0040-settings.js |
| textScale | 808 | 1 | — | 0040-settings.js |
| histScale | 809 | 1 | — | 0040-settings.js |
| wrapMode | 817 | 1 | — | 0040-settings.js |
| wrapChars | 818 | 1 | — | 0040-settings.js |
| applyWrap | 819 | 5 | — | 0040-settings.js |
| applyTextSize | 828 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 844 | 5 | refitT | 0040-settings.js |
| setTextFactor | 851 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 922 | 4 | — | 0050-number-format.js |
| localeFormat | 929 | 11 | — | 0050-number-format.js |
| groupLike | 947 | 14 | — | 0050-number-format.js |
| applyNumFmt | 962 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 994 | 14 | — | 0050-number-format.js |
| isDigit | 1008 | 1 | — | 0050-number-format.js |
| ungroupDots | 1014 | 5 | — | 0050-number-format.js |
| unApart | 1022 | 1 | — | 0050-number-format.js |
| toInternal | 1023 | 12 | — | 0050-number-format.js |
| basedPoint | 1036 | 1 | — | 0050-number-format.js |
| toDisplay | 1041 | 1 | — | 0050-number-format.js |
| answerDisplay | 1043 | 1 | — | 0050-number-format.js |
| withSigns | 1044 | 7 | — | 0050-number-format.js |
| displayed | 1051 | 8 | — | 0050-number-format.js |
| mathSource | 1076 | 13 | — | 0050-number-format.js |
| commaMath | 1090 | 17 | — | 0050-number-format.js |
| decSign | 1108 | 1 | — | 0050-number-format.js |
| digitSpaces | 1120 | 27 | — | 0050-number-format.js |
| groupedRun | 1150 | 11 | — | 0050-number-format.js |
| barsProblem | 1164 | 5 | — | 0050-number-format.js |
| formatProblem | 1170 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1218 | 8 | — | 0060-pro.js |
| proOffered | 1226 | 1 | — | 0060-pro.js |
| hasPro | 1227 | 1 | — | 0060-pro.js |
| proGate | 1298 | 6 | — | 0060-pro.js |
| maxPrecision | 1304 | 1 | — | 0060-pro.js |
| try3dLeft | 1314 | 4 | — | 0060-pro.js |
| can3d | 1318 | 1 | — | 0060-pro.js |
| may3d | 1320 | 1 | — | 0060-pro.js |
| open3dOk | 1322 | 6 | — | 0060-pro.js |
| startTry3d | 1328 | 6 | — | 0060-pro.js |
| endTry3d | 1335 | 7 | — | 0060-pro.js |
| showTry3d | 1342 | 1 | — | 0060-pro.js |
| trycadLeft | 1347 | 1 | — | 0060-pro.js |
| trycadMark | 1351 | 1 | — | 0060-pro.js |
| trycadWasOn | 1352 | 1 | — | 0060-pro.js |
| cadOk | 1353 | 12 | — | 0060-pro.js |
| endTrycad | 1365 | 6 | — | 0060-pro.js |
| left3d | 1373 | 6 | — | 0060-pro.js |
| reviewApi | 1403 | 4 | — | 0060-pro.js |
| reviewRec | 1407 | 1 | — | 0060-pro.js |
| installTime | 1415 | 6 | — | 0060-pro.js |
| reviewWhy | 1422 | 22 | — | 0060-pro.js |
| reviewMoment | 1445 | 6 | — | 0060-pro.js |
| askReview | 1451 | 6 | — | 0060-pro.js |
| reviewNote | 1457 | 1 | — | 0060-pro.js |
| noteUse | 1463 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1468 | 9 | — | 0060-pro.js |
| reviewDone | 1478 | 7 | — | 0060-pro.js |
| decimalsOnly | 1492 | 1 | — | 0060-pro.js |
| optsFor | 1493 | 4 | — | 0060-pro.js |
| addNotes | 1500 | 4 | — | 0060-pro.js |
| exactBeside | 1507 | 4 | — | 0060-pro.js |
| plainerForms | 1511 | 18 | — | 0060-pro.js |
| engineOpts | 1529 | 7 | — | 0060-pro.js |
| timeLimit | 1559 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1577 | 14 | — | 0070-history.js |
| histLineCheck | 1619 | 16 | — | 0070-history.js |
| validAnsNo | 1635 | 1 | — | 0070-history.js |
| histNoOf | 1653 | 1 | — | 0070-history.js |
| numberLines | 1656 | 6 | histNo | 0070-history.js |
| ansSkip | 1671 | 1 | — | 0070-history.js |
| setAnsNos | 1680 | 4 | ansNos | 0070-history.js |
| ansOf | 1686 | 13 | — | 0070-history.js |
| ansFollowHistory | 1701 | 9 | — | 0070-history.js |
| ansOfNow | 1711 | 7 | — | 0070-history.js |
| keepAsAns | 1720 | 15 | — | 0070-history.js |
| ansAgain | 1735 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1758 | 6 | — | 0070-history.js |
| ansNowAt | 1765 | 6 | — | 0070-history.js |
| toAsk | 1786 | 1 | — | 0070-history.js |
| askUses | 1787 | 16 | — | 0070-history.js |
| saveHistoryNow | 1804 | 1 | — | 0070-history.js |
| trimHistory | 1807 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1866 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1872 | 1 | — | 0080-elements-1.js |
| histUser | 1873 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1874 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1900 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1915 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1926 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1948 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1954 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1973 | 1 | — | 0080-elements-1.js |
| pinchApply | 1976 | 9 | — | 0080-elements-1.js |
| freezeLong | 1989 | 9 | — | 0080-elements-1.js |
| thawLong | 1998 | 1 | — | 0080-elements-1.js |
| bindPinch | 1999 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2109 | 1 | — | 0080-elements-1.js |
| makeKey | 2148 | 46 | — | 0080-elements-1.js |
| bindPress | 2197 | 25 | — | 0080-elements-1.js |
| openVarPop | 2225 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2237 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2243 | 1 | — | 0080-elements-1.js |
| symPage | 2247 | 23 | — | 0080-elements-1.js |
| symFields | 2271 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2288 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2334 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2357 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2358 | 12 | — | 0080-elements-1.js |
| foldKeys | 2377 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2393 | 35 | — | 0080-elements-1.js |
| setPage | 2428 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2441 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2454 | 9 | — | 0080-elements-1.js |
| progOn | 2474 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2475 | 4 | — | 0080-elements-1.js |
| progType | 2480 | 7 | — | 0080-elements-1.js |
| progInt | 2488 | 5 | — | 0080-elements-1.js |
| progParts | 2493 | 11 | — | 0080-elements-1.js |
| progBand | 2505 | 10 | progEl | 0080-elements-1.js |
| progSave | 2515 | 1 | — | 0080-elements-1.js |
| rpnClean | 2531 | 10 | — | 0080-elements-1.js |
| rpnItem | 2542 | 8 | — | 0080-elements-1.js |
| rpnLine | 2551 | 1 | — | 0080-elements-1.js |
| rpnFill | 2553 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2560 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2567 | 1 | — | 0080-elements-1.js |
| rpnSave | 2569 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2570 | 1 | — | 0080-elements-1.js |
| rpnKey | 2574 | 7 | — | 0080-elements-1.js |
| rpnArg | 2584 | 14 | — | 0080-elements-1.js |
| rpnWork | 2601 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2611 | 1 | — | 0080-elements-1.js |
| rpnTake | 2612 | 16 | — | 0080-elements-1.js |
| rpnOp | 2628 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2653 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2664 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2675 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2681 | 7 | — | 0080-elements-1.js |
| rpnShown | 2692 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2705 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2734 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2737 | 6 | — | 0080-elements-1.js |
| progRefresh | 2744 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2749 | 37 | — | 0080-elements-1.js |
| offerUndo | 2795 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2800 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2818 | 6 | — | 0080-elements-1.js |
| nfOpts | 2828 | 1 | — | 0080-elements-1.js |
| tgt | 2832 | 1 | — | 0080-elements-1.js |
| boxed | 2832 | 1 | — | 0080-elements-1.js |
| targetChanged | 2835 | 1 | — | 0080-elements-1.js |
| boxSelected | 2837 | 1 | — | 0080-elements-1.js |
| insert | 2840 | 34 | — | 0080-elements-1.js |
| naturalKey | 2879 | 17 | — | 0080-elements-1.js |
| naturalMove | 2898 | 11 | — | 0080-elements-1.js |
| mlOn | 2917 | 1 | — | 0080-elements-1.js |
| mlSetup | 2928 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2959 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2961 | 1 | — | 0080-elements-1.js |
| mlFromField | 2965 | 22 | — | 0080-elements-1.js |
| mlPlain | 2987 | 5 | — | 0080-elements-1.js |
| mlChanged | 2994 | 9 | — | 0080-elements-1.js |
| mlText | 3003 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3004 | 2 | — | 0080-elements-1.js |
| mlWords | 3007 | 5 | — | 0080-elements-1.js |
| mlInsert | 3013 | 14 | — | 0080-elements-1.js |
| mlAction | 3028 | 8 | — | 0080-elements-1.js |
| action | 3036 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3126 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3245 | 14 | — | 0080-elements-1.js |
| autosize | 3259 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3281 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3288 | 15 | — | 0080-elements-1.js |
| revealX | 3303 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3326 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3361 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3362 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3398 | 1 | — | 0086-key-modes.js |
| kmParen | 3400 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3406 | 5 | — | 0086-key-modes.js |
| kmBuild | 3411 | 12 | — | 0086-key-modes.js |
| kmTitle | 3423 | 1 | — | 0086-key-modes.js |
| kmChoose | 3424 | 5 | — | 0086-key-modes.js |
| kmSet | 3429 | 4 | — | 0086-key-modes.js |
| kmSync | 3434 | 22 | — | 0086-key-modes.js |
| kmLeave | 3457 | 1 | — | 0086-key-modes.js |
| focusExpr | 3458 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3472 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3491 | 9 | — | 0090-elements-2.js |
| givenExpr | 3507 | 23 | — | 0090-elements-2.js |
| normalizeField | 3530 | 7 | — | 0090-elements-2.js |
| noteField | 3547 | 9 | — | 0090-elements-2.js |
| stepField | 3556 | 13 | — | 0090-elements-2.js |
| syncTyping | 3571 | 1 | — | 0090-elements-2.js |
| exprChanged | 3572 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3593 | 1 | — | 0090-elements-2.js |
| asRead | 3594 | 1 | — | 0090-elements-2.js |
| treeProblem | 3596 | 23 | — | 0090-elements-2.js |
| isOpen | 3620 | 1 | — | 0090-elements-2.js |
| updateMathView | 3624 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3657 | 9 | — | 0090-elements-2.js |
| mathMarks | 3669 | 9 | — | 0090-elements-2.js |
| naturalSource | 3682 | 8 | — | 0090-elements-2.js |
| revealAt | 3690 | 10 | — | 0090-elements-2.js |
| revealIn | 3701 | 5 | — | 0090-elements-2.js |
| inputNotes | 3751 | 70 | — | 0090-elements-2.js |
| withNotes | 3823 | 10 | — | 0090-elements-2.js |
| previewFor | 3835 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3860 | 9 | — | 0090-elements-2.js |
| previewRefs | 3872 | 9 | — | 0090-elements-2.js |
| runPreview | 3881 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3918 | 16 | — | 0090-elements-2.js |
| resultOf | 3936 | 1 | — | 0090-elements-2.js |
| shownText | 3937 | 6 | — | 0090-elements-2.js |
| displayResult | 3943 | 6 | — | 0090-elements-2.js |
| copyResultText | 3951 | 5 | — | 0090-elements-2.js |
| latexOf | 3959 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3993 | 20 | — | 0090-elements-2.js |
| ungroupText | 4015 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4021 | 4 | — | 0090-elements-2.js |
| resultText | 4025 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4036 | 40 | — | 0090-elements-2.js |
| supText | 4089 | 1 | — | 0090-elements-2.js |
| topApprox | 4091 | 13 | — | 0090-elements-2.js |
| resultLines | 4105 | 7 | — | 0090-elements-2.js |
| hasUnits | 4113 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4119 | 7 | — | 0090-elements-2.js |
| numberNodes | 4129 | 41 | — | 0090-elements-2.js |
| plainInto | 4171 | 14 | — | 0090-elements-2.js |
| groupText | 4191 | 14 | — | 0090-elements-2.js |
| mathWords | 4209 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4273 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4304 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4341 | 7 | — | 0090-elements-2.js |
| showResult | 4348 | 20 | — | 0090-elements-2.js |
| showReply | 4368 | 1 | — | 0090-elements-2.js |
| fitLines | 4371 | 33 | — | 0090-elements-2.js |
| isMathWord | 4407 | 1 | — | 0090-elements-2.js |
| mathResult | 4410 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4621 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4622 | 6 | — | 0090-elements-2.js |
| argName | 4708 | 8 | — | 0090-elements-2.js |
| argNames | 4716 | 1 | — | 0090-elements-2.js |
| kindText | 4717 | 7 | — | 0090-elements-2.js |
| localMessage | 4726 | 16 | — | 0090-elements-2.js |
| sayable | 4750 | 1 | — | 0090-elements-2.js |
| POLE | 4751 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4752 | 1 | — | 0090-elements-2.js |
| typedCall | 4754 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4758 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4769 | 1 | — | 0100-giac-1.js |
| casKind | 4773 | 4 | — | 0100-giac-1.js |
| lateReply | 4777 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4779 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4792 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4793 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4803 | 7 | — | 0100-giac-1.js |
| casHint | 4811 | 13 | — | 0100-giac-1.js |
| casLoad | 4827 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4831 | 9 | — | 0100-giac-1.js |
| casFailText | 4842 | 1 | — | 0100-giac-1.js |
| casPlain | 4849 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4850 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4855 | 6 | — | 0100-giac-1.js |
| casChecks | 4864 | 1 | — | 0100-giac-1.js |
| casSame | 4865 | 1 | — | 0100-giac-1.js |
| casClose | 4865 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4866 | 1 | — | 0100-giac-1.js |
| casCheck | 4866 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4873 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4903 | 21 | — | 0100-giac-1.js |
| casAngled | 4929 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4935 | 16 | — | 0100-giac-1.js |
| casSigned | 4954 | 9 | — | 0100-giac-1.js |
| casTry | 4964 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5112 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5135 | 64 | — | 0100-giac-1.js |
| whyNone | 5200 | 6 | — | 0100-giac-1.js |
| topArgs | 5207 | 10 | — | 0100-giac-1.js |
| orderNote | 5219 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5222 | 1 | — | 0100-giac-1.js |
| engineForm | 5223 | 1 | — | 0100-giac-1.js |
| exactAgain | 5234 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5245 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5283 | 15 | — | 0100-giac-1.js |
| quantityName | 5298 | 1 | — | 0100-giac-1.js |
| dimText | 5300 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5312 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5317 | 25 | — | 0100-giac-1.js |
| showPreview | 5350 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5362 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5363 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5364 | 36 | — | 0100-giac-1.js |
| inchHint | 5403 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5417 | 1 | — | 0100-giac-1.js |
| symbolNote | 5420 | 21 | — | 0100-giac-1.js |
| inNote | 5442 | 4 | — | 0100-giac-1.js |
| inchNote | 5446 | 10 | — | 0100-giac-1.js |
| cutMessage | 5457 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5479 | 1 | — | 0100-giac-1.js |
| fieldStep | 5480 | 1 | — | 0100-giac-1.js |
| later | 5481 | 1 | — | 0100-giac-1.js |
| waits | 5482 | 1 | — | 0100-giac-1.js |
| commit | 5503 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5522 | 7 | — | 0100-giac-1.js |
| exactCame | 5532 | 3 | — | 0100-giac-1.js |
| commitWork | 5535 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5821 | 1 | — | 0100-giac-1.js |
| keptStale | 5822 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5826 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5830 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5840 | 12 | — | 0100-giac-1.js |
| keepLine | 5852 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5893 | 20 | — | 0100-giac-1.js |
| releaseKept | 5915 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5947 | 1 | — | 0100-giac-1.js |
| keptCut | 5954 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6005 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6030 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6058 | 16 | — | 0100-giac-1.js |
| definitionMade | 6074 | 27 | — | 0100-giac-1.js |
| setInput | 6101 | 12 | — | 0100-giac-1.js |
| hasAns | 6119 | 1 | — | 0110-giac-2.js |
| ansResolved | 6120 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6141 | 7 | — | 0110-giac-2.js |
| announce | 6173 | 7 | — | 0110-giac-2.js |
| formBoxes | 6206 | 1 | — | 0110-giac-2.js |
| cfRow | 6208 | 1 | — | 0110-giac-2.js |
| cfCol | 6209 | 1 | — | 0110-giac-2.js |
| cfOp | 6210 | 1 | — | 0110-giac-2.js |
| cfBig | 6211 | 1 | — | 0110-giac-2.js |
| cfT | 6212 | 1 | — | 0110-giac-2.js |
| cfLbl | 6213 | 1 | — | 0110-giac-2.js |
| textWidth | 6313 | 1 | — | 0110-giac-2.js |
| cfTeX | 6315 | 1 | — | 0110-giac-2.js |
| renderTeX | 6316 | 4 | — | 0110-giac-2.js |
| scanBox | 6324 | 11 | — | 0110-giac-2.js |
| boxText | 6336 | 5 | — | 0110-giac-2.js |
| asUnknown | 6344 | 5 | — | 0110-giac-2.js |
| formUnknown | 6352 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6354 | 9 | — | 0110-giac-2.js |
| formVar | 6364 | 5 | — | 0110-giac-2.js |
| formValue | 6369 | 10 | — | 0110-giac-2.js |
| eqNames | 6380 | 4 | — | 0110-giac-2.js |
| countEq | 6384 | 1 | — | 0110-giac-2.js |
| formProblems | 6386 | 36 | — | 0110-giac-2.js |
| formMissing | 6423 | 9 | — | 0110-giac-2.js |
| openForm | 6433 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6556 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6618 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6642 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6692 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6696 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6731 | 7 | — | 0110-giac-2.js |
| showCellPos | 6738 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6743 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6772 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6782 | 1 | — | 0110-giac-2.js |
| buildEquations | 6783 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6817 | 2 | — | 0110-giac-2.js |
| removeEquation | 6819 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6830 | 6 | — | 0110-giac-2.js |
| eqSide | 6837 | 5 | — | 0110-giac-2.js |
| solveExpr | 6842 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6856 | 4 | — | 0110-giac-2.js |
| closeForm | 6860 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6872 | 4 | — | 0110-giac-2.js |
| focusBox | 6879 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6888 | 11 | — | 0110-giac-2.js |
| formEnter | 6902 | 17 | — | 0110-giac-2.js |
| formChanged | 6919 | 68 | — | 0110-giac-2.js |
| revealResult | 6991 | 14 | — | 0110-giac-2.js |
| formInsert | 7006 | 17 | — | 0110-giac-2.js |
| formCalculate | 7023 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7056 | 8 | — | 0110-giac-2.js |
| formRestore | 7064 | 8 | — | 0110-giac-2.js |
| formRemember | 7073 | 19 | — | 0110-giac-2.js |
| keepDraft | 7095 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7100 | 5 | — | 0110-giac-2.js |
| formStep | 7106 | 14 | — | 0110-giac-2.js |
| formClear | 7120 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7131 | 23 | — | 0110-giac-2.js |
| matrixCells | 7155 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7165 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7178 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7195 | 11 | — | 0110-giac-2.js |
| pasteValue | 7208 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7216 | 10 | — | 0110-giac-2.js |
| pastedValues | 7227 | 12 | — | 0110-giac-2.js |
| pasteText | 7241 | 6 | — | 0110-giac-2.js |
| clipApi | 7250 | 1 | — | 0110-giac-2.js |
| clipShow | 7253 | 4 | — | 0110-giac-2.js |
| clipLook | 7257 | 8 | — | 0110-giac-2.js |
| clipPaste | 7265 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7278 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7345 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7354 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7383 | 27 | — | 0110-giac-2.js |
| parseBlock | 7410 | 17 | — | 0110-giac-2.js |
| formPaste | 7427 | 42 | — | 0110-giac-2.js |
| splitTop | 7471 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7482 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7525 | 9 | — | 0110-giac-2.js |
| hasX | 7540 | 1 | — | 0110-giac-2.js |
| r6 | 7541 | 1 | — | 0110-giac-2.js |
| eqVars | 7542 | 4 | — | 0110-giac-2.js |
| formGraphable | 7546 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7566 | 12 | — | 0110-giac-2.js |
| around | 7578 | 1 | — | 0110-giac-2.js |
| pairText | 7579 | 1 | — | 0110-giac-2.js |
| formGraph | 7580 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7664 | 11 | — | 0120-giac-3.js |
| plotSystem | 7676 | 15 | — | 0120-giac-3.js |
| matrixRows | 7702 | 15 | — | 0120-giac-3.js |
| graphRoute | 7717 | 39 | — | 0120-giac-3.js |
| graphOf | 7756 | 23 | — | 0120-giac-3.js |
| graphLabel | 7780 | 2 | — | 0120-giac-3.js |
| plottable | 7787 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7796 | 1 | — | 0120-giac-3.js |
| beforeClose | 7798 | 4 | — | 0120-giac-3.js |
| selectBox | 7804 | 17 | — | 0120-giac-3.js |
| firstPart | 7823 | 1 | — | 0120-giac-3.js |
| referenceParts | 7837 | 1 | — | 0120-giac-3.js |
| referenceText | 7838 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7839 | 1 | — | 0120-giac-3.js |
| lineRefs | 7841 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7842 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7869 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7891 | 1 | — | 0120-giac-3.js |
| refsPut | 7893 | 22 | — | 0120-giac-3.js |
| putAns | 7919 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7930 | 1 | — | 0120-giac-3.js |
| isOwnName | 7941 | 1 | — | 0120-giac-3.js |
| ansApart | 7942 | 1 | — | 0120-giac-3.js |
| ansFixed | 7943 | 12 | — | 0120-giac-3.js |
| ansNot | 7955 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7969 | 1 | — | 0120-giac-3.js |
| hasConstant | 8002 | 4 | — | 0120-giac-3.js |
| rowValue | 8007 | 9 | — | 0120-giac-3.js |
| insertText | 8020 | 1 | — | 0120-giac-3.js |
| wrapValue | 8021 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8024 | 7 | — | 0120-giac-3.js |
| roundHowText | 8032 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8038 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8044 | 1 | — | 0120-giac-3.js |
| sureZeros | 8049 | 5 | — | 0120-giac-3.js |
| farFrom | 8055 | 8 | — | 0120-giac-3.js |
| halfUlp | 8064 | 1 | — | 0120-giac-3.js |
| keptValue | 8072 | 10 | — | 0120-giac-3.js |
| applyUnc | 8084 | 1 | — | 0120-giac-3.js |
| settlePM | 8089 | 1 | — | 0120-giac-3.js |
| settleUnc | 8094 | 23 | — | 0120-giac-3.js |
| pmRight | 8134 | 1 | — | 0120-giac-3.js |
| lossKind | 8135 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8150 | 1 | — | 0120-giac-3.js |
| lossFound | 8154 | 18 | — | 0120-giac-3.js |
| settleLoss | 8174 | 35 | — | 0120-giac-3.js |
| lossPreview | 8211 | 6 | — | 0120-giac-3.js |
| decParts | 8219 | 1 | — | 0120-giac-3.js |
| sigDigits | 8221 | 1 | — | 0120-giac-3.js |
| roundSig | 8223 | 1 | — | 0120-giac-3.js |
| decAgree | 8225 | 1 | — | 0120-giac-3.js |
| curPrecision | 8227 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8231 | 1 | — | 0120-giac-3.js |
| ansBack | 8247 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8265 | 1 | — | 0120-giac-3.js |
| bigGet | 8271 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8274 | 1 | — | 0120-giac-3.js |
| bigTried | 8275 | 1 | — | 0120-giac-3.js |
| hpGet | 8276 | 1 | — | 0120-giac-3.js |
| selUnc | 8280 | 5 | — | 0120-giac-3.js |
| lineUsable | 8286 | 1 | — | 0120-giac-3.js |
| refApprox | 8288 | 7 | — | 0120-giac-3.js |
| refineRefs | 8299 | 36 | — | 0120-giac-3.js |
| askExact | 8341 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8349 | 10 | — | 0120-giac-3.js |
| knowSure | 8361 | 26 | — | 0120-giac-3.js |
| sureRefs | 8388 | 6 | — | 0120-giac-3.js |
| lineAgain | 8399 | 1 | — | 0120-giac-3.js |
| ungrouped | 8400 | 1 | — | 0120-giac-3.js |
| bigExact | 8401 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8442 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8454 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8460 | 4 | — | 0120-giac-3.js |
| insertResult | 8465 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8504 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8513 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8515 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8521 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8522 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8530 | 1 | — | 0120-giac-3.js |
| renderHistory | 8538 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8577 | 4 | — | 0120-giac-3.js |
| drawOlder | 8581 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8596 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8600 | 12 | — | 0120-giac-3.js |
| historyItem | 8613 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8676 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8702 | 16 | — | 0120-giac-3.js |
| oneItems | 8725 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8726 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8727 | 11 | — | 0120-giac-3.js |
| oneLines | 8738 | 14 | — | 0120-giac-3.js |
| edgeFade | 8754 | 6 | — | 0120-giac-3.js |
| fadeSel | 8764 | 1 | — | 0120-giac-3.js |
| fadesIn | 8765 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8778 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8790 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8821 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8873 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8874 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8882 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8917 | 1 | — | 0120-giac-3.js |
| historyMenu | 8918 | 93 | — | 0120-giac-3.js |
| functionOfX | 9014 | 8 | — | 0120-giac-3.js |
| outerParens | 9023 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9042 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9101 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9111 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9121 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9134 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9139 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9151 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9153 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9166 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9169 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9189 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9195 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9196 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9203 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9233 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9234 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9238 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9256 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9374 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9421 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9612 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9674 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9709 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9730 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10844 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10858 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10861 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10867 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10868 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10885 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10889 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10890 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10902 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10912 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10974 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11014 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11147 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11189 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11196 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11197 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11209 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11210 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11211 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11212 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11218 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11244 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11255 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11269 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11337 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11379 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11388 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11397 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11406 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11416 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11432 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11440 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11446 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11462 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11467 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11479 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11480 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11482 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11485 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11491 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11504 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11505 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11507 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11514 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11532 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11543 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11548 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11562 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11578 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11585 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11593 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11594 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11643 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11645 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11692 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11710 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11718 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11739 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11740 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11753 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11769 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11803 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11817 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11824 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11825 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11837 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11842 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12003 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12013 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12031 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12040 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12061 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12067 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12088 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12094 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12104 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12119 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12151 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12156 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12195 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12225 | 4 | — | 0150-a-line-of-the.js |
| layers | 12229 | 17 | — | 0150-a-line-of-the.js |
| panel | 12248 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12293 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12368 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12376 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12393 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12444 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12474 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12501 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12506 | 14 | — | 0160-examples.js |
| runStarter | 12520 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12530 | 1 | — | 0160-examples.js |
| useExample | 12672 | 4 | — | 0160-examples.js |
| openExamples | 12676 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12712 | 8 | — | 0170-catalogs.js |
| readCatalog | 12720 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12774 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12782 | 7 | — | 0170-catalogs.js |
| catName | 12830 | 1 | — | 0170-catalogs.js |
| openCatalog | 12992 | 68 | — | 0170-catalogs.js |
| localName | 13065 | 8 | — | 0170-catalogs.js |
| catalogRow | 13073 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13113 | 6 | — | 0170-catalogs.js |
| argSep | 13121 | 1 | — | 0170-catalogs.js |
| syntaxText | 13122 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13133 | 4 | — | 0170-catalogs.js |
| useItem | 13137 | 5 | — | 0170-catalogs.js |
| unitText | 13180 | 5 | — | 0170-catalogs.js |
| loadSugData | 13185 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13192 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13220 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13236 | 15 | — | 0170-catalogs.js |
| unitsIn | 13253 | 14 | — | 0170-catalogs.js |
| unitNote | 13267 | 1 | — | 0170-catalogs.js |
| conversionChips | 13295 | 13 | — | 0170-catalogs.js |
| nameChips | 13310 | 40 | — | 0170-catalogs.js |
| unitCategory | 13351 | 4 | — | 0170-catalogs.js |
| showSuggest | 13355 | 11 | — | 0170-catalogs.js |
| applySuggest | 13367 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13394 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13436 | 62 | — | 0170-catalogs.js |
| argContext | 13504 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13522 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13559 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13591 | 1 | — | 0180-plot.js |
| topParts | 13593 | 12 | — | 0180-plot.js |
| topEquals | 13606 | 9 | — | 0180-plot.js |
| polarText | 13616 | 1 | — | 0180-plot.js |
| lineItems | 13618 | 28 | — | 0180-plot.js |
| equal2dKey | 13650 | 1 | — | 0180-plot.js |
| equal2dFor | 13651 | 9 | — | 0180-plot.js |
| plotItems | 13660 | 7 | — | 0180-plot.js |
| itemDefines | 13670 | 1 | — | 0180-plot.js |
| boxKind | 13685 | 1 | — | 0180-plot.js |
| tRange | 13687 | 1 | — | 0180-plot.js |
| sampleCurve | 13689 | 28 | — | 0180-plot.js |
| marchCells | 13719 | 48 | — | 0180-plot.js |
| gridAxis | 13767 | 1 | — | 0180-plot.js |
| computeImplicit | 13769 | 50 | — | 0180-plot.js |
| implicitWindow | 13820 | 8 | — | 0180-plot.js |
| shownExpr | 13831 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13843 | 1 | — | 0190-sliders.js |
| fkLetters | 13846 | 4 | — | 0190-sliders.js |
| sliderLetters | 13850 | 10 | — | 0190-sliders.js |
| withSliders | 13861 | 4 | — | 0190-sliders.js |
| sliderOf | 13868 | 9 | — | 0190-sliders.js |
| sliderSet | 13877 | 5 | — | 0190-sliders.js |
| sliderValues | 13882 | 5 | — | 0190-sliders.js |
| sliderShown | 13887 | 1 | — | 0190-sliders.js |
| sliderBox | 13890 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14018 | 22 | — | 0190-sliders.js |
| sliderGif | 14042 | 39 | — | 0190-sliders.js |
| frameWithBand | 14082 | 12 | — | 0190-sliders.js |
| closedCurve | 14096 | 6 | — | 0190-sliders.js |
| selfCrossings | 14108 | 35 | — | 0190-sliders.js |
| crossesItself | 14143 | 40 | — | 0190-sliders.js |
| polarCover | 14192 | 42 | — | 0190-sliders.js |
| overlapShare | 14234 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14274 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14305 | 1 | — | 0190-sliders.js |
| curveValue | 14306 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14327 | 23 | — | 0190-sliders.js |
| computeCurves | 14350 | 12 | — | 0190-sliders.js |
| curvesBox | 14363 | 8 | — | 0190-sliders.js |
| drawCurves | 14371 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14391 | 10 | — | 0190-sliders.js |
| openPlot | 14401 | 212 | — | 0190-sliders.js |
| openPlotWith | 14621 | 30 | — | 0190-sliders.js |
| askEngine | 14656 | 4 | — | 0190-sliders.js |
| askNumber | 14665 | 4 | — | 0190-sliders.js |
| askText | 14671 | 1 | — | 0190-sliders.js |
| withoutC | 14675 | 8 | — | 0190-sliders.js |
| applyPending | 14684 | 45 | — | 0190-sliders.js |
| compute | 14729 | 98 | — | 0190-sliders.js |
| autoView | 14827 | 50 | — | 0190-sliders.js |
| ctlRoom | 14878 | 4 | — | 0190-sliders.js |
| withoutRoom | 14883 | 5 | — | 0190-sliders.js |
| gifRoom | 14889 | 5 | — | 0190-sliders.js |
| niceStep | 14894 | 6 | — | 0190-sliders.js |
| fmt | 14901 | 7 | — | 0190-sliders.js |
| gridValues | 14910 | 8 | — | 0190-sliders.js |
| viewOk | 14919 | 4 | — | 0190-sliders.js |
| draw | 14923 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15034 | 27 | — | 0190-sliders.js |
| shortValue | 15063 | 10 | — | 0190-sliders.js |
| zoom | 15073 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15104 | 134 | — | 0190-sliders.js |
| showPoint | 15238 | 22 | — | 0190-sliders.js |
| setItems | 15261 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15293 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15341 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15342 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15347 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15363 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15367 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15368 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15383 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15412 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15422 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15447 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15508 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15513 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15514 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15516 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15520 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15531 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15542 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15552 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15578 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15596 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15620 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15632 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15641 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15644 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15646 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15654 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15674 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15697 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15707 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15721 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15747 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15749 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15755 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15770 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15778 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15780 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15800 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15823 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15829 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15836 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15858 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15889 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15895 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15905 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15937 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15957 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15959 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15969 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15987 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15995 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16002 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16019 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16031 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16044 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16046 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16051 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16057 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16058 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16060 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16061 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16068 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16078 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16086 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16138 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16143 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16151 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16166 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16198 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16266 | 62 | — | 0230-area.js |
| syncAreaBox | 16329 | 8 | — | 0230-area.js |
| setAreaOpen | 16339 | 11 | — | 0230-area.js |
| revToggled | 16352 | 11 | — | 0230-area.js |
| revFailed | 16371 | 6 | — | 0230-area.js |
| revLit | 16377 | 1 | — | 0230-area.js |
| revTo3d | 16378 | 25 | — | 0230-area.js |
| revHint | 16405 | 13 | — | 0230-area.js |
| revReady | 16420 | 7 | — | 0230-area.js |
| buildShapes | 16431 | 27 | — | 0230-area.js |
| buildShapes2d | 16458 | 1 | — | 0230-area.js |
| drawShape2d | 16461 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16473 | 23 | — | 0230-area.js |
| areaG | 16496 | 1 | — | 0230-area.js |
| areaTyped | 16500 | 1 | — | 0230-area.js |
| areaPairChanged | 16501 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16573 | 16 | — | 0230-area.js |
| findCrossings | 16593 | 44 | — | 0230-area.js |
| crossingsOver | 16640 | 12 | — | 0230-area.js |
| niceNumber | 16654 | 14 | — | 0230-area.js |
| short | 16668 | 1 | — | 0230-area.js |
| splitRoots | 16670 | 8 | — | 0230-area.js |
| computeArea | 16681 | 11 | — | 0230-area.js |
| areaNotDrawn | 16693 | 10 | — | 0230-area.js |
| areaKey | 16704 | 4 | — | 0230-area.js |
| showAreaMode | 16708 | 7 | — | 0230-area.js |
| setAreaMode | 16715 | 11 | — | 0230-area.js |
| revealArea | 16727 | 9 | — | 0230-area.js |
| computeAreaOnly | 16737 | 95 | — | 0230-area.js |
| seriesY | 16834 | 11 | — | 0230-area.js |
| drawArea | 16845 | 88 | — | 0230-area.js |
| fmtK | 16934 | 5 | — | 0230-area.js |
| revState | 16940 | 4 | — | 0230-area.js |
| revUndoable | 16944 | 12 | — | 0230-area.js |
| revRestore | 16956 | 7 | — | 0230-area.js |
| revOpen | 16964 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16983 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16984 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16986 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16991 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17003 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17006 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17019 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17034 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17083 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17090 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17097 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17108 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17131 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17152 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17166 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17176 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17180 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17235 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17237 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17383 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17410 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17501 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17647 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17679 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17692 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17708 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17709 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17711 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17723 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17736 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17743 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17747 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17758 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17964 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17981 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18147 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18165 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18168 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18192 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18212 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18219 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18244 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18257 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18323 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18436 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18471 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18484 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18514 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18536 | 1 | — | 0260-volume.js |
| shapeTo3d | 18538 | 7 | — | 0260-volume.js |
| buildVolume3d | 18545 | 143 | — | 0260-volume.js |
| volumeAuto | 18690 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18702 | 6 | — | 0260-volume.js |
| drawSphere | 18710 | 26 | — | 0260-volume.js |
| clearVolume | 18737 | 8 | — | 0260-volume.js |
| setVolumeShade | 18747 | 15 | — | 0260-volume.js |
| solidNow | 18770 | 7 | — | 0260-volume.js |
| showSolidValues | 18777 | 17 | — | 0260-volume.js |
| solidRefresh | 18795 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18800 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18807 | 30 | — | 0260-volume.js |
| volumeSetup | 18838 | 10 | — | 0260-volume.js |
| realRegion | 18858 | 10 | — | 0260-volume.js |
| findRealRegion | 18868 | 58 | — | 0260-volume.js |
| signChanges | 18927 | 9 | — | 0260-volume.js |
| polar | 18936 | 1 | — | 0260-volume.js |
| regionExpr | 18939 | 6 | — | 0260-volume.js |
| regionNumeric | 18947 | 10 | — | 0260-volume.js |
| regionDigits | 18958 | 1 | — | 0260-volume.js |
| regionExact | 18964 | 1 | — | 0260-volume.js |
| regionIntegral | 18967 | 8 | — | 0260-volume.js |
| aboutValue | 18976 | 1 | — | 0260-volume.js |
| computeVolume | 18979 | 32 | — | 0260-volume.js |
| encOffer | 19014 | 9 | — | 0260-volume.js |
| computeSurface | 19025 | 71 | — | 0260-volume.js |
| encD | 19119 | 1 | — | 0260-volume.js |
| encGrid | 19121 | 5 | — | 0260-volume.js |
| encParts | 19127 | 22 | — | 0260-volume.js |
| encEdge | 19151 | 14 | — | 0260-volume.js |
| nearSimples | 19166 | 12 | — | 0260-volume.js |
| nearSimple | 19178 | 1 | — | 0260-volume.js |
| shiftSq | 19180 | 1 | — | 0260-volume.js |
| encValues | 19182 | 1 | — | 0260-volume.js |
| encRound | 19184 | 39 | — | 0260-volume.js |
| encRect | 19225 | 33 | — | 0260-volume.js |
| encSum | 19260 | 28 | — | 0260-volume.js |
| encNumeric | 19290 | 6 | — | 0260-volume.js |
| encText | 19297 | 12 | — | 0260-volume.js |
| encExpr | 19311 | 13 | — | 0260-volume.js |
| encIntegral | 19326 | 20 | — | 0260-volume.js |
| encRegion | 19349 | 34 | — | 0260-volume.js |
| computeEnclosed | 19384 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19474 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19475 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19488 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19500 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19521 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19523 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19623 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19696 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19713 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19713 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19715 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19723 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19738 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19746 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19752 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19787 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19797 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19809 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19893 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19899 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19908 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19987 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19989 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19998 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20023 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20054 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20120 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20140 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20153 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20164 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20165 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20171 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20229 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20230 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20230 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20231 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20232 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20233 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20234 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20271 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20285 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20286 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20292 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20316 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20325 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20360 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20367 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20370 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20377 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20395 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20402 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20430 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20437 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20442 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20443 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20631 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20644 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20694 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20702 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20718 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20752 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20770 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20771 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20778 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20784 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20796 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20801 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20816 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20835 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20856 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20906 | 10 | — | 0290-3d-plot-1.js |
| labText | 20917 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20920 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20921 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20932 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20947 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20952 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20971 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20986 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21015 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21017 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21019 | 1 | — | 0290-3d-plot-1.js |
| digits | 21021 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21031 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21035 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21042 | 29 | — | 0290-3d-plot-1.js |
| digText | 21072 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21081 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21083 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21085 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21089 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21101 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21181 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21190 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21206 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21213 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21386 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21413 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21442 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21463 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21475 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21488 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21501 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21559 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21562 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21591 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21669 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21700 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21741 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21786 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21793 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21799 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21808 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21813 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21819 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21820 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21821 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21825 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21826 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21827 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21835 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21887 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21911 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21968 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21998 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22031 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22055 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22062 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22121 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22128 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22339 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22358 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22401 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22404 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22405 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22407 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22411 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22417 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22532 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22581 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22601 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22736 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22749 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22806 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22927 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23092 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23135 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23336 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23357 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23359 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23370 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23389 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23420 | 1 | — | 0310-3d-plot-3.js |
| pp | 23422 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23425 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23432 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23442 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23449 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23487 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23527 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23535 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23542 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23572 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23574 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23581 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23598 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23612 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23687 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23802 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23872 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23901 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23954 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23979 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24038 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24050 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24302 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24306 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25093 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25106 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25127 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25158 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25378 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25379 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25381 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25390 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25391 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25393 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25396 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25397 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25403 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25414 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25415 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25428 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25461 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25475 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25495 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25518 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25542 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25562 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25579 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25584 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25590 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25604 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25605 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25622 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25648 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25659 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25683 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25696 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25722 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26262 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26268 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26270 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26289 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26347 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26351 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26357 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26365 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26377 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26579 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26641 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26644 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26647 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26648 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26649 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26675 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26682 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26694 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26703 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26723 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26746 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26752 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26756 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26775 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26813 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26857 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26891 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26893 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26894 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26900 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26902 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26914 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26927 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26939 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26950 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26969 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26982 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27004 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27011 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27023 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27028 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27073 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27101 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27116 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27164 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27384 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27409 | 14 | — | 0380-user-definitions.js |
| noteNames | 27424 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27443 | 8 | — | 0380-user-definitions.js |
| noArgument | 27452 | 1 | — | 0380-user-definitions.js |
| savedForm | 27454 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27459 | 30 | — | 0380-user-definitions.js |
| renameDef | 27493 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27504 | 5 | — | 0380-user-definitions.js |
| defsNow | 27510 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27516 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27532 | 1 | — | 0380-user-definitions.js |
| openDefs | 27533 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27688 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27696 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27715 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27743 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27753 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27754 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27763 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27774 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27784 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27828 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27849 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27861 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27874 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27887 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27888 | 28 | — | 0400-history-search-selection.js |
| selKey | 27921 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27922 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27946 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27971 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27979 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28008 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28016 | 12 | — | 0400-history-search-selection.js |
| selMore | 28028 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28101 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28106 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28118 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28119 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28135 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28144 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28174 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28188 | 7 | — | 0410-memory-keys.js |
| showMemory | 28195 | 10 | — | 0410-memory-keys.js |
| memOp | 28211 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28230 | 1 | — | 0410-memory-keys.js |
| memRecall | 28239 | 3 | — | 0410-memory-keys.js |
| memAdd | 28244 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28314 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28320 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28337 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28342 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28359 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28369 | 5 | — | 0420-what-is-new.js |
| CARDS | 28376 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28384 | 5 | — | 0420-what-is-new.js |
| closeNews | 28391 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28392 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28436 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28459 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28460 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28463 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28474 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28476 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28505 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28515 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28520 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28529 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28579 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28581 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28597 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28606 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28615 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28633 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28655 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28673 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28682 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28699 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28702 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28708 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28717 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28727 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28738 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28763 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28767 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28774 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28795 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28796 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28810 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28816 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28822 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28837 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28941 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28948 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28976 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28982 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28991 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28998 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29005 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29007 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29013 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29018 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29023 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29024 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29025 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29034 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29039 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29050 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29057 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29081 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29084 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29101 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29132 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29139 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29142 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29145 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29149 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29160 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29179 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29401 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29419 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29421 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29429 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29432 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29441 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29448 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29455 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29483 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29484 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29488 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29500 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29514 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29576 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29609 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29697 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29710 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29747 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29749 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29751 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29754 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29761 | 1 | — | 0440-everyday-calculations.js |
| grown | 29764 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29766 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29845 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29847 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29886 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29896 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29898 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29898 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29900 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29902 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29905 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29909 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29909 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29911 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29912 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29913 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29915 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29917 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29930 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29934 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29935 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29939 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29998 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30008 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30018 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30116 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30190 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30239 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30316 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30360 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30370 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30429 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30438 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30458 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30460 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30462 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30466 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30512 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30527 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30531 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30537 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30543 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30590 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30606 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30608 | 5 | — | 0460-statistics-1.js |
| statNum | 30614 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30629 | 5 | — | 0460-statistics-1.js |
| statVal | 30638 | 4 | — | 0460-statistics-1.js |
| statPlain | 30650 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30661 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30673 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30685 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30698 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30705 | 4 | — | 0460-statistics-1.js |
| statMedian | 30715 | 1 | — | 0460-statistics-1.js |
| statSum | 30719 | 5 | — | 0460-statistics-1.js |
| statOne | 30725 | 17 | — | 0460-statistics-1.js |
| allSame | 30745 | 1 | — | 0460-statistics-1.js |
| statLine | 30748 | 17 | — | 0460-statistics-1.js |
| statR2 | 30767 | 10 | — | 0460-statistics-1.js |
| statModels | 30778 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30895 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30909 | 1 | — | 0460-statistics-1.js |
| notePut | 30910 | 1 | — | 0460-statistics-1.js |
| noteSum | 30911 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30912 | 21 | — | 0460-statistics-1.js |
| slipKey | 30961 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30963 | 155 | — | 0460-statistics-1.js |
| importDecode | 31133 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31150 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31171 | 7 | — | 0460-statistics-1.js |
| importParse | 31179 | 33 | — | 0460-statistics-1.js |
| importFailText | 31212 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31223 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31238 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31313 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31337 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31343 | 2 | — | 0460-statistics-1.js |
| noteWord | 31347 | 1 | — | 0460-statistics-1.js |
| noteUses | 31349 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31363 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32041 | 9 | — | 0460-statistics-1.js |
| DISTS | 32051 | 7 | — | 0460-statistics-1.js |
| distCheck | 32060 | 7 | — | 0460-statistics-1.js |
| distPdf | 32068 | 14 | — | 0460-statistics-1.js |
| distMoments | 32103 | 7 | — | 0470-statistics-2.js |
| distRange | 32110 | 8 | — | 0470-statistics-2.js |
| distExpr | 32124 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32141 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32184 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32212 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32228 | 8 | — | 0470-statistics-2.js |
| tickNum | 32236 | 1 | — | 0470-statistics-2.js |
| binStep | 32240 | 10 | — | 0470-statistics-2.js |
| statPoly | 32251 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32272 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32274 | 1 | — | 0470-statistics-2.js |
| statsNow | 32280 | 1 | — | 0470-statistics-2.js |
| statsWith | 32287 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32299 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32322 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32336 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33081 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33085 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33086 | 1 | — | 0470-statistics-2.js |
| unitKind | 33097 | 1 | — | 0470-statistics-2.js |
| convUnits | 33100 | 1 | — | 0470-statistics-2.js |
| unitShort | 33102 | 1 | — | 0470-statistics-2.js |
| unitName | 33104 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33106 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33107 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33109 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33111 | 4 | — | 0470-statistics-2.js |
| plainText | 33121 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33123 | 6 | — | 0470-statistics-2.js |
| currencySign | 33130 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33135 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33137 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33140 | 1 | — | 0470-statistics-2.js |
| unitParts | 33142 | 12 | — | 0470-statistics-2.js |
| unitFind | 33155 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33169 | 33 | — | 0470-statistics-2.js |
| openConverter | 33204 | 5 | — | 0470-statistics-2.js |
| convertPane | 33216 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33223 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33676 | 1 | — | 0480-tools-1.js |
| toolMatches | 33677 | 6 | — | 0480-tools-1.js |
| toolTexts | 33688 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33701 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33710 | 4 | — | 0480-tools-1.js |
| toolMoment | 33719 | 1 | — | 0480-tools-1.js |
| toolCopy | 33720 | 1 | — | 0480-tools-1.js |
| toolKeep | 33721 | 1 | — | 0480-tools-1.js |
| toolMemo | 33723 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33724 | 1 | — | 0480-tools-1.js |
| itApi | 33725 | 8 | — | 0480-tools-1.js |
| loadCAD | 33734 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33740 | 4 | — | 0480-tools-1.js |
| cadApi | 33744 | 12 | — | 0480-tools-1.js |
| openCAD | 33756 | 4 | — | 0480-tools-1.js |
| pickCad | 33762 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33787 | 8 | — | 0480-tools-1.js |
| cadArrived | 33795 | 26 | — | 0480-tools-1.js |
| loadAR | 33822 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33825 | 4 | — | 0480-tools-1.js |
| arApi | 33831 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33838 | 3 | — | 0480-tools-1.js |
| loadTech | 33844 | 4 | — | 0480-tools-1.js |
| jsonOf | 33848 | 1 | — | 0480-tools-1.js |
| techApi | 33849 | 23 | — | 0480-tools-1.js |
| openTech | 33872 | 3 | — | 0480-tools-1.js |
| openToolLine | 33876 | 1 | — | 0480-tools-1.js |
| itKindOf | 33881 | 15 | — | 0480-tools-1.js |
| itWork | 33896 | 4 | — | 0480-tools-1.js |
| itPreview | 33901 | 8 | — | 0480-tools-1.js |
| itCommit | 33910 | 11 | — | 0480-tools-1.js |
| updateItBand | 33924 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33940 | 3 | — | 0480-tools-1.js |
| useTool | 33943 | 11 | — | 0480-tools-1.js |
| toolRow | 33954 | 5 | — | 0480-tools-1.js |
| openTools | 33959 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34025 | 2 | — | 0480-tools-1.js |
| PV | 34028 | 23 | — | 0480-tools-1.js |
| PHYS | 34053 | 144 | — | 0480-tools-1.js |
| sigDigits | 34198 | 8 | — | 0480-tools-1.js |
| sigRound | 34208 | 13 | — | 0480-tools-1.js |
| unitShow | 34222 | 1 | — | 0480-tools-1.js |
| supNum | 34223 | 1 | — | 0480-tools-1.js |
| unitDim | 34226 | 8 | — | 0480-tools-1.js |
| closedExpr | 34237 | 1 | — | 0480-tools-1.js |
| physValue | 34238 | 16 | — | 0480-tools-1.js |
| physParse | 34255 | 6 | — | 0480-tools-1.js |
| physSolve | 34267 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34314 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34511 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34512 | 1 | — | 0480-tools-1.js |
| prRng | 34515 | 5 | — | 0480-tools-1.js |
| prGcd | 34520 | 1 | — | 0480-tools-1.js |
| prQ | 34521 | 1 | — | 0480-tools-1.js |
| prQtext | 34522 | 1 | — | 0480-tools-1.js |
| prPoly | 34525 | 9 | — | 0480-tools-1.js |
| prMake | 34535 | 75 | — | 0480-tools-1.js |
| prSteps | 34611 | 1 | — | 0480-tools-1.js |
| prAsk | 34612 | 6 | — | 0480-tools-1.js |
| prAnswer | 34619 | 8 | — | 0480-tools-1.js |
| prParts | 34628 | 7 | — | 0480-tools-1.js |
| prJudge | 34636 | 23 | — | 0480-tools-1.js |
| prHint | 34660 | 11 | — | 0480-tools-1.js |
| prRedo | 34671 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34672 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34673 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34677 | 2 | — | 0480-tools-1.js |
| prIsIT | 34679 | 1 | — | 0480-tools-1.js |
| prSub | 34680 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34681 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34682 | 76 | — | 0480-tools-1.js |
| prAskIT | 34758 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34784 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34796 | 18 | — | 0480-tools-1.js |
| prHintIT | 34815 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34843 | 32 | — | 0480-tools-1.js |
| itGoName | 34991 | 6 | — | 0490-tools-2.js |
| itGo | 34997 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35002 | 23 | — | 0490-tools-2.js |
| openITIndex | 35025 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35039 | 13 | — | 0490-tools-2.js |
| prPrint | 35052 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35062 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35172 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35256 | 1 | — | 0490-tools-2.js |
| cardOf | 35265 | 1 | — | 0490-tools-2.js |
| levelName | 35266 | 1 | — | 0490-tools-2.js |
| openLearn | 35267 | 30 | — | 0490-tools-2.js |
| cardGraph | 35298 | 37 | — | 0490-tools-2.js |
| cardExample | 35339 | 18 | — | 0490-tools-2.js |
| cardSection | 35357 | 1 | — | 0490-tools-2.js |
| symLearned | 35374 | 1 | — | 0490-tools-2.js |
| symDictInto | 35375 | 25 | — | 0490-tools-2.js |
| symExample | 35404 | 7 | — | 0490-tools-2.js |
| symSlider | 35412 | 28 | — | 0490-tools-2.js |
| openSymCard | 35441 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35468 | 33 | — | 0490-tools-2.js |
| openCard | 35502 | 34 | — | 0490-tools-2.js |
| autoArgs | 35537 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35538 | 27 | — | 0490-tools-2.js |
| keyWhere | 35569 | 8 | — | 0490-tools-2.js |
| howShown | 35577 | 1 | — | 0490-tools-2.js |
| howGo | 35578 | 1 | — | 0490-tools-2.js |
| howRow | 35579 | 9 | — | 0490-tools-2.js |
| cardForLine | 35589 | 24 | — | 0490-tools-2.js |
| cardKeys | 35614 | 1 | — | 0490-tools-2.js |
| cardHow | 35619 | 7 | — | 0490-tools-2.js |
| lsE | 35627 | 1 | — | 0490-tools-2.js |
| lsS | 35628 | 1 | — | 0490-tools-2.js |
| ownText | 35630 | 1 | — | 0490-tools-2.js |
| lessonFill | 35641 | 10 | — | 0490-tools-2.js |
| prHow | 35653 | 1 | — | 0490-tools-2.js |
| unitSheet | 35656 | 10 | — | 0490-tools-2.js |
| newestLine | 35669 | 1 | — | 0490-tools-2.js |
| openToolId | 35670 | 1 | — | 0490-tools-2.js |
| open3dTry | 35671 | 7 | — | 0490-tools-2.js |
| needLine | 35678 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35679 | 36 | — | 0490-tools-2.js |
| openAppCard | 35715 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35734 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35739 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35747 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35759 | 8 | — | 0500-lists.js |
| openLists | 35767 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35791 | 2 | — | 0510-result-actions.js |
| copyActs | 35793 | 1 | — | 0510-result-actions.js |
| valueSheet | 35794 | 6 | — | 0510-result-actions.js |
| resultSheet | 35808 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35821 | 7 | — | 0510-result-actions.js |
| keepResult | 35835 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36010 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36218 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36261 | 1 | — | 0520-settings.js |
| updateChips | 36262 | 12 | — | 0520-settings.js |
| fitBar | 36282 | 6 | — | 0520-settings.js |
| fitEntry | 36307 | 27 | — | 0520-settings.js |
| fieldInSight | 36336 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36346 | 10 | — | 0520-settings.js |
| precisionOther | 36357 | 6 | — | 0520-settings.js |
| cycle | 36363 | 7 | — | 0520-settings.js |
| quickNow | 36374 | 1 | — | 0520-settings.js |
| quickSheet | 36375 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36397 | 6 | — | 0520-settings.js |
| saveSettings | 36408 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36426 | 5 | — | 0530-about.js |
| shareApp | 36432 | 6 | — | 0530-about.js |
| sendFeedback | 36440 | 9 | — | 0530-about.js |
| openAbout | 36449 | 51 | — | 0530-about.js |
| loadLicenses | 36501 | 10 | — | 0530-about.js |
| openLicenses | 36511 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36540 | 1 | — | 0540-pro.js |
| proPrompt | 36546 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36583 | 5 | — | 0540-pro.js |
| openTerms | 36591 | 1 | — | 0540-pro.js |
| cautionLine | 36597 | 4 | — | 0540-pro.js |
| joinSentences | 36602 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36607 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36619 | 1 | — | 0540-pro.js |
| PRO_LINE | 36621 | 24 | — | 0540-pro.js |
| PRO_INFO | 36646 | 32 | — | 0540-pro.js |
| proFeatures | 36682 | 7 | — | 0540-pro.js |
| proIco | 36712 | 6 | — | 0540-pro.js |
| freeFeatures | 36719 | 6 | — | 0540-pro.js |
| openPro | 36725 | 7 | — | 0540-pro.js |
| proStrip | 36736 | 18 | — | 0540-pro.js |
| fillPro | 36754 | 78 | — | 0540-pro.js |
| buyPro | 36832 | 4 | — | 0540-pro.js |
| restorePro | 36836 | 5 | — | 0540-pro.js |
| proChanged | 36842 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36858 | 30 | — | 0550-export.js |
| plainNumber | 36893 | 4 | — | 0550-export.js |
| clearHistImport | 36905 | 4 | histImport | 0550-export.js |
| importHistory | 36909 | 6 | histImport | 0550-export.js |
| csvContext | 36930 | 6 | — | 0550-export.js |
| readContext | 36936 | 13 | — | 0550-export.js |
| mapSnapshot | 36949 | 1 | — | 0550-export.js |
| fitFormOk | 36954 | 1 | — | 0550-export.js |
| histArith | 36955 | 1 | — | 0550-export.js |
| histValueOk | 36956 | 1 | — | 0550-export.js |
| saysExact | 36959 | 1 | — | 0550-export.js |
| keptValueOk | 36960 | 1 | — | 0550-export.js |
| histDec | 36968 | 1 | — | 0550-export.js |
| histKindCell | 36976 | 1 | — | 0550-export.js |
| histValueCell | 36984 | 1 | — | 0550-export.js |
| histSolFits | 36987 | 9 | — | 0550-export.js |
| histValueFits | 36999 | 21 | — | 0550-export.js |
| histToolFromFile | 37024 | 15 | — | 0550-export.js |
| exprForm | 37043 | 1 | — | 0550-export.js |
| histKeyExpr | 37044 | 1 | — | 0550-export.js |
| histFromComma | 37046 | 7 | — | 0550-export.js |
| histFromFile | 37057 | 6 | — | 0550-export.js |
| histExprFromFile | 37066 | 4 | — | 0550-export.js |
| histMinute | 37072 | 1 | — | 0550-export.js |
| histFileSame | 37085 | 23 | — | 0550-export.js |
| histAnswerKey | 37111 | 6 | — | 0550-export.js |
| histSameLine | 37120 | 2 | — | 0550-export.js |
| renumberRead | 37126 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37141 | 6 | — | 0550-export.js |
| parseHistoryFile | 37148 | 94 | — | 0550-export.js |
| histCsvKey | 37267 | 1 | — | 0550-export.js |
| readHistoryFile | 37276 | 85 | histPinned | 0550-export.js |
| historyFileText | 37365 | 1 | — | 0550-export.js |
| exportHistory | 37368 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37399 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37404 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37412 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37422 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37428 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37437 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37455 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37485 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37508 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37515 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37552 | 7 | — | 0570-back-pause.js |
| resetKeys | 37563 | 5 | — | 0570-back-pause.js |
| resetSheet | 37568 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37593 | 12 | — | 0570-back-pause.js |
| undoReady | 37607 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37611 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37613 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37616 | 7 | — | 0570-back-pause.js |
| resetAll | 37623 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37653 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37662 | 23 | — | 0570-back-pause.js |
| defsOf | 37685 | 1 | — | 0570-back-pause.js |
| namesGone | 37687 | 10 | — | 0570-back-pause.js |
| putBackLater | 37700 | 7 | — | 0570-back-pause.js |
| lostSheet | 37709 | 10 | — | 0570-back-pause.js |
| resetUndo | 37719 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37780 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37789 | 4 | — | 0570-back-pause.js |
| plainObj | 37793 | 1 | — | 0570-back-pause.js |
| keptInner | 37795 | 1 | — | 0570-back-pause.js |
| nameOk | 37797 | 1 | — | 0570-back-pause.js |
| textOk | 37798 | 1 | — | 0570-back-pause.js |
| defVarOk | 37799 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37800 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37803 | 2 | — | 0570-back-pause.js |
| backupValue | 37806 | 57 | — | 0570-back-pause.js |
| backupCheck | 37866 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37915 | 4 | — | 0570-back-pause.js |
| utf8Size | 37940 | 10 | — | 0570-back-pause.js |
| megabytes | 37950 | 1 | — | 0570-back-pause.js |
| groupedInt | 37951 | 1 | — | 0570-back-pause.js |
| backupOver | 37953 | 35 | — | 0570-back-pause.js |
| backupData | 37989 | 24 | — | 0570-back-pause.js |
| backupExport | 38013 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38050 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38064 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38082 | 13 | — | 0570-back-pause.js |
| backupArrived | 38096 | 7 | — | 0570-back-pause.js |
| backupSheet | 38104 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38134 | 1 | — | 0570-back-pause.js |
| defineEach | 38136 | 13 | — | 0570-back-pause.js |
| backupApply | 38149 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38200 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38201 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38234 | 3 | — | 0580-boot.js |
| activeSkin | 38237 | 1 | — | 0580-boot.js |
| skinFace | 38239 | 6 | — | 0580-boot.js |
| openSettingAt | 38246 | 8 | — | 0580-boot.js |
| openThemes | 38255 | 5 | — | 0580-boot.js |
| closeSkinTip | 38265 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38266 | 21 | skinTip | 0580-boot.js |
| tellBars | 38290 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38300 | 7 | — | 0580-boot.js |
| addKeyHint | 38308 | 4 | — | 0580-boot.js |
| syncKeyHints | 38312 | 6 | — | 0580-boot.js |
| fitKeyHints | 38320 | 13 | — | 0580-boot.js |
| applyTheme | 38334 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38365 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38390 | 19 | — | 0580-boot.js |
| chooseLanguage | 38412 | 5 | — | 0580-boot.js |
| langAutoLabel | 38418 | 5 | — | 0580-boot.js |
| langAutoNote | 38423 | 1 | — | 0580-boot.js |
| setLanguage | 38424 | 25 | — | 0580-boot.js |
| boot | 38473 | 29 | — | 0580-boot.js |
| startupMark | 38507 | 8 | — | 0580-boot.js |
| startEngine | 38515 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
