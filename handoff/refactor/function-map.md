# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,688、ページの関数の一番上の関数 1,763、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24391 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32447 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31464 | 683 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25807 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5598 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24135 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33339 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27252 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29270 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14486 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36126 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17843 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26462 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23220 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9506 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34430 | 189 | tools | 0480-tools-1.js |
| build3d | 20528 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22213 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21298 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18066 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23012 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11927 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31062 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27624 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17322 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34169 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17586 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18630 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4953 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15189 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12096 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1824 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2819 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29507 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1646 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11248 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1831 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2324 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27805 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8622 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2786 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27918 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31336 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1828 | 57 | 2 | keepLine, releaseKept |
| histSel | 1806 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1833 | 8 | 2 | liveCell, liveCellOff |
| page | 2115 | 7 | 2 | setPage, settingsChanged |
| sugData | 13238 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1808 | 5 | 2 | memAdd, memOp |
| backupTip | 38315 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1806 | 4 | 2 | closeNews, showNews |
| fromBand | 1834 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5527 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5527 | 3 | 2 | commit, commitWork |
| skinTip | 38380 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1806 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1833 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1904 | 2 | 2 | autoFold, foldKeys |
| refitT | 819 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 900 | 1 | 2 | openSettings, saveSettings |
| livePending | 1832 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5527 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12585 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13238 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37018 | 1 | 2 | clearHistImport, importHistory |
| S | 868 | 81 | 1 | openSettings |
| NF | 932 | 45 | 1 | applyNumFmt |
| commaMode | 932 | 30 | 1 | applyNumFmt |
| engineReady | 3530 | 11 | 1 | startEngine |
| ansNos | 1664 | 10 | 1 | setAnsNos |
| PRO | 1209 | 6 | 1 | proChanged |
| keysFolded | 2368 | 6 | 1 | foldKeys |
| rpnKeys | 2279 | 5 | 1 | buildKeypad |
| dualKeys | 2324 | 5 | 1 | applyDualKeys |
| histTouching | 1847 | 4 | 1 | histTouchEnd |
| digitsSeen | 28696 | 4 | 1 | digitsMark |
| histReveal | 1837 | 3 | 1 | revealHistLine |
| pinch | 1964 | 3 | 1 | bindPinch |
| engineName | 36532 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1832 | 2 | 1 | showPreview |
| progEl | 2496 | 2 | 1 | progBand |
| rpnEl | 2696 | 2 | 1 | rpnPaint |
| previewTimer | 3530 | 2 | 1 | exprChanged |
| busyTimer | 5527 | 2 | 1 | commitWork |
| flashTimer | 5891 | 2 | 1 | flashRecorded |
| iRad | 15595 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 797 | 1 | — | 0040-settings.js |
| clampText | 798 | 1 | — | 0040-settings.js |
| textFactor | 799 | 1 | — | 0040-settings.js |
| textScale | 800 | 1 | — | 0040-settings.js |
| histScale | 801 | 1 | — | 0040-settings.js |
| wrapMode | 809 | 1 | — | 0040-settings.js |
| wrapChars | 810 | 1 | — | 0040-settings.js |
| applyWrap | 811 | 5 | — | 0040-settings.js |
| applyTextSize | 820 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 836 | 5 | refitT | 0040-settings.js |
| setTextFactor | 843 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 914 | 4 | — | 0050-number-format.js |
| localeFormat | 921 | 11 | — | 0050-number-format.js |
| groupLike | 939 | 14 | — | 0050-number-format.js |
| applyNumFmt | 954 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 986 | 14 | — | 0050-number-format.js |
| isDigit | 1000 | 1 | — | 0050-number-format.js |
| ungroupDots | 1006 | 5 | — | 0050-number-format.js |
| unApart | 1014 | 1 | — | 0050-number-format.js |
| toInternal | 1015 | 12 | — | 0050-number-format.js |
| basedPoint | 1028 | 1 | — | 0050-number-format.js |
| toDisplay | 1033 | 1 | — | 0050-number-format.js |
| answerDisplay | 1035 | 1 | — | 0050-number-format.js |
| withSigns | 1036 | 7 | — | 0050-number-format.js |
| displayed | 1043 | 8 | — | 0050-number-format.js |
| mathSource | 1068 | 13 | — | 0050-number-format.js |
| commaMath | 1082 | 17 | — | 0050-number-format.js |
| decSign | 1100 | 1 | — | 0050-number-format.js |
| digitSpaces | 1112 | 27 | — | 0050-number-format.js |
| groupedRun | 1142 | 11 | — | 0050-number-format.js |
| barsProblem | 1156 | 5 | — | 0050-number-format.js |
| formatProblem | 1162 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1210 | 8 | — | 0060-pro.js |
| proOffered | 1218 | 1 | — | 0060-pro.js |
| hasPro | 1219 | 1 | — | 0060-pro.js |
| proGate | 1290 | 6 | — | 0060-pro.js |
| maxPrecision | 1296 | 1 | — | 0060-pro.js |
| try3dLeft | 1306 | 4 | — | 0060-pro.js |
| can3d | 1310 | 1 | — | 0060-pro.js |
| may3d | 1312 | 1 | — | 0060-pro.js |
| open3dOk | 1314 | 6 | — | 0060-pro.js |
| startTry3d | 1320 | 6 | — | 0060-pro.js |
| endTry3d | 1327 | 7 | — | 0060-pro.js |
| showTry3d | 1334 | 1 | — | 0060-pro.js |
| trycadLeft | 1339 | 1 | — | 0060-pro.js |
| trycadMark | 1343 | 1 | — | 0060-pro.js |
| trycadWasOn | 1344 | 1 | — | 0060-pro.js |
| cadOk | 1345 | 12 | — | 0060-pro.js |
| endTrycad | 1357 | 6 | — | 0060-pro.js |
| left3d | 1365 | 6 | — | 0060-pro.js |
| reviewApi | 1395 | 4 | — | 0060-pro.js |
| reviewRec | 1399 | 1 | — | 0060-pro.js |
| installTime | 1407 | 6 | — | 0060-pro.js |
| reviewWhy | 1414 | 22 | — | 0060-pro.js |
| reviewMoment | 1437 | 6 | — | 0060-pro.js |
| askReview | 1443 | 6 | — | 0060-pro.js |
| reviewNote | 1449 | 1 | — | 0060-pro.js |
| noteUse | 1455 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1460 | 9 | — | 0060-pro.js |
| reviewDone | 1470 | 7 | — | 0060-pro.js |
| decimalsOnly | 1484 | 1 | — | 0060-pro.js |
| optsFor | 1485 | 4 | — | 0060-pro.js |
| addNotes | 1492 | 4 | — | 0060-pro.js |
| exactBeside | 1499 | 4 | — | 0060-pro.js |
| plainerForms | 1503 | 18 | — | 0060-pro.js |
| engineOpts | 1521 | 7 | — | 0060-pro.js |
| timeLimit | 1551 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1569 | 14 | — | 0070-history.js |
| histLineCheck | 1611 | 16 | — | 0070-history.js |
| validAnsNo | 1627 | 1 | — | 0070-history.js |
| histNoOf | 1645 | 1 | — | 0070-history.js |
| numberLines | 1648 | 6 | histNo | 0070-history.js |
| ansSkip | 1663 | 1 | — | 0070-history.js |
| setAnsNos | 1672 | 4 | ansNos | 0070-history.js |
| ansOf | 1678 | 13 | — | 0070-history.js |
| ansFollowHistory | 1693 | 9 | — | 0070-history.js |
| ansOfNow | 1703 | 7 | — | 0070-history.js |
| keepAsAns | 1712 | 15 | — | 0070-history.js |
| ansAgain | 1727 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1750 | 6 | — | 0070-history.js |
| ansNowAt | 1757 | 6 | — | 0070-history.js |
| toAsk | 1778 | 1 | — | 0070-history.js |
| askUses | 1779 | 16 | — | 0070-history.js |
| saveHistoryNow | 1796 | 1 | — | 0070-history.js |
| trimHistory | 1799 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1858 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1864 | 1 | — | 0080-elements-1.js |
| histUser | 1865 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1866 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1892 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1907 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1918 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1940 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1946 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1965 | 1 | — | 0080-elements-1.js |
| pinchApply | 1968 | 9 | — | 0080-elements-1.js |
| freezeLong | 1981 | 9 | — | 0080-elements-1.js |
| thawLong | 1990 | 1 | — | 0080-elements-1.js |
| bindPinch | 1991 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2101 | 1 | — | 0080-elements-1.js |
| makeKey | 2140 | 46 | — | 0080-elements-1.js |
| bindPress | 2189 | 25 | — | 0080-elements-1.js |
| openVarPop | 2217 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2229 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2235 | 1 | — | 0080-elements-1.js |
| symPage | 2239 | 23 | — | 0080-elements-1.js |
| symFields | 2263 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2280 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2326 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2349 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2350 | 12 | — | 0080-elements-1.js |
| foldKeys | 2369 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2385 | 35 | — | 0080-elements-1.js |
| setPage | 2420 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2433 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2446 | 9 | — | 0080-elements-1.js |
| progOn | 2466 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2467 | 4 | — | 0080-elements-1.js |
| progType | 2472 | 7 | — | 0080-elements-1.js |
| progInt | 2480 | 5 | — | 0080-elements-1.js |
| progParts | 2485 | 11 | — | 0080-elements-1.js |
| progBand | 2497 | 10 | progEl | 0080-elements-1.js |
| progSave | 2507 | 1 | — | 0080-elements-1.js |
| rpnClean | 2523 | 10 | — | 0080-elements-1.js |
| rpnItem | 2534 | 8 | — | 0080-elements-1.js |
| rpnLine | 2543 | 1 | — | 0080-elements-1.js |
| rpnFill | 2545 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2552 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2559 | 1 | — | 0080-elements-1.js |
| rpnSave | 2561 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2562 | 1 | — | 0080-elements-1.js |
| rpnKey | 2566 | 7 | — | 0080-elements-1.js |
| rpnArg | 2576 | 14 | — | 0080-elements-1.js |
| rpnWork | 2593 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2603 | 1 | — | 0080-elements-1.js |
| rpnTake | 2604 | 16 | — | 0080-elements-1.js |
| rpnOp | 2620 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2645 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2656 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2667 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2673 | 7 | — | 0080-elements-1.js |
| rpnShown | 2684 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2697 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2726 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2729 | 6 | — | 0080-elements-1.js |
| progRefresh | 2736 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2741 | 37 | — | 0080-elements-1.js |
| offerUndo | 2787 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2792 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2810 | 6 | — | 0080-elements-1.js |
| nfOpts | 2820 | 1 | — | 0080-elements-1.js |
| tgt | 2824 | 1 | — | 0080-elements-1.js |
| boxed | 2824 | 1 | — | 0080-elements-1.js |
| targetChanged | 2827 | 1 | — | 0080-elements-1.js |
| boxSelected | 2829 | 1 | — | 0080-elements-1.js |
| insert | 2832 | 34 | — | 0080-elements-1.js |
| naturalKey | 2871 | 17 | — | 0080-elements-1.js |
| naturalMove | 2890 | 11 | — | 0080-elements-1.js |
| mlOn | 2909 | 1 | — | 0080-elements-1.js |
| mlSetup | 2920 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2951 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2953 | 1 | — | 0080-elements-1.js |
| mlFromField | 2957 | 22 | — | 0080-elements-1.js |
| mlPlain | 2979 | 5 | — | 0080-elements-1.js |
| mlChanged | 2986 | 9 | — | 0080-elements-1.js |
| mlText | 2995 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2996 | 2 | — | 0080-elements-1.js |
| mlWords | 2999 | 5 | — | 0080-elements-1.js |
| mlInsert | 3005 | 14 | — | 0080-elements-1.js |
| mlAction | 3020 | 8 | — | 0080-elements-1.js |
| action | 3028 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3118 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3237 | 14 | — | 0080-elements-1.js |
| autosize | 3251 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3273 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3280 | 15 | — | 0080-elements-1.js |
| revealX | 3295 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3318 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3353 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3354 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3390 | 1 | — | 0086-key-modes.js |
| kmParen | 3392 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3398 | 5 | — | 0086-key-modes.js |
| kmBuild | 3403 | 12 | — | 0086-key-modes.js |
| kmTitle | 3415 | 1 | — | 0086-key-modes.js |
| kmChoose | 3416 | 5 | — | 0086-key-modes.js |
| kmSet | 3421 | 4 | — | 0086-key-modes.js |
| kmSync | 3426 | 22 | — | 0086-key-modes.js |
| kmLeave | 3449 | 1 | — | 0086-key-modes.js |
| focusExpr | 3450 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3464 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3483 | 9 | — | 0090-elements-2.js |
| givenExpr | 3499 | 21 | — | 0090-elements-2.js |
| normalizeField | 3520 | 7 | — | 0090-elements-2.js |
| noteField | 3537 | 9 | — | 0090-elements-2.js |
| stepField | 3546 | 13 | — | 0090-elements-2.js |
| syncTyping | 3561 | 1 | — | 0090-elements-2.js |
| exprChanged | 3562 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3583 | 1 | — | 0090-elements-2.js |
| asRead | 3584 | 1 | — | 0090-elements-2.js |
| treeProblem | 3586 | 22 | — | 0090-elements-2.js |
| isOpen | 3609 | 1 | — | 0090-elements-2.js |
| updateMathView | 3613 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3646 | 9 | — | 0090-elements-2.js |
| mathMarks | 3658 | 9 | — | 0090-elements-2.js |
| naturalSource | 3671 | 8 | — | 0090-elements-2.js |
| revealAt | 3679 | 10 | — | 0090-elements-2.js |
| revealIn | 3690 | 5 | — | 0090-elements-2.js |
| inputNotes | 3740 | 70 | — | 0090-elements-2.js |
| withNotes | 3812 | 10 | — | 0090-elements-2.js |
| previewFor | 3824 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3849 | 9 | — | 0090-elements-2.js |
| previewRefs | 3861 | 9 | — | 0090-elements-2.js |
| runPreview | 3870 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3907 | 16 | — | 0090-elements-2.js |
| resultOf | 3925 | 1 | — | 0090-elements-2.js |
| shownText | 3926 | 6 | — | 0090-elements-2.js |
| displayResult | 3932 | 6 | — | 0090-elements-2.js |
| copyResultText | 3940 | 5 | — | 0090-elements-2.js |
| latexOf | 3948 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3982 | 20 | — | 0090-elements-2.js |
| ungroupText | 4004 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4010 | 4 | — | 0090-elements-2.js |
| resultText | 4014 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4025 | 40 | — | 0090-elements-2.js |
| supText | 4078 | 1 | — | 0090-elements-2.js |
| topApprox | 4080 | 13 | — | 0090-elements-2.js |
| resultLines | 4094 | 7 | — | 0090-elements-2.js |
| hasUnits | 4102 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4108 | 7 | — | 0090-elements-2.js |
| numberNodes | 4118 | 41 | — | 0090-elements-2.js |
| plainInto | 4160 | 14 | — | 0090-elements-2.js |
| groupText | 4180 | 14 | — | 0090-elements-2.js |
| mathWords | 4198 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4262 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4293 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4330 | 7 | — | 0090-elements-2.js |
| showResult | 4337 | 20 | — | 0090-elements-2.js |
| showReply | 4357 | 1 | — | 0090-elements-2.js |
| fitLines | 4360 | 33 | — | 0090-elements-2.js |
| isMathWord | 4396 | 1 | — | 0090-elements-2.js |
| mathResult | 4399 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4610 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4611 | 6 | — | 0090-elements-2.js |
| argName | 4697 | 8 | — | 0090-elements-2.js |
| argNames | 4705 | 1 | — | 0090-elements-2.js |
| kindText | 4706 | 7 | — | 0090-elements-2.js |
| localMessage | 4715 | 16 | — | 0090-elements-2.js |
| sayable | 4739 | 1 | — | 0090-elements-2.js |
| POLE | 4740 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4741 | 1 | — | 0090-elements-2.js |
| typedCall | 4743 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4747 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4758 | 1 | — | 0100-giac-1.js |
| casKind | 4762 | 4 | — | 0100-giac-1.js |
| lateReply | 4766 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4768 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4781 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4782 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4792 | 7 | — | 0100-giac-1.js |
| casHint | 4800 | 13 | — | 0100-giac-1.js |
| casLoad | 4816 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4820 | 9 | — | 0100-giac-1.js |
| casFailText | 4831 | 1 | — | 0100-giac-1.js |
| casPlain | 4838 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4839 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4844 | 6 | — | 0100-giac-1.js |
| casChecks | 4853 | 1 | — | 0100-giac-1.js |
| casSame | 4854 | 1 | — | 0100-giac-1.js |
| casClose | 4854 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4855 | 1 | — | 0100-giac-1.js |
| casCheck | 4855 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4862 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4892 | 21 | — | 0100-giac-1.js |
| casAngled | 4918 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4924 | 16 | — | 0100-giac-1.js |
| casSigned | 4943 | 9 | — | 0100-giac-1.js |
| casTry | 4953 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5101 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5124 | 64 | — | 0100-giac-1.js |
| whyNone | 5189 | 6 | — | 0100-giac-1.js |
| topArgs | 5196 | 10 | — | 0100-giac-1.js |
| orderNote | 5208 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5211 | 1 | — | 0100-giac-1.js |
| engineForm | 5212 | 1 | — | 0100-giac-1.js |
| exactAgain | 5223 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5234 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5272 | 15 | — | 0100-giac-1.js |
| quantityName | 5287 | 1 | — | 0100-giac-1.js |
| dimText | 5289 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5301 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5311 | 11 | — | 0100-giac-1.js |
| targetOf | 5322 | 11 | — | 0100-giac-1.js |
| dimSum | 5334 | 1 | — | 0100-giac-1.js |
| powersOf | 5335 | 1 | — | 0100-giac-1.js |
| sourceOf | 5337 | 12 | — | 0100-giac-1.js |
| showUnitLine | 5380 | 25 | — | 0100-giac-1.js |
| showPreview | 5413 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5425 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5426 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5427 | 36 | — | 0100-giac-1.js |
| inchHint | 5466 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5480 | 1 | — | 0100-giac-1.js |
| symbolNote | 5483 | 21 | — | 0100-giac-1.js |
| inNote | 5505 | 4 | — | 0100-giac-1.js |
| inchNote | 5509 | 10 | — | 0100-giac-1.js |
| cutMessage | 5520 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5542 | 1 | — | 0100-giac-1.js |
| fieldStep | 5543 | 1 | — | 0100-giac-1.js |
| later | 5544 | 1 | — | 0100-giac-1.js |
| waits | 5545 | 1 | — | 0100-giac-1.js |
| commit | 5566 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5585 | 7 | — | 0100-giac-1.js |
| exactCame | 5595 | 3 | — | 0100-giac-1.js |
| commitWork | 5598 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5883 | 1 | — | 0100-giac-1.js |
| keptStale | 5884 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5888 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5892 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5902 | 12 | — | 0100-giac-1.js |
| keepLine | 5914 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5955 | 20 | — | 0100-giac-1.js |
| releaseKept | 5977 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6009 | 1 | — | 0100-giac-1.js |
| keptCut | 6016 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6067 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6092 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6120 | 16 | — | 0100-giac-1.js |
| definitionMade | 6136 | 27 | — | 0100-giac-1.js |
| setInput | 6163 | 12 | — | 0100-giac-1.js |
| hasAns | 6181 | 1 | — | 0110-giac-2.js |
| ansResolved | 6182 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6203 | 7 | — | 0110-giac-2.js |
| announce | 6235 | 7 | — | 0110-giac-2.js |
| formBoxes | 6268 | 1 | — | 0110-giac-2.js |
| cfRow | 6270 | 1 | — | 0110-giac-2.js |
| cfCol | 6271 | 1 | — | 0110-giac-2.js |
| cfOp | 6272 | 1 | — | 0110-giac-2.js |
| cfBig | 6273 | 1 | — | 0110-giac-2.js |
| cfT | 6274 | 1 | — | 0110-giac-2.js |
| cfLbl | 6275 | 1 | — | 0110-giac-2.js |
| textWidth | 6375 | 1 | — | 0110-giac-2.js |
| cfTeX | 6377 | 1 | — | 0110-giac-2.js |
| renderTeX | 6378 | 4 | — | 0110-giac-2.js |
| scanBox | 6386 | 11 | — | 0110-giac-2.js |
| boxText | 6398 | 5 | — | 0110-giac-2.js |
| asUnknown | 6406 | 5 | — | 0110-giac-2.js |
| formUnknown | 6414 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6416 | 9 | — | 0110-giac-2.js |
| formVar | 6426 | 5 | — | 0110-giac-2.js |
| formValue | 6431 | 10 | — | 0110-giac-2.js |
| eqNames | 6442 | 4 | — | 0110-giac-2.js |
| countEq | 6446 | 1 | — | 0110-giac-2.js |
| formProblems | 6448 | 36 | — | 0110-giac-2.js |
| formMissing | 6485 | 9 | — | 0110-giac-2.js |
| openForm | 6495 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6618 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6680 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6704 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6754 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6758 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6793 | 7 | — | 0110-giac-2.js |
| showCellPos | 6800 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6805 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6834 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6844 | 1 | — | 0110-giac-2.js |
| buildEquations | 6845 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6879 | 2 | — | 0110-giac-2.js |
| removeEquation | 6881 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6892 | 6 | — | 0110-giac-2.js |
| eqSide | 6899 | 5 | — | 0110-giac-2.js |
| solveExpr | 6904 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6918 | 4 | — | 0110-giac-2.js |
| closeForm | 6922 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6934 | 4 | — | 0110-giac-2.js |
| focusBox | 6941 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6950 | 11 | — | 0110-giac-2.js |
| formEnter | 6964 | 17 | — | 0110-giac-2.js |
| formChanged | 6981 | 68 | — | 0110-giac-2.js |
| revealResult | 7053 | 14 | — | 0110-giac-2.js |
| formInsert | 7068 | 17 | — | 0110-giac-2.js |
| formCalculate | 7085 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7118 | 8 | — | 0110-giac-2.js |
| formRestore | 7126 | 8 | — | 0110-giac-2.js |
| formRemember | 7135 | 19 | — | 0110-giac-2.js |
| keepDraft | 7157 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7162 | 5 | — | 0110-giac-2.js |
| formStep | 7168 | 14 | — | 0110-giac-2.js |
| formClear | 7182 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7193 | 23 | — | 0110-giac-2.js |
| matrixCells | 7217 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7227 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7240 | 8 | — | 0110-giac-2.js |
| tableIn | 7257 | 18 | — | 0110-giac-2.js |
| splitRow | 7275 | 1 | — | 0110-giac-2.js |
| pasteValue | 7282 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7290 | 10 | — | 0110-giac-2.js |
| pastedValues | 7301 | 7 | — | 0110-giac-2.js |
| pastedCells | 7309 | 8 | — | 0110-giac-2.js |
| pasteText | 7319 | 6 | — | 0110-giac-2.js |
| clipApi | 7328 | 1 | — | 0110-giac-2.js |
| clipShow | 7331 | 4 | — | 0110-giac-2.js |
| clipLook | 7335 | 8 | — | 0110-giac-2.js |
| clipPaste | 7343 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7356 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7425 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7434 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7463 | 27 | — | 0110-giac-2.js |
| parseBlock | 7491 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7505 | 21 | — | 0110-giac-2.js |
| formPaste | 7526 | 28 | — | 0110-giac-2.js |
| splitTop | 7556 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7567 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7610 | 9 | — | 0110-giac-2.js |
| hasX | 7625 | 1 | — | 0110-giac-2.js |
| r6 | 7626 | 1 | — | 0110-giac-2.js |
| eqVars | 7627 | 4 | — | 0110-giac-2.js |
| formGraphable | 7631 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7651 | 12 | — | 0110-giac-2.js |
| around | 7663 | 1 | — | 0110-giac-2.js |
| pairText | 7664 | 1 | — | 0110-giac-2.js |
| formGraph | 7665 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7749 | 11 | — | 0120-giac-3.js |
| plotSystem | 7761 | 15 | — | 0120-giac-3.js |
| matrixRows | 7787 | 15 | — | 0120-giac-3.js |
| graphRoute | 7802 | 39 | — | 0120-giac-3.js |
| graphOf | 7841 | 23 | — | 0120-giac-3.js |
| graphLabel | 7865 | 2 | — | 0120-giac-3.js |
| plottable | 7872 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7881 | 1 | — | 0120-giac-3.js |
| beforeClose | 7883 | 4 | — | 0120-giac-3.js |
| selectBox | 7889 | 17 | — | 0120-giac-3.js |
| firstPart | 7908 | 1 | — | 0120-giac-3.js |
| referenceParts | 7922 | 1 | — | 0120-giac-3.js |
| referenceText | 7923 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7924 | 1 | — | 0120-giac-3.js |
| lineRefs | 7926 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7927 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7954 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7976 | 1 | — | 0120-giac-3.js |
| refsPut | 7978 | 22 | — | 0120-giac-3.js |
| putAns | 8004 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8015 | 1 | — | 0120-giac-3.js |
| isOwnName | 8026 | 1 | — | 0120-giac-3.js |
| ansApart | 8027 | 1 | — | 0120-giac-3.js |
| ansFixed | 8028 | 12 | — | 0120-giac-3.js |
| ansNot | 8040 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8054 | 1 | — | 0120-giac-3.js |
| hasConstant | 8087 | 4 | — | 0120-giac-3.js |
| rowValue | 8092 | 9 | — | 0120-giac-3.js |
| insertText | 8105 | 1 | — | 0120-giac-3.js |
| wrapValue | 8106 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8109 | 7 | — | 0120-giac-3.js |
| roundHowText | 8117 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8123 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8129 | 1 | — | 0120-giac-3.js |
| sureZeros | 8134 | 5 | — | 0120-giac-3.js |
| farFrom | 8140 | 8 | — | 0120-giac-3.js |
| halfUlp | 8149 | 1 | — | 0120-giac-3.js |
| keptValue | 8157 | 10 | — | 0120-giac-3.js |
| applyUnc | 8169 | 1 | — | 0120-giac-3.js |
| settlePM | 8174 | 1 | — | 0120-giac-3.js |
| settleUnc | 8179 | 23 | — | 0120-giac-3.js |
| pmRight | 8219 | 1 | — | 0120-giac-3.js |
| lossKind | 8220 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8235 | 1 | — | 0120-giac-3.js |
| lossFound | 8239 | 18 | — | 0120-giac-3.js |
| settleLoss | 8259 | 35 | — | 0120-giac-3.js |
| lossPreview | 8296 | 6 | — | 0120-giac-3.js |
| decParts | 8304 | 1 | — | 0120-giac-3.js |
| sigDigits | 8306 | 1 | — | 0120-giac-3.js |
| roundSig | 8308 | 1 | — | 0120-giac-3.js |
| decAgree | 8310 | 1 | — | 0120-giac-3.js |
| curPrecision | 8312 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8316 | 1 | — | 0120-giac-3.js |
| ansBack | 8332 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8350 | 1 | — | 0120-giac-3.js |
| bigGet | 8356 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8359 | 1 | — | 0120-giac-3.js |
| bigTried | 8360 | 1 | — | 0120-giac-3.js |
| hpGet | 8361 | 1 | — | 0120-giac-3.js |
| selUnc | 8365 | 5 | — | 0120-giac-3.js |
| lineUsable | 8371 | 1 | — | 0120-giac-3.js |
| refApprox | 8373 | 7 | — | 0120-giac-3.js |
| refineRefs | 8384 | 36 | — | 0120-giac-3.js |
| askExact | 8426 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8434 | 10 | — | 0120-giac-3.js |
| knowSure | 8446 | 26 | — | 0120-giac-3.js |
| sureRefs | 8473 | 6 | — | 0120-giac-3.js |
| lineAgain | 8484 | 1 | — | 0120-giac-3.js |
| ungrouped | 8485 | 1 | — | 0120-giac-3.js |
| bigExact | 8486 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8527 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8539 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8545 | 4 | — | 0120-giac-3.js |
| insertResult | 8550 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8589 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8598 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8600 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8606 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8607 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8615 | 1 | — | 0120-giac-3.js |
| renderHistory | 8623 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8662 | 4 | — | 0120-giac-3.js |
| drawOlder | 8666 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8681 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8685 | 12 | — | 0120-giac-3.js |
| historyItem | 8698 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8761 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8787 | 16 | — | 0120-giac-3.js |
| oneItems | 8810 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8811 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8812 | 11 | — | 0120-giac-3.js |
| oneLines | 8823 | 14 | — | 0120-giac-3.js |
| edgeFade | 8839 | 6 | — | 0120-giac-3.js |
| fadeSel | 8849 | 1 | — | 0120-giac-3.js |
| fadesIn | 8850 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8863 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8875 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8906 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8958 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8959 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8967 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9002 | 1 | — | 0120-giac-3.js |
| historyMenu | 9003 | 93 | — | 0120-giac-3.js |
| functionOfX | 9099 | 8 | — | 0120-giac-3.js |
| outerParens | 9108 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9127 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9186 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9196 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9206 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9219 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9224 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9236 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9238 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9251 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9254 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9274 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9280 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9281 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9288 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9318 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9319 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9323 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9341 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9459 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9506 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9697 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9759 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9794 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9815 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10929 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10943 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10946 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10952 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10953 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10970 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10974 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10975 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10987 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10997 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11059 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11099 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11232 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11274 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11281 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11282 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11294 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11295 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11296 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11297 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11303 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11329 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11340 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11354 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11422 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11464 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11473 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11482 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11491 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11501 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11517 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11525 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11531 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11547 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11552 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11564 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11565 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11567 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11570 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11576 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11589 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11590 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11592 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11599 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11617 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11628 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11633 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11647 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11663 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11670 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11678 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11679 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11728 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11730 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11777 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11795 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11803 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11824 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11825 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11838 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11854 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11888 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11902 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11909 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11910 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11922 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11927 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12088 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12098 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12116 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12125 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12146 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12152 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12173 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12179 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12189 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12204 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12236 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12241 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12280 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12310 | 4 | — | 0150-a-line-of-the.js |
| layers | 12314 | 17 | — | 0150-a-line-of-the.js |
| panel | 12333 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12378 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12453 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12461 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12478 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12529 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12559 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12586 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12591 | 14 | — | 0160-examples.js |
| runStarter | 12605 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12615 | 1 | — | 0160-examples.js |
| useExample | 12757 | 4 | — | 0160-examples.js |
| openExamples | 12761 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12797 | 8 | — | 0170-catalogs.js |
| readCatalog | 12805 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12859 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12867 | 7 | — | 0170-catalogs.js |
| catName | 12915 | 1 | — | 0170-catalogs.js |
| openCatalog | 13077 | 68 | — | 0170-catalogs.js |
| localName | 13150 | 8 | — | 0170-catalogs.js |
| catalogRow | 13158 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13198 | 6 | — | 0170-catalogs.js |
| argSep | 13206 | 1 | — | 0170-catalogs.js |
| syntaxText | 13207 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13218 | 4 | — | 0170-catalogs.js |
| useItem | 13222 | 5 | — | 0170-catalogs.js |
| unitText | 13265 | 5 | — | 0170-catalogs.js |
| loadSugData | 13270 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13277 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13305 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13321 | 15 | — | 0170-catalogs.js |
| unitsIn | 13338 | 14 | — | 0170-catalogs.js |
| unitNote | 13352 | 1 | — | 0170-catalogs.js |
| conversionChips | 13380 | 13 | — | 0170-catalogs.js |
| nameChips | 13395 | 40 | — | 0170-catalogs.js |
| unitCategory | 13436 | 4 | — | 0170-catalogs.js |
| showSuggest | 13440 | 11 | — | 0170-catalogs.js |
| applySuggest | 13452 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13479 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13521 | 62 | — | 0170-catalogs.js |
| argContext | 13589 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13607 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13644 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13676 | 1 | — | 0180-plot.js |
| topParts | 13678 | 12 | — | 0180-plot.js |
| topEquals | 13691 | 9 | — | 0180-plot.js |
| polarText | 13701 | 1 | — | 0180-plot.js |
| lineItems | 13703 | 28 | — | 0180-plot.js |
| equal2dKey | 13735 | 1 | — | 0180-plot.js |
| equal2dFor | 13736 | 9 | — | 0180-plot.js |
| plotItems | 13745 | 7 | — | 0180-plot.js |
| itemDefines | 13755 | 1 | — | 0180-plot.js |
| boxKind | 13770 | 1 | — | 0180-plot.js |
| tRange | 13772 | 1 | — | 0180-plot.js |
| sampleCurve | 13774 | 28 | — | 0180-plot.js |
| marchCells | 13804 | 48 | — | 0180-plot.js |
| gridAxis | 13852 | 1 | — | 0180-plot.js |
| computeImplicit | 13854 | 50 | — | 0180-plot.js |
| implicitWindow | 13905 | 8 | — | 0180-plot.js |
| shownExpr | 13916 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13928 | 1 | — | 0190-sliders.js |
| fkLetters | 13931 | 4 | — | 0190-sliders.js |
| sliderLetters | 13935 | 10 | — | 0190-sliders.js |
| withSliders | 13946 | 4 | — | 0190-sliders.js |
| sliderOf | 13953 | 9 | — | 0190-sliders.js |
| sliderSet | 13962 | 5 | — | 0190-sliders.js |
| sliderValues | 13967 | 5 | — | 0190-sliders.js |
| sliderShown | 13972 | 1 | — | 0190-sliders.js |
| sliderBox | 13975 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14103 | 22 | — | 0190-sliders.js |
| sliderGif | 14127 | 39 | — | 0190-sliders.js |
| frameWithBand | 14167 | 12 | — | 0190-sliders.js |
| closedCurve | 14181 | 6 | — | 0190-sliders.js |
| selfCrossings | 14193 | 35 | — | 0190-sliders.js |
| crossesItself | 14228 | 40 | — | 0190-sliders.js |
| polarCover | 14277 | 42 | — | 0190-sliders.js |
| overlapShare | 14319 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14359 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14390 | 1 | — | 0190-sliders.js |
| curveValue | 14391 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14412 | 23 | — | 0190-sliders.js |
| computeCurves | 14435 | 12 | — | 0190-sliders.js |
| curvesBox | 14448 | 8 | — | 0190-sliders.js |
| drawCurves | 14456 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14476 | 10 | — | 0190-sliders.js |
| openPlot | 14486 | 212 | — | 0190-sliders.js |
| openPlotWith | 14706 | 30 | — | 0190-sliders.js |
| askEngine | 14741 | 4 | — | 0190-sliders.js |
| askNumber | 14750 | 4 | — | 0190-sliders.js |
| askText | 14756 | 1 | — | 0190-sliders.js |
| withoutC | 14760 | 8 | — | 0190-sliders.js |
| applyPending | 14769 | 45 | — | 0190-sliders.js |
| compute | 14814 | 98 | — | 0190-sliders.js |
| autoView | 14912 | 50 | — | 0190-sliders.js |
| ctlRoom | 14963 | 4 | — | 0190-sliders.js |
| withoutRoom | 14968 | 5 | — | 0190-sliders.js |
| gifRoom | 14974 | 5 | — | 0190-sliders.js |
| niceStep | 14979 | 6 | — | 0190-sliders.js |
| fmt | 14986 | 7 | — | 0190-sliders.js |
| gridValues | 14995 | 8 | — | 0190-sliders.js |
| viewOk | 15004 | 4 | — | 0190-sliders.js |
| draw | 15008 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15119 | 27 | — | 0190-sliders.js |
| shortValue | 15148 | 10 | — | 0190-sliders.js |
| zoom | 15158 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15189 | 134 | — | 0190-sliders.js |
| showPoint | 15323 | 22 | — | 0190-sliders.js |
| setItems | 15346 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15378 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15426 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15427 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15432 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15448 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15452 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15453 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15468 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15497 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15507 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15532 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15593 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15598 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15599 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15601 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15605 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15616 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15627 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15637 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15663 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15681 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15705 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15717 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15726 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15731 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15739 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15759 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15782 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15790 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15792 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15806 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15832 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15834 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15840 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15855 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15863 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15865 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15885 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15908 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15914 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15921 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15943 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15974 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15980 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15990 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16022 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16042 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16044 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16054 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16072 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16080 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16087 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16104 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16116 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16129 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16131 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16136 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16142 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16143 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16145 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16146 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16153 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16163 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16171 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16223 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16228 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16236 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16251 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16283 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16351 | 62 | — | 0230-area.js |
| syncAreaBox | 16414 | 8 | — | 0230-area.js |
| setAreaOpen | 16424 | 11 | — | 0230-area.js |
| revToggled | 16437 | 11 | — | 0230-area.js |
| revFailed | 16456 | 6 | — | 0230-area.js |
| revLit | 16462 | 1 | — | 0230-area.js |
| revTo3d | 16463 | 25 | — | 0230-area.js |
| revHint | 16490 | 13 | — | 0230-area.js |
| revReady | 16505 | 7 | — | 0230-area.js |
| buildShapes | 16516 | 27 | — | 0230-area.js |
| buildShapes2d | 16543 | 1 | — | 0230-area.js |
| drawShape2d | 16546 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16558 | 23 | — | 0230-area.js |
| areaG | 16581 | 1 | — | 0230-area.js |
| areaTyped | 16585 | 1 | — | 0230-area.js |
| areaPairChanged | 16586 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16658 | 16 | — | 0230-area.js |
| findCrossings | 16678 | 44 | — | 0230-area.js |
| crossingsOver | 16725 | 12 | — | 0230-area.js |
| niceNumber | 16739 | 14 | — | 0230-area.js |
| short | 16753 | 1 | — | 0230-area.js |
| splitRoots | 16755 | 8 | — | 0230-area.js |
| computeArea | 16766 | 11 | — | 0230-area.js |
| areaNotDrawn | 16778 | 10 | — | 0230-area.js |
| areaKey | 16789 | 4 | — | 0230-area.js |
| showAreaMode | 16793 | 7 | — | 0230-area.js |
| setAreaMode | 16800 | 11 | — | 0230-area.js |
| revealArea | 16812 | 9 | — | 0230-area.js |
| computeAreaOnly | 16822 | 95 | — | 0230-area.js |
| seriesY | 16919 | 11 | — | 0230-area.js |
| drawArea | 16930 | 88 | — | 0230-area.js |
| fmtK | 17019 | 5 | — | 0230-area.js |
| revState | 17025 | 4 | — | 0230-area.js |
| revUndoable | 17029 | 12 | — | 0230-area.js |
| revRestore | 17041 | 7 | — | 0230-area.js |
| revOpen | 17049 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17068 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17069 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17071 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17076 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17088 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17091 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17104 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17119 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17168 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17175 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17182 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17193 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17216 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17237 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17251 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17261 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17265 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17320 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17322 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17468 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17495 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17586 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17732 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17764 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17777 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17793 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17794 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17796 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17808 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17821 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17828 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17832 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17843 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18049 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18066 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18232 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18250 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18253 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18277 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18297 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18304 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18329 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18342 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18408 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18521 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18556 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18569 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18599 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18621 | 1 | — | 0260-volume.js |
| shapeTo3d | 18623 | 7 | — | 0260-volume.js |
| buildVolume3d | 18630 | 143 | — | 0260-volume.js |
| volumeAuto | 18775 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18787 | 6 | — | 0260-volume.js |
| drawSphere | 18795 | 26 | — | 0260-volume.js |
| clearVolume | 18822 | 8 | — | 0260-volume.js |
| setVolumeShade | 18832 | 15 | — | 0260-volume.js |
| solidNow | 18855 | 7 | — | 0260-volume.js |
| showSolidValues | 18862 | 17 | — | 0260-volume.js |
| solidRefresh | 18880 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18885 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18892 | 30 | — | 0260-volume.js |
| volumeSetup | 18923 | 10 | — | 0260-volume.js |
| realRegion | 18943 | 10 | — | 0260-volume.js |
| findRealRegion | 18953 | 58 | — | 0260-volume.js |
| signChanges | 19012 | 9 | — | 0260-volume.js |
| polar | 19021 | 1 | — | 0260-volume.js |
| regionExpr | 19024 | 6 | — | 0260-volume.js |
| regionNumeric | 19032 | 10 | — | 0260-volume.js |
| regionDigits | 19043 | 1 | — | 0260-volume.js |
| regionExact | 19049 | 1 | — | 0260-volume.js |
| regionIntegral | 19052 | 8 | — | 0260-volume.js |
| aboutValue | 19061 | 1 | — | 0260-volume.js |
| computeVolume | 19064 | 32 | — | 0260-volume.js |
| encOffer | 19099 | 9 | — | 0260-volume.js |
| computeSurface | 19110 | 71 | — | 0260-volume.js |
| encD | 19204 | 1 | — | 0260-volume.js |
| encGrid | 19206 | 5 | — | 0260-volume.js |
| encParts | 19212 | 22 | — | 0260-volume.js |
| encEdge | 19236 | 14 | — | 0260-volume.js |
| nearSimples | 19251 | 12 | — | 0260-volume.js |
| nearSimple | 19263 | 1 | — | 0260-volume.js |
| shiftSq | 19265 | 1 | — | 0260-volume.js |
| encValues | 19267 | 1 | — | 0260-volume.js |
| encRound | 19269 | 39 | — | 0260-volume.js |
| encRect | 19310 | 33 | — | 0260-volume.js |
| encSum | 19345 | 28 | — | 0260-volume.js |
| encNumeric | 19375 | 6 | — | 0260-volume.js |
| encText | 19382 | 12 | — | 0260-volume.js |
| encExpr | 19396 | 13 | — | 0260-volume.js |
| encIntegral | 19411 | 20 | — | 0260-volume.js |
| encRegion | 19434 | 34 | — | 0260-volume.js |
| computeEnclosed | 19469 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19559 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19560 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19573 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19585 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19606 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19608 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19708 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19781 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19798 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19798 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19800 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19808 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19823 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19831 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19837 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19872 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19882 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19894 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19978 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19984 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19993 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20072 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20074 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20083 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20108 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20139 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20205 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20225 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20238 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20249 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20250 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20256 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20314 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20315 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20315 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20316 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20317 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20318 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20319 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20356 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20370 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20371 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20377 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20401 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20410 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20445 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20452 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20455 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20462 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20480 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20487 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20515 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20522 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20527 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20528 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20716 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20729 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20779 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20787 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20803 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20837 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20855 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20856 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20863 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20869 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20881 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20886 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20901 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20920 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20941 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20991 | 10 | — | 0290-3d-plot-1.js |
| labText | 21002 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21005 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21006 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21017 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21032 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21037 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21056 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21071 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21100 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21102 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21104 | 1 | — | 0290-3d-plot-1.js |
| digits | 21106 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21116 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21120 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21127 | 29 | — | 0290-3d-plot-1.js |
| digText | 21157 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21166 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21168 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21170 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21174 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21186 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21266 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21275 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21291 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21298 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21471 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21498 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21527 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21548 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21560 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21573 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21586 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21644 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21647 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21676 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21754 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21785 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21826 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21871 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21878 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21884 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21893 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21898 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21904 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21905 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21906 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21910 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21911 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21912 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21920 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21972 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21996 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22053 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22083 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22116 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22140 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22147 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22206 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22213 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22424 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22443 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22486 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22489 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22490 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22492 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22496 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22502 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22617 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22666 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22686 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22821 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22834 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22891 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23012 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23177 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23220 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23421 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23442 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23444 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23455 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23474 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23505 | 1 | — | 0310-3d-plot-3.js |
| pp | 23507 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23510 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23517 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23527 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23534 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23572 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23612 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23620 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23627 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23657 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23659 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23666 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23683 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23697 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23772 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23887 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23957 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23986 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24039 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24064 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24123 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24135 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24387 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24391 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25178 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25191 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25212 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25243 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25463 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25464 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25466 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25475 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25476 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25478 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25481 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25482 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25488 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25499 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25500 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25513 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25546 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25560 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25580 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25603 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25627 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25647 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25664 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25669 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25675 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25689 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25690 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25707 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25733 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25744 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25768 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25781 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25807 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26347 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26353 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26355 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26374 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26432 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26436 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26442 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26450 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26462 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26667 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26729 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26732 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26735 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26736 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26737 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26763 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26770 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26782 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26791 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26811 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26834 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26840 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26844 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26863 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26901 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26945 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26979 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26981 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26982 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26988 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26990 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27002 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27015 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27027 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27038 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27057 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27070 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27092 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27099 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27111 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27116 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27161 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27189 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27204 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27252 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27475 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27500 | 14 | — | 0380-user-definitions.js |
| noteNames | 27515 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27534 | 8 | — | 0380-user-definitions.js |
| noArgument | 27543 | 1 | — | 0380-user-definitions.js |
| savedForm | 27545 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27550 | 30 | — | 0380-user-definitions.js |
| renameDef | 27584 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27595 | 5 | — | 0380-user-definitions.js |
| defsNow | 27601 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27607 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27623 | 1 | — | 0380-user-definitions.js |
| openDefs | 27624 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27779 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27787 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27806 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27834 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27844 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27845 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27854 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27865 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27875 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27919 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27940 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27952 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27965 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27978 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27979 | 28 | — | 0400-history-search-selection.js |
| selKey | 28012 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28013 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28037 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28062 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28070 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28099 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28107 | 12 | — | 0400-history-search-selection.js |
| selMore | 28119 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28192 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28197 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28209 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28210 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28226 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28235 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28265 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28279 | 7 | — | 0410-memory-keys.js |
| showMemory | 28286 | 10 | — | 0410-memory-keys.js |
| memOp | 28302 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28321 | 1 | — | 0410-memory-keys.js |
| memRecall | 28330 | 3 | — | 0410-memory-keys.js |
| memAdd | 28335 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28405 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28411 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28428 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28433 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28450 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28460 | 5 | — | 0420-what-is-new.js |
| CARDS | 28467 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28475 | 5 | — | 0420-what-is-new.js |
| closeNews | 28482 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28483 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28527 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28550 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28551 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28554 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28565 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28567 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28596 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28606 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28611 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28620 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28670 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28672 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28688 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28697 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28706 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28724 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28746 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28764 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28773 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28790 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28793 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28799 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28808 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28818 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28829 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28854 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28858 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28865 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28886 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28887 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28901 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28907 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28913 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28928 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29032 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29039 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29067 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29073 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29082 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29089 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29096 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29098 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29104 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29109 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29114 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29115 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29116 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29125 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29130 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29141 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29148 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29172 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29175 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29192 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29223 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29230 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29233 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29236 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29240 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29251 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29270 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29492 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29510 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29512 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29520 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29524 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29531 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29540 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29547 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29554 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29582 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29583 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29587 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29599 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29613 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29675 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29708 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29796 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29809 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29846 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29848 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29850 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29853 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29860 | 1 | — | 0440-everyday-calculations.js |
| grown | 29863 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29865 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29944 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29946 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29985 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29992 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29994 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29995 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29997 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29997 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29999 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30001 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30004 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30008 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30008 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30010 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30011 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30012 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30014 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30016 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30029 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30033 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30034 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30038 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30097 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30107 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30117 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30215 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30289 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30338 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30415 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30459 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30469 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30528 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30535 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30537 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30557 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30558 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30559 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30561 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30564 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30565 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30611 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30626 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30630 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30636 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30642 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30689 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30705 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30707 | 5 | — | 0460-statistics-1.js |
| statNum | 30713 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30728 | 5 | — | 0460-statistics-1.js |
| statVal | 30737 | 4 | — | 0460-statistics-1.js |
| statPlain | 30749 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30760 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30772 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30784 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30797 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30804 | 4 | — | 0460-statistics-1.js |
| statMedian | 30814 | 1 | — | 0460-statistics-1.js |
| statSum | 30818 | 5 | — | 0460-statistics-1.js |
| statOne | 30824 | 17 | — | 0460-statistics-1.js |
| allSame | 30844 | 1 | — | 0460-statistics-1.js |
| statLine | 30847 | 17 | — | 0460-statistics-1.js |
| statR2 | 30866 | 10 | — | 0460-statistics-1.js |
| statModels | 30877 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30994 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31008 | 1 | — | 0460-statistics-1.js |
| notePut | 31009 | 1 | — | 0460-statistics-1.js |
| noteSum | 31010 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31011 | 21 | — | 0460-statistics-1.js |
| slipKey | 31060 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31062 | 155 | — | 0460-statistics-1.js |
| importDecode | 31232 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31250 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31271 | 7 | — | 0460-statistics-1.js |
| importParse | 31279 | 33 | — | 0460-statistics-1.js |
| importFailText | 31312 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31323 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31338 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31414 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31438 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31444 | 2 | — | 0460-statistics-1.js |
| noteWord | 31448 | 1 | — | 0460-statistics-1.js |
| noteUses | 31450 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31464 | 683 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32152 | 9 | — | 0460-statistics-1.js |
| DISTS | 32162 | 7 | — | 0460-statistics-1.js |
| distCheck | 32171 | 7 | — | 0460-statistics-1.js |
| distPdf | 32179 | 14 | — | 0460-statistics-1.js |
| distMoments | 32214 | 7 | — | 0470-statistics-2.js |
| distRange | 32221 | 8 | — | 0470-statistics-2.js |
| distExpr | 32235 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32252 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32295 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32323 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32339 | 8 | — | 0470-statistics-2.js |
| tickNum | 32347 | 1 | — | 0470-statistics-2.js |
| binStep | 32351 | 10 | — | 0470-statistics-2.js |
| statPoly | 32362 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32383 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32385 | 1 | — | 0470-statistics-2.js |
| statsNow | 32391 | 1 | — | 0470-statistics-2.js |
| statsWith | 32398 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32410 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32433 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32447 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33197 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33201 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33202 | 1 | — | 0470-statistics-2.js |
| unitKind | 33213 | 1 | — | 0470-statistics-2.js |
| convUnits | 33216 | 1 | — | 0470-statistics-2.js |
| unitShort | 33218 | 1 | — | 0470-statistics-2.js |
| unitName | 33220 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33222 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33223 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33225 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33227 | 4 | — | 0470-statistics-2.js |
| plainText | 33237 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33239 | 6 | — | 0470-statistics-2.js |
| currencySign | 33246 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33251 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33253 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33256 | 1 | — | 0470-statistics-2.js |
| unitParts | 33258 | 12 | — | 0470-statistics-2.js |
| unitFind | 33271 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33285 | 33 | — | 0470-statistics-2.js |
| openConverter | 33320 | 5 | — | 0470-statistics-2.js |
| convertPane | 33332 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33339 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33792 | 1 | — | 0480-tools-1.js |
| toolMatches | 33793 | 6 | — | 0480-tools-1.js |
| toolTexts | 33804 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33817 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33826 | 4 | — | 0480-tools-1.js |
| toolMoment | 33835 | 1 | — | 0480-tools-1.js |
| toolCopy | 33836 | 1 | — | 0480-tools-1.js |
| toolKeep | 33837 | 1 | — | 0480-tools-1.js |
| toolMemo | 33839 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33840 | 1 | — | 0480-tools-1.js |
| itApi | 33841 | 8 | — | 0480-tools-1.js |
| loadCAD | 33850 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33856 | 4 | — | 0480-tools-1.js |
| cadApi | 33860 | 12 | — | 0480-tools-1.js |
| openCAD | 33872 | 4 | — | 0480-tools-1.js |
| pickCad | 33878 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33903 | 8 | — | 0480-tools-1.js |
| cadArrived | 33911 | 26 | — | 0480-tools-1.js |
| loadAR | 33938 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33941 | 4 | — | 0480-tools-1.js |
| arApi | 33947 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33954 | 3 | — | 0480-tools-1.js |
| loadTech | 33960 | 4 | — | 0480-tools-1.js |
| jsonOf | 33964 | 1 | — | 0480-tools-1.js |
| techApi | 33965 | 23 | — | 0480-tools-1.js |
| openTech | 33988 | 3 | — | 0480-tools-1.js |
| openToolLine | 33992 | 1 | — | 0480-tools-1.js |
| itKindOf | 33997 | 15 | — | 0480-tools-1.js |
| itWork | 34012 | 4 | — | 0480-tools-1.js |
| itPreview | 34017 | 8 | — | 0480-tools-1.js |
| itCommit | 34026 | 11 | — | 0480-tools-1.js |
| updateItBand | 34040 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34056 | 3 | — | 0480-tools-1.js |
| useTool | 34059 | 11 | — | 0480-tools-1.js |
| toolRow | 34070 | 5 | — | 0480-tools-1.js |
| openTools | 34075 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34141 | 2 | — | 0480-tools-1.js |
| PV | 34144 | 23 | — | 0480-tools-1.js |
| PHYS | 34169 | 144 | — | 0480-tools-1.js |
| sigDigits | 34314 | 8 | — | 0480-tools-1.js |
| sigRound | 34324 | 13 | — | 0480-tools-1.js |
| unitShow | 34338 | 1 | — | 0480-tools-1.js |
| supNum | 34339 | 1 | — | 0480-tools-1.js |
| unitDim | 34342 | 8 | — | 0480-tools-1.js |
| closedExpr | 34353 | 1 | — | 0480-tools-1.js |
| physValue | 34354 | 16 | — | 0480-tools-1.js |
| physParse | 34371 | 6 | — | 0480-tools-1.js |
| physSolve | 34383 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34430 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34627 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34628 | 1 | — | 0480-tools-1.js |
| prRng | 34631 | 5 | — | 0480-tools-1.js |
| prGcd | 34636 | 1 | — | 0480-tools-1.js |
| prQ | 34637 | 1 | — | 0480-tools-1.js |
| prQtext | 34638 | 1 | — | 0480-tools-1.js |
| prPoly | 34641 | 9 | — | 0480-tools-1.js |
| prMake | 34651 | 75 | — | 0480-tools-1.js |
| prSteps | 34727 | 1 | — | 0480-tools-1.js |
| prAsk | 34728 | 6 | — | 0480-tools-1.js |
| prAnswer | 34735 | 8 | — | 0480-tools-1.js |
| prParts | 34744 | 7 | — | 0480-tools-1.js |
| prJudge | 34752 | 23 | — | 0480-tools-1.js |
| prHint | 34776 | 11 | — | 0480-tools-1.js |
| prRedo | 34787 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34788 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34789 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34793 | 2 | — | 0480-tools-1.js |
| prIsIT | 34795 | 1 | — | 0480-tools-1.js |
| prSub | 34796 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34797 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34798 | 76 | — | 0480-tools-1.js |
| prAskIT | 34874 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34900 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34912 | 18 | — | 0480-tools-1.js |
| prHintIT | 34931 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34959 | 32 | — | 0480-tools-1.js |
| itGoName | 35107 | 6 | — | 0490-tools-2.js |
| itGo | 35113 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35118 | 23 | — | 0490-tools-2.js |
| openITIndex | 35141 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35155 | 13 | — | 0490-tools-2.js |
| prPrint | 35168 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35178 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35288 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35372 | 1 | — | 0490-tools-2.js |
| cardOf | 35381 | 1 | — | 0490-tools-2.js |
| levelName | 35382 | 1 | — | 0490-tools-2.js |
| openLearn | 35383 | 30 | — | 0490-tools-2.js |
| cardGraph | 35414 | 37 | — | 0490-tools-2.js |
| cardExample | 35455 | 18 | — | 0490-tools-2.js |
| cardSection | 35473 | 1 | — | 0490-tools-2.js |
| symLearned | 35490 | 1 | — | 0490-tools-2.js |
| symDictInto | 35491 | 25 | — | 0490-tools-2.js |
| symExample | 35520 | 7 | — | 0490-tools-2.js |
| symSlider | 35528 | 28 | — | 0490-tools-2.js |
| openSymCard | 35557 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35584 | 33 | — | 0490-tools-2.js |
| openCard | 35618 | 34 | — | 0490-tools-2.js |
| autoArgs | 35653 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35654 | 27 | — | 0490-tools-2.js |
| keyWhere | 35685 | 8 | — | 0490-tools-2.js |
| howShown | 35693 | 1 | — | 0490-tools-2.js |
| howGo | 35694 | 1 | — | 0490-tools-2.js |
| howRow | 35695 | 9 | — | 0490-tools-2.js |
| cardForLine | 35705 | 24 | — | 0490-tools-2.js |
| cardKeys | 35730 | 1 | — | 0490-tools-2.js |
| cardHow | 35735 | 7 | — | 0490-tools-2.js |
| lsE | 35743 | 1 | — | 0490-tools-2.js |
| lsS | 35744 | 1 | — | 0490-tools-2.js |
| ownText | 35746 | 1 | — | 0490-tools-2.js |
| lessonFill | 35757 | 10 | — | 0490-tools-2.js |
| prHow | 35769 | 1 | — | 0490-tools-2.js |
| unitSheet | 35772 | 10 | — | 0490-tools-2.js |
| newestLine | 35785 | 1 | — | 0490-tools-2.js |
| openToolId | 35786 | 1 | — | 0490-tools-2.js |
| open3dTry | 35787 | 7 | — | 0490-tools-2.js |
| needLine | 35794 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35795 | 36 | — | 0490-tools-2.js |
| openAppCard | 35831 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35850 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35855 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35863 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35875 | 8 | — | 0500-lists.js |
| openLists | 35883 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35907 | 2 | — | 0510-result-actions.js |
| copyActs | 35909 | 1 | — | 0510-result-actions.js |
| valueSheet | 35910 | 6 | — | 0510-result-actions.js |
| resultSheet | 35924 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35937 | 7 | — | 0510-result-actions.js |
| keepResult | 35951 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36126 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36334 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36377 | 1 | — | 0520-settings.js |
| updateChips | 36378 | 12 | — | 0520-settings.js |
| fitBar | 36398 | 6 | — | 0520-settings.js |
| fitEntry | 36423 | 27 | — | 0520-settings.js |
| fieldInSight | 36452 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36462 | 10 | — | 0520-settings.js |
| precisionOther | 36473 | 6 | — | 0520-settings.js |
| cycle | 36479 | 7 | — | 0520-settings.js |
| quickNow | 36490 | 1 | — | 0520-settings.js |
| quickSheet | 36491 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36513 | 6 | — | 0520-settings.js |
| saveSettings | 36524 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36542 | 5 | — | 0530-about.js |
| shareApp | 36548 | 6 | — | 0530-about.js |
| sendFeedback | 36556 | 9 | — | 0530-about.js |
| openAbout | 36565 | 51 | — | 0530-about.js |
| loadLicenses | 36617 | 10 | — | 0530-about.js |
| openLicenses | 36627 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36656 | 1 | — | 0540-pro.js |
| proPrompt | 36662 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36699 | 5 | — | 0540-pro.js |
| openTerms | 36707 | 1 | — | 0540-pro.js |
| cautionLine | 36713 | 4 | — | 0540-pro.js |
| joinSentences | 36718 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36723 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36735 | 1 | — | 0540-pro.js |
| PRO_LINE | 36737 | 24 | — | 0540-pro.js |
| PRO_INFO | 36762 | 32 | — | 0540-pro.js |
| proFeatures | 36798 | 7 | — | 0540-pro.js |
| proIco | 36828 | 6 | — | 0540-pro.js |
| freeFeatures | 36835 | 6 | — | 0540-pro.js |
| openPro | 36841 | 7 | — | 0540-pro.js |
| proStrip | 36852 | 18 | — | 0540-pro.js |
| fillPro | 36870 | 78 | — | 0540-pro.js |
| buyPro | 36948 | 4 | — | 0540-pro.js |
| restorePro | 36952 | 5 | — | 0540-pro.js |
| proChanged | 36958 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36974 | 30 | — | 0550-export.js |
| plainNumber | 37009 | 4 | — | 0550-export.js |
| clearHistImport | 37021 | 4 | histImport | 0550-export.js |
| importHistory | 37025 | 6 | histImport | 0550-export.js |
| csvContext | 37046 | 6 | — | 0550-export.js |
| readContext | 37052 | 13 | — | 0550-export.js |
| mapSnapshot | 37065 | 1 | — | 0550-export.js |
| fitFormOk | 37070 | 1 | — | 0550-export.js |
| histArith | 37071 | 1 | — | 0550-export.js |
| histValueOk | 37072 | 1 | — | 0550-export.js |
| saysExact | 37075 | 1 | — | 0550-export.js |
| keptValueOk | 37076 | 1 | — | 0550-export.js |
| histDec | 37084 | 1 | — | 0550-export.js |
| histKindCell | 37092 | 1 | — | 0550-export.js |
| histValueCell | 37100 | 1 | — | 0550-export.js |
| histSolFits | 37103 | 9 | — | 0550-export.js |
| histValueFits | 37115 | 21 | — | 0550-export.js |
| histToolFromFile | 37140 | 15 | — | 0550-export.js |
| exprForm | 37159 | 1 | — | 0550-export.js |
| histKeyExpr | 37160 | 1 | — | 0550-export.js |
| histFromComma | 37162 | 7 | — | 0550-export.js |
| histFromFile | 37173 | 6 | — | 0550-export.js |
| histExprFromFile | 37182 | 4 | — | 0550-export.js |
| histMinute | 37188 | 1 | — | 0550-export.js |
| histFileSame | 37201 | 23 | — | 0550-export.js |
| histAnswerKey | 37227 | 6 | — | 0550-export.js |
| histSameLine | 37236 | 2 | — | 0550-export.js |
| renumberRead | 37242 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37257 | 6 | — | 0550-export.js |
| parseHistoryFile | 37264 | 94 | — | 0550-export.js |
| histCsvKey | 37383 | 1 | — | 0550-export.js |
| readHistoryFile | 37392 | 85 | histPinned | 0550-export.js |
| historyFileText | 37481 | 1 | — | 0550-export.js |
| exportHistory | 37484 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37515 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37520 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37528 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37538 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37544 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37553 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37571 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37601 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37624 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37631 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37668 | 7 | — | 0570-back-pause.js |
| resetKeys | 37679 | 5 | — | 0570-back-pause.js |
| resetSheet | 37684 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37709 | 12 | — | 0570-back-pause.js |
| undoReady | 37723 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37727 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37729 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37732 | 7 | — | 0570-back-pause.js |
| resetAll | 37739 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37769 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37778 | 23 | — | 0570-back-pause.js |
| defsOf | 37801 | 1 | — | 0570-back-pause.js |
| namesGone | 37803 | 10 | — | 0570-back-pause.js |
| putBackLater | 37816 | 7 | — | 0570-back-pause.js |
| lostSheet | 37825 | 10 | — | 0570-back-pause.js |
| resetUndo | 37835 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37896 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37905 | 4 | — | 0570-back-pause.js |
| plainObj | 37909 | 1 | — | 0570-back-pause.js |
| keptInner | 37911 | 1 | — | 0570-back-pause.js |
| nameOk | 37913 | 1 | — | 0570-back-pause.js |
| textOk | 37914 | 1 | — | 0570-back-pause.js |
| defVarOk | 37915 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37916 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37919 | 2 | — | 0570-back-pause.js |
| backupValue | 37922 | 57 | — | 0570-back-pause.js |
| backupCheck | 37982 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38031 | 4 | — | 0570-back-pause.js |
| utf8Size | 38056 | 10 | — | 0570-back-pause.js |
| megabytes | 38066 | 1 | — | 0570-back-pause.js |
| groupedInt | 38067 | 1 | — | 0570-back-pause.js |
| backupOver | 38069 | 35 | — | 0570-back-pause.js |
| backupData | 38105 | 24 | — | 0570-back-pause.js |
| backupExport | 38129 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38166 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38180 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38198 | 13 | — | 0570-back-pause.js |
| backupArrived | 38212 | 7 | — | 0570-back-pause.js |
| backupSheet | 38220 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38250 | 1 | — | 0570-back-pause.js |
| defineEach | 38252 | 13 | — | 0570-back-pause.js |
| backupApply | 38265 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38316 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38317 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38350 | 3 | — | 0580-boot.js |
| activeSkin | 38353 | 1 | — | 0580-boot.js |
| skinFace | 38355 | 6 | — | 0580-boot.js |
| openSettingAt | 38362 | 8 | — | 0580-boot.js |
| openThemes | 38371 | 5 | — | 0580-boot.js |
| closeSkinTip | 38381 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38382 | 21 | skinTip | 0580-boot.js |
| tellBars | 38406 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38416 | 7 | — | 0580-boot.js |
| addKeyHint | 38424 | 4 | — | 0580-boot.js |
| syncKeyHints | 38428 | 6 | — | 0580-boot.js |
| fitKeyHints | 38436 | 13 | — | 0580-boot.js |
| applyTheme | 38450 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38481 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38506 | 19 | — | 0580-boot.js |
| chooseLanguage | 38528 | 5 | — | 0580-boot.js |
| langAutoLabel | 38534 | 5 | — | 0580-boot.js |
| langAutoNote | 38539 | 1 | — | 0580-boot.js |
| setLanguage | 38540 | 25 | — | 0580-boot.js |
| boot | 38589 | 29 | — | 0580-boot.js |
| startupMark | 38623 | 8 | — | 0580-boot.js |
| startEngine | 38631 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
