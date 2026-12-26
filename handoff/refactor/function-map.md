# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,690、ページの関数の一番上の関数 1,763、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24393 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32449 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31466 | 683 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25809 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5600 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24137 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33341 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27254 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29272 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14488 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36128 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17845 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26464 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23222 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9508 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34432 | 189 | tools | 0480-tools-1.js |
| build3d | 20530 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22215 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21300 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18068 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23014 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11929 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31064 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27626 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17324 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34171 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17588 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18632 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4953 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15191 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12098 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1824 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2819 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29509 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1646 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11250 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1831 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2324 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27807 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8624 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2786 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27920 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31338 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1828 | 57 | 2 | keepLine, releaseKept |
| histSel | 1806 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1833 | 8 | 2 | liveCell, liveCellOff |
| page | 2115 | 7 | 2 | setPage, settingsChanged |
| sugData | 13240 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1808 | 5 | 2 | memAdd, memOp |
| backupTip | 38317 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1806 | 4 | 2 | closeNews, showNews |
| fromBand | 1834 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5529 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5529 | 3 | 2 | commit, commitWork |
| skinTip | 38382 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1806 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1833 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1904 | 2 | 2 | autoFold, foldKeys |
| refitT | 819 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 900 | 1 | 2 | openSettings, saveSettings |
| livePending | 1832 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5529 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12587 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13240 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37020 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28698 | 4 | 1 | digitsMark |
| histReveal | 1837 | 3 | 1 | revealHistLine |
| pinch | 1964 | 3 | 1 | bindPinch |
| engineName | 36534 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1832 | 2 | 1 | showPreview |
| progEl | 2496 | 2 | 1 | progBand |
| rpnEl | 2696 | 2 | 1 | rpnPaint |
| previewTimer | 3530 | 2 | 1 | exprChanged |
| busyTimer | 5529 | 2 | 1 | commitWork |
| flashTimer | 5893 | 2 | 1 | flashRecorded |
| iRad | 15597 | 2 | 1 | computeCurveSolid |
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
| targetOf | 5322 | 13 | — | 0100-giac-1.js |
| dimSum | 5336 | 1 | — | 0100-giac-1.js |
| powersOf | 5337 | 1 | — | 0100-giac-1.js |
| sourceOf | 5339 | 12 | — | 0100-giac-1.js |
| showUnitLine | 5382 | 25 | — | 0100-giac-1.js |
| showPreview | 5415 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5427 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5428 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5429 | 36 | — | 0100-giac-1.js |
| inchHint | 5468 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5482 | 1 | — | 0100-giac-1.js |
| symbolNote | 5485 | 21 | — | 0100-giac-1.js |
| inNote | 5507 | 4 | — | 0100-giac-1.js |
| inchNote | 5511 | 10 | — | 0100-giac-1.js |
| cutMessage | 5522 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5544 | 1 | — | 0100-giac-1.js |
| fieldStep | 5545 | 1 | — | 0100-giac-1.js |
| later | 5546 | 1 | — | 0100-giac-1.js |
| waits | 5547 | 1 | — | 0100-giac-1.js |
| commit | 5568 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5587 | 7 | — | 0100-giac-1.js |
| exactCame | 5597 | 3 | — | 0100-giac-1.js |
| commitWork | 5600 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5885 | 1 | — | 0100-giac-1.js |
| keptStale | 5886 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5890 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5894 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5904 | 12 | — | 0100-giac-1.js |
| keepLine | 5916 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5957 | 20 | — | 0100-giac-1.js |
| releaseKept | 5979 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6011 | 1 | — | 0100-giac-1.js |
| keptCut | 6018 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6069 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6094 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6122 | 16 | — | 0100-giac-1.js |
| definitionMade | 6138 | 27 | — | 0100-giac-1.js |
| setInput | 6165 | 12 | — | 0100-giac-1.js |
| hasAns | 6183 | 1 | — | 0110-giac-2.js |
| ansResolved | 6184 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6205 | 7 | — | 0110-giac-2.js |
| announce | 6237 | 7 | — | 0110-giac-2.js |
| formBoxes | 6270 | 1 | — | 0110-giac-2.js |
| cfRow | 6272 | 1 | — | 0110-giac-2.js |
| cfCol | 6273 | 1 | — | 0110-giac-2.js |
| cfOp | 6274 | 1 | — | 0110-giac-2.js |
| cfBig | 6275 | 1 | — | 0110-giac-2.js |
| cfT | 6276 | 1 | — | 0110-giac-2.js |
| cfLbl | 6277 | 1 | — | 0110-giac-2.js |
| textWidth | 6377 | 1 | — | 0110-giac-2.js |
| cfTeX | 6379 | 1 | — | 0110-giac-2.js |
| renderTeX | 6380 | 4 | — | 0110-giac-2.js |
| scanBox | 6388 | 11 | — | 0110-giac-2.js |
| boxText | 6400 | 5 | — | 0110-giac-2.js |
| asUnknown | 6408 | 5 | — | 0110-giac-2.js |
| formUnknown | 6416 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6418 | 9 | — | 0110-giac-2.js |
| formVar | 6428 | 5 | — | 0110-giac-2.js |
| formValue | 6433 | 10 | — | 0110-giac-2.js |
| eqNames | 6444 | 4 | — | 0110-giac-2.js |
| countEq | 6448 | 1 | — | 0110-giac-2.js |
| formProblems | 6450 | 36 | — | 0110-giac-2.js |
| formMissing | 6487 | 9 | — | 0110-giac-2.js |
| openForm | 6497 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6620 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6682 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6706 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6756 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6760 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6795 | 7 | — | 0110-giac-2.js |
| showCellPos | 6802 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6807 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6836 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6846 | 1 | — | 0110-giac-2.js |
| buildEquations | 6847 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6881 | 2 | — | 0110-giac-2.js |
| removeEquation | 6883 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6894 | 6 | — | 0110-giac-2.js |
| eqSide | 6901 | 5 | — | 0110-giac-2.js |
| solveExpr | 6906 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6920 | 4 | — | 0110-giac-2.js |
| closeForm | 6924 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6936 | 4 | — | 0110-giac-2.js |
| focusBox | 6943 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6952 | 11 | — | 0110-giac-2.js |
| formEnter | 6966 | 17 | — | 0110-giac-2.js |
| formChanged | 6983 | 68 | — | 0110-giac-2.js |
| revealResult | 7055 | 14 | — | 0110-giac-2.js |
| formInsert | 7070 | 17 | — | 0110-giac-2.js |
| formCalculate | 7087 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7120 | 8 | — | 0110-giac-2.js |
| formRestore | 7128 | 8 | — | 0110-giac-2.js |
| formRemember | 7137 | 19 | — | 0110-giac-2.js |
| keepDraft | 7159 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7164 | 5 | — | 0110-giac-2.js |
| formStep | 7170 | 14 | — | 0110-giac-2.js |
| formClear | 7184 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7195 | 23 | — | 0110-giac-2.js |
| matrixCells | 7219 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7229 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7242 | 8 | — | 0110-giac-2.js |
| tableIn | 7259 | 18 | — | 0110-giac-2.js |
| splitRow | 7277 | 1 | — | 0110-giac-2.js |
| pasteValue | 7284 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7292 | 10 | — | 0110-giac-2.js |
| pastedValues | 7303 | 7 | — | 0110-giac-2.js |
| pastedCells | 7311 | 8 | — | 0110-giac-2.js |
| pasteText | 7321 | 6 | — | 0110-giac-2.js |
| clipApi | 7330 | 1 | — | 0110-giac-2.js |
| clipShow | 7333 | 4 | — | 0110-giac-2.js |
| clipLook | 7337 | 8 | — | 0110-giac-2.js |
| clipPaste | 7345 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7358 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7427 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7436 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7465 | 27 | — | 0110-giac-2.js |
| parseBlock | 7493 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7507 | 21 | — | 0110-giac-2.js |
| formPaste | 7528 | 28 | — | 0110-giac-2.js |
| splitTop | 7558 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7569 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7612 | 9 | — | 0110-giac-2.js |
| hasX | 7627 | 1 | — | 0110-giac-2.js |
| r6 | 7628 | 1 | — | 0110-giac-2.js |
| eqVars | 7629 | 4 | — | 0110-giac-2.js |
| formGraphable | 7633 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7653 | 12 | — | 0110-giac-2.js |
| around | 7665 | 1 | — | 0110-giac-2.js |
| pairText | 7666 | 1 | — | 0110-giac-2.js |
| formGraph | 7667 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7751 | 11 | — | 0120-giac-3.js |
| plotSystem | 7763 | 15 | — | 0120-giac-3.js |
| matrixRows | 7789 | 15 | — | 0120-giac-3.js |
| graphRoute | 7804 | 39 | — | 0120-giac-3.js |
| graphOf | 7843 | 23 | — | 0120-giac-3.js |
| graphLabel | 7867 | 2 | — | 0120-giac-3.js |
| plottable | 7874 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7883 | 1 | — | 0120-giac-3.js |
| beforeClose | 7885 | 4 | — | 0120-giac-3.js |
| selectBox | 7891 | 17 | — | 0120-giac-3.js |
| firstPart | 7910 | 1 | — | 0120-giac-3.js |
| referenceParts | 7924 | 1 | — | 0120-giac-3.js |
| referenceText | 7925 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7926 | 1 | — | 0120-giac-3.js |
| lineRefs | 7928 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7929 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7956 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7978 | 1 | — | 0120-giac-3.js |
| refsPut | 7980 | 22 | — | 0120-giac-3.js |
| putAns | 8006 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8017 | 1 | — | 0120-giac-3.js |
| isOwnName | 8028 | 1 | — | 0120-giac-3.js |
| ansApart | 8029 | 1 | — | 0120-giac-3.js |
| ansFixed | 8030 | 12 | — | 0120-giac-3.js |
| ansNot | 8042 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8056 | 1 | — | 0120-giac-3.js |
| hasConstant | 8089 | 4 | — | 0120-giac-3.js |
| rowValue | 8094 | 9 | — | 0120-giac-3.js |
| insertText | 8107 | 1 | — | 0120-giac-3.js |
| wrapValue | 8108 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8111 | 7 | — | 0120-giac-3.js |
| roundHowText | 8119 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8125 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8131 | 1 | — | 0120-giac-3.js |
| sureZeros | 8136 | 5 | — | 0120-giac-3.js |
| farFrom | 8142 | 8 | — | 0120-giac-3.js |
| halfUlp | 8151 | 1 | — | 0120-giac-3.js |
| keptValue | 8159 | 10 | — | 0120-giac-3.js |
| applyUnc | 8171 | 1 | — | 0120-giac-3.js |
| settlePM | 8176 | 1 | — | 0120-giac-3.js |
| settleUnc | 8181 | 23 | — | 0120-giac-3.js |
| pmRight | 8221 | 1 | — | 0120-giac-3.js |
| lossKind | 8222 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8237 | 1 | — | 0120-giac-3.js |
| lossFound | 8241 | 18 | — | 0120-giac-3.js |
| settleLoss | 8261 | 35 | — | 0120-giac-3.js |
| lossPreview | 8298 | 6 | — | 0120-giac-3.js |
| decParts | 8306 | 1 | — | 0120-giac-3.js |
| sigDigits | 8308 | 1 | — | 0120-giac-3.js |
| roundSig | 8310 | 1 | — | 0120-giac-3.js |
| decAgree | 8312 | 1 | — | 0120-giac-3.js |
| curPrecision | 8314 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8318 | 1 | — | 0120-giac-3.js |
| ansBack | 8334 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8352 | 1 | — | 0120-giac-3.js |
| bigGet | 8358 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8361 | 1 | — | 0120-giac-3.js |
| bigTried | 8362 | 1 | — | 0120-giac-3.js |
| hpGet | 8363 | 1 | — | 0120-giac-3.js |
| selUnc | 8367 | 5 | — | 0120-giac-3.js |
| lineUsable | 8373 | 1 | — | 0120-giac-3.js |
| refApprox | 8375 | 7 | — | 0120-giac-3.js |
| refineRefs | 8386 | 36 | — | 0120-giac-3.js |
| askExact | 8428 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8436 | 10 | — | 0120-giac-3.js |
| knowSure | 8448 | 26 | — | 0120-giac-3.js |
| sureRefs | 8475 | 6 | — | 0120-giac-3.js |
| lineAgain | 8486 | 1 | — | 0120-giac-3.js |
| ungrouped | 8487 | 1 | — | 0120-giac-3.js |
| bigExact | 8488 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8529 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8541 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8547 | 4 | — | 0120-giac-3.js |
| insertResult | 8552 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8591 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8600 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8602 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8608 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8609 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8617 | 1 | — | 0120-giac-3.js |
| renderHistory | 8625 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8664 | 4 | — | 0120-giac-3.js |
| drawOlder | 8668 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8683 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8687 | 12 | — | 0120-giac-3.js |
| historyItem | 8700 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8763 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8789 | 16 | — | 0120-giac-3.js |
| oneItems | 8812 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8813 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8814 | 11 | — | 0120-giac-3.js |
| oneLines | 8825 | 14 | — | 0120-giac-3.js |
| edgeFade | 8841 | 6 | — | 0120-giac-3.js |
| fadeSel | 8851 | 1 | — | 0120-giac-3.js |
| fadesIn | 8852 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8865 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8877 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8908 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8960 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8961 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8969 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9004 | 1 | — | 0120-giac-3.js |
| historyMenu | 9005 | 93 | — | 0120-giac-3.js |
| functionOfX | 9101 | 8 | — | 0120-giac-3.js |
| outerParens | 9110 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9129 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9188 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9198 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9208 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9221 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9226 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9238 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9240 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9253 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9256 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9276 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9282 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9283 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9290 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9320 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9321 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9325 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9343 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9461 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9508 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9699 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9761 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9796 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9817 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10931 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10945 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10948 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10954 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10955 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10972 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10976 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10977 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10989 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10999 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11061 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11101 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11234 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11276 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11283 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11284 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11296 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11297 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11298 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11299 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11305 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11331 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11342 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11356 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11424 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11466 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11475 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11484 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11493 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11503 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11519 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11527 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11533 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11549 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11554 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11566 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11567 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11569 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11572 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11578 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11591 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11592 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11594 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11601 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11619 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11630 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11635 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11649 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11665 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11672 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11680 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11681 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11730 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11732 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11779 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11797 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11805 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11826 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11827 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11840 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11856 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11890 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11904 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11911 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11912 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11924 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11929 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12090 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12100 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12118 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12127 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12148 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12154 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12175 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12181 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12191 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12206 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12238 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12243 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12282 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12312 | 4 | — | 0150-a-line-of-the.js |
| layers | 12316 | 17 | — | 0150-a-line-of-the.js |
| panel | 12335 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12380 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12455 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12463 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12480 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12531 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12561 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12588 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12593 | 14 | — | 0160-examples.js |
| runStarter | 12607 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12617 | 1 | — | 0160-examples.js |
| useExample | 12759 | 4 | — | 0160-examples.js |
| openExamples | 12763 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12799 | 8 | — | 0170-catalogs.js |
| readCatalog | 12807 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12861 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12869 | 7 | — | 0170-catalogs.js |
| catName | 12917 | 1 | — | 0170-catalogs.js |
| openCatalog | 13079 | 68 | — | 0170-catalogs.js |
| localName | 13152 | 8 | — | 0170-catalogs.js |
| catalogRow | 13160 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13200 | 6 | — | 0170-catalogs.js |
| argSep | 13208 | 1 | — | 0170-catalogs.js |
| syntaxText | 13209 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13220 | 4 | — | 0170-catalogs.js |
| useItem | 13224 | 5 | — | 0170-catalogs.js |
| unitText | 13267 | 5 | — | 0170-catalogs.js |
| loadSugData | 13272 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13279 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13307 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13323 | 15 | — | 0170-catalogs.js |
| unitsIn | 13340 | 14 | — | 0170-catalogs.js |
| unitNote | 13354 | 1 | — | 0170-catalogs.js |
| conversionChips | 13382 | 13 | — | 0170-catalogs.js |
| nameChips | 13397 | 40 | — | 0170-catalogs.js |
| unitCategory | 13438 | 4 | — | 0170-catalogs.js |
| showSuggest | 13442 | 11 | — | 0170-catalogs.js |
| applySuggest | 13454 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13481 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13523 | 62 | — | 0170-catalogs.js |
| argContext | 13591 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13609 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13646 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13678 | 1 | — | 0180-plot.js |
| topParts | 13680 | 12 | — | 0180-plot.js |
| topEquals | 13693 | 9 | — | 0180-plot.js |
| polarText | 13703 | 1 | — | 0180-plot.js |
| lineItems | 13705 | 28 | — | 0180-plot.js |
| equal2dKey | 13737 | 1 | — | 0180-plot.js |
| equal2dFor | 13738 | 9 | — | 0180-plot.js |
| plotItems | 13747 | 7 | — | 0180-plot.js |
| itemDefines | 13757 | 1 | — | 0180-plot.js |
| boxKind | 13772 | 1 | — | 0180-plot.js |
| tRange | 13774 | 1 | — | 0180-plot.js |
| sampleCurve | 13776 | 28 | — | 0180-plot.js |
| marchCells | 13806 | 48 | — | 0180-plot.js |
| gridAxis | 13854 | 1 | — | 0180-plot.js |
| computeImplicit | 13856 | 50 | — | 0180-plot.js |
| implicitWindow | 13907 | 8 | — | 0180-plot.js |
| shownExpr | 13918 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13930 | 1 | — | 0190-sliders.js |
| fkLetters | 13933 | 4 | — | 0190-sliders.js |
| sliderLetters | 13937 | 10 | — | 0190-sliders.js |
| withSliders | 13948 | 4 | — | 0190-sliders.js |
| sliderOf | 13955 | 9 | — | 0190-sliders.js |
| sliderSet | 13964 | 5 | — | 0190-sliders.js |
| sliderValues | 13969 | 5 | — | 0190-sliders.js |
| sliderShown | 13974 | 1 | — | 0190-sliders.js |
| sliderBox | 13977 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14105 | 22 | — | 0190-sliders.js |
| sliderGif | 14129 | 39 | — | 0190-sliders.js |
| frameWithBand | 14169 | 12 | — | 0190-sliders.js |
| closedCurve | 14183 | 6 | — | 0190-sliders.js |
| selfCrossings | 14195 | 35 | — | 0190-sliders.js |
| crossesItself | 14230 | 40 | — | 0190-sliders.js |
| polarCover | 14279 | 42 | — | 0190-sliders.js |
| overlapShare | 14321 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14361 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14392 | 1 | — | 0190-sliders.js |
| curveValue | 14393 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14414 | 23 | — | 0190-sliders.js |
| computeCurves | 14437 | 12 | — | 0190-sliders.js |
| curvesBox | 14450 | 8 | — | 0190-sliders.js |
| drawCurves | 14458 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14478 | 10 | — | 0190-sliders.js |
| openPlot | 14488 | 212 | — | 0190-sliders.js |
| openPlotWith | 14708 | 30 | — | 0190-sliders.js |
| askEngine | 14743 | 4 | — | 0190-sliders.js |
| askNumber | 14752 | 4 | — | 0190-sliders.js |
| askText | 14758 | 1 | — | 0190-sliders.js |
| withoutC | 14762 | 8 | — | 0190-sliders.js |
| applyPending | 14771 | 45 | — | 0190-sliders.js |
| compute | 14816 | 98 | — | 0190-sliders.js |
| autoView | 14914 | 50 | — | 0190-sliders.js |
| ctlRoom | 14965 | 4 | — | 0190-sliders.js |
| withoutRoom | 14970 | 5 | — | 0190-sliders.js |
| gifRoom | 14976 | 5 | — | 0190-sliders.js |
| niceStep | 14981 | 6 | — | 0190-sliders.js |
| fmt | 14988 | 7 | — | 0190-sliders.js |
| gridValues | 14997 | 8 | — | 0190-sliders.js |
| viewOk | 15006 | 4 | — | 0190-sliders.js |
| draw | 15010 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15121 | 27 | — | 0190-sliders.js |
| shortValue | 15150 | 10 | — | 0190-sliders.js |
| zoom | 15160 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15191 | 134 | — | 0190-sliders.js |
| showPoint | 15325 | 22 | — | 0190-sliders.js |
| setItems | 15348 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15380 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15428 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15429 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15434 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15450 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15454 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15455 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15470 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15499 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15509 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15534 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15595 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15600 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15601 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15607 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15618 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15629 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15639 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15665 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15683 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15707 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15719 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15728 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15731 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15733 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15741 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15761 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15784 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15794 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15808 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15834 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15836 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15842 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15857 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15865 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15867 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15887 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15910 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15916 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15923 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15945 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15976 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15982 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15992 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16024 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16044 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16046 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16056 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16074 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16082 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16089 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16106 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16118 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16131 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16133 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16138 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16144 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16145 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16147 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16148 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16155 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16165 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16173 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16225 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16230 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16238 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16253 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16285 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16353 | 62 | — | 0230-area.js |
| syncAreaBox | 16416 | 8 | — | 0230-area.js |
| setAreaOpen | 16426 | 11 | — | 0230-area.js |
| revToggled | 16439 | 11 | — | 0230-area.js |
| revFailed | 16458 | 6 | — | 0230-area.js |
| revLit | 16464 | 1 | — | 0230-area.js |
| revTo3d | 16465 | 25 | — | 0230-area.js |
| revHint | 16492 | 13 | — | 0230-area.js |
| revReady | 16507 | 7 | — | 0230-area.js |
| buildShapes | 16518 | 27 | — | 0230-area.js |
| buildShapes2d | 16545 | 1 | — | 0230-area.js |
| drawShape2d | 16548 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16560 | 23 | — | 0230-area.js |
| areaG | 16583 | 1 | — | 0230-area.js |
| areaTyped | 16587 | 1 | — | 0230-area.js |
| areaPairChanged | 16588 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16660 | 16 | — | 0230-area.js |
| findCrossings | 16680 | 44 | — | 0230-area.js |
| crossingsOver | 16727 | 12 | — | 0230-area.js |
| niceNumber | 16741 | 14 | — | 0230-area.js |
| short | 16755 | 1 | — | 0230-area.js |
| splitRoots | 16757 | 8 | — | 0230-area.js |
| computeArea | 16768 | 11 | — | 0230-area.js |
| areaNotDrawn | 16780 | 10 | — | 0230-area.js |
| areaKey | 16791 | 4 | — | 0230-area.js |
| showAreaMode | 16795 | 7 | — | 0230-area.js |
| setAreaMode | 16802 | 11 | — | 0230-area.js |
| revealArea | 16814 | 9 | — | 0230-area.js |
| computeAreaOnly | 16824 | 95 | — | 0230-area.js |
| seriesY | 16921 | 11 | — | 0230-area.js |
| drawArea | 16932 | 88 | — | 0230-area.js |
| fmtK | 17021 | 5 | — | 0230-area.js |
| revState | 17027 | 4 | — | 0230-area.js |
| revUndoable | 17031 | 12 | — | 0230-area.js |
| revRestore | 17043 | 7 | — | 0230-area.js |
| revOpen | 17051 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17070 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17071 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17073 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17078 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17090 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17093 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17106 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17121 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17170 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17177 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17184 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17195 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17218 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17239 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17253 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17263 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17267 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17322 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17324 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17470 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17497 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17588 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17734 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17766 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17779 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17795 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17796 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17798 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17810 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17823 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17830 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17834 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17845 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18051 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18068 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18234 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18252 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18255 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18279 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18299 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18306 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18331 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18344 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18410 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18523 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18558 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18571 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18601 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18623 | 1 | — | 0260-volume.js |
| shapeTo3d | 18625 | 7 | — | 0260-volume.js |
| buildVolume3d | 18632 | 143 | — | 0260-volume.js |
| volumeAuto | 18777 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18789 | 6 | — | 0260-volume.js |
| drawSphere | 18797 | 26 | — | 0260-volume.js |
| clearVolume | 18824 | 8 | — | 0260-volume.js |
| setVolumeShade | 18834 | 15 | — | 0260-volume.js |
| solidNow | 18857 | 7 | — | 0260-volume.js |
| showSolidValues | 18864 | 17 | — | 0260-volume.js |
| solidRefresh | 18882 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18887 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18894 | 30 | — | 0260-volume.js |
| volumeSetup | 18925 | 10 | — | 0260-volume.js |
| realRegion | 18945 | 10 | — | 0260-volume.js |
| findRealRegion | 18955 | 58 | — | 0260-volume.js |
| signChanges | 19014 | 9 | — | 0260-volume.js |
| polar | 19023 | 1 | — | 0260-volume.js |
| regionExpr | 19026 | 6 | — | 0260-volume.js |
| regionNumeric | 19034 | 10 | — | 0260-volume.js |
| regionDigits | 19045 | 1 | — | 0260-volume.js |
| regionExact | 19051 | 1 | — | 0260-volume.js |
| regionIntegral | 19054 | 8 | — | 0260-volume.js |
| aboutValue | 19063 | 1 | — | 0260-volume.js |
| computeVolume | 19066 | 32 | — | 0260-volume.js |
| encOffer | 19101 | 9 | — | 0260-volume.js |
| computeSurface | 19112 | 71 | — | 0260-volume.js |
| encD | 19206 | 1 | — | 0260-volume.js |
| encGrid | 19208 | 5 | — | 0260-volume.js |
| encParts | 19214 | 22 | — | 0260-volume.js |
| encEdge | 19238 | 14 | — | 0260-volume.js |
| nearSimples | 19253 | 12 | — | 0260-volume.js |
| nearSimple | 19265 | 1 | — | 0260-volume.js |
| shiftSq | 19267 | 1 | — | 0260-volume.js |
| encValues | 19269 | 1 | — | 0260-volume.js |
| encRound | 19271 | 39 | — | 0260-volume.js |
| encRect | 19312 | 33 | — | 0260-volume.js |
| encSum | 19347 | 28 | — | 0260-volume.js |
| encNumeric | 19377 | 6 | — | 0260-volume.js |
| encText | 19384 | 12 | — | 0260-volume.js |
| encExpr | 19398 | 13 | — | 0260-volume.js |
| encIntegral | 19413 | 20 | — | 0260-volume.js |
| encRegion | 19436 | 34 | — | 0260-volume.js |
| computeEnclosed | 19471 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19561 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19562 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19575 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19587 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19608 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19610 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19710 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19783 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19800 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19800 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19802 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19810 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19825 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19833 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19839 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19874 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19884 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19896 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19980 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19986 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19995 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20074 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20076 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20085 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20110 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20141 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20207 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20227 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20240 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20251 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20252 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20258 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20316 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20317 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20317 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20318 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20319 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20320 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20321 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20358 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20372 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20373 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20379 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20403 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20412 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20447 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20454 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20457 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20464 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20482 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20489 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20517 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20524 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20529 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20530 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20718 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20731 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20781 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20789 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20805 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20839 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20857 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20858 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20865 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20871 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20883 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20888 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20903 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20922 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20943 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20993 | 10 | — | 0290-3d-plot-1.js |
| labText | 21004 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21007 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21008 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21019 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21034 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21039 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21058 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21073 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21102 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21104 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21106 | 1 | — | 0290-3d-plot-1.js |
| digits | 21108 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21118 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21122 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21129 | 29 | — | 0290-3d-plot-1.js |
| digText | 21159 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21168 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21170 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21172 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21176 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21188 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21268 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21277 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21293 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21300 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21473 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21500 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21529 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21550 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21562 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21575 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21588 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21646 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21649 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21678 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21756 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21787 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21828 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21873 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21880 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21886 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21895 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21900 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21906 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21907 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21908 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21912 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21913 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21914 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21922 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21974 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21998 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22055 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22085 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22118 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22142 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22149 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22208 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22215 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22426 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22445 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22488 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22491 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22492 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22494 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22498 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22504 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22619 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22668 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22688 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22823 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22836 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22893 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23014 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23179 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23222 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23423 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23444 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23446 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23457 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23476 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23507 | 1 | — | 0310-3d-plot-3.js |
| pp | 23509 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23512 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23519 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23529 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23536 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23574 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23614 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23622 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23629 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23659 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23661 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23668 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23685 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23699 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23774 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23889 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23959 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23988 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24041 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24066 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24125 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24137 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24389 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24393 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25180 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25193 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25214 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25245 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25465 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25466 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25468 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25477 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25478 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25480 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25483 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25484 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25490 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25501 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25502 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25515 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25548 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25562 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25582 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25605 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25629 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25649 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25666 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25671 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25677 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25691 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25692 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25709 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25735 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25746 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25770 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25783 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25809 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26349 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26355 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26357 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26376 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26434 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26438 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26444 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26452 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26464 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26669 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26731 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26734 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26737 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26738 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26739 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26765 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26772 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26784 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26793 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26813 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26836 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26842 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26846 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26865 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26903 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26947 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26981 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26983 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26984 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26990 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26992 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27004 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27017 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27029 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27040 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27059 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27072 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27094 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27101 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27113 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27118 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27163 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27191 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27206 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27254 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27477 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27502 | 14 | — | 0380-user-definitions.js |
| noteNames | 27517 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27536 | 8 | — | 0380-user-definitions.js |
| noArgument | 27545 | 1 | — | 0380-user-definitions.js |
| savedForm | 27547 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27552 | 30 | — | 0380-user-definitions.js |
| renameDef | 27586 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27597 | 5 | — | 0380-user-definitions.js |
| defsNow | 27603 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27609 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27625 | 1 | — | 0380-user-definitions.js |
| openDefs | 27626 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27781 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27789 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27808 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27836 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27846 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27847 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27856 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27867 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27877 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27921 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27942 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27954 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27967 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27980 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27981 | 28 | — | 0400-history-search-selection.js |
| selKey | 28014 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28015 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28039 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28064 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28072 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28101 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28109 | 12 | — | 0400-history-search-selection.js |
| selMore | 28121 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28194 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28199 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28211 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28212 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28228 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28237 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28267 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28281 | 7 | — | 0410-memory-keys.js |
| showMemory | 28288 | 10 | — | 0410-memory-keys.js |
| memOp | 28304 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28323 | 1 | — | 0410-memory-keys.js |
| memRecall | 28332 | 3 | — | 0410-memory-keys.js |
| memAdd | 28337 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28407 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28413 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28430 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28435 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28452 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28462 | 5 | — | 0420-what-is-new.js |
| CARDS | 28469 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28477 | 5 | — | 0420-what-is-new.js |
| closeNews | 28484 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28485 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28529 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28552 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28553 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28556 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28567 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28569 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28598 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28608 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28613 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28622 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28672 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28674 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28690 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28699 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28708 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28726 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28748 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28766 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28775 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28792 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28795 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28801 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28810 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28820 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28831 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28856 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28860 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28867 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28888 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28889 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28903 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28909 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28915 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28930 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29034 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29041 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29069 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29075 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29084 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29091 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29098 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29100 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29106 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29111 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29116 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29117 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29118 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29127 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29132 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29143 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29150 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29174 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29177 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29194 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29225 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29232 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29235 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29238 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29242 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29253 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29272 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29494 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29512 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29514 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29522 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29526 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29533 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29542 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29549 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29556 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29584 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29585 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29589 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29601 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29615 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29677 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29710 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29798 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29811 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29848 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29850 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29852 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29855 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29862 | 1 | — | 0440-everyday-calculations.js |
| grown | 29865 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29867 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29946 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29948 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29987 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29994 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29996 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29997 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29999 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29999 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30001 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30003 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30006 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30010 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30010 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30012 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30013 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30014 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30016 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30018 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30031 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30035 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30036 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30040 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30099 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30109 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30119 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30217 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30291 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30340 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30417 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30461 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30471 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30530 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30539 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30559 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30560 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30561 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30563 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30566 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30567 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30613 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30628 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30632 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30638 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30644 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30691 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30707 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30709 | 5 | — | 0460-statistics-1.js |
| statNum | 30715 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30730 | 5 | — | 0460-statistics-1.js |
| statVal | 30739 | 4 | — | 0460-statistics-1.js |
| statPlain | 30751 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30762 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30774 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30786 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30799 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30806 | 4 | — | 0460-statistics-1.js |
| statMedian | 30816 | 1 | — | 0460-statistics-1.js |
| statSum | 30820 | 5 | — | 0460-statistics-1.js |
| statOne | 30826 | 17 | — | 0460-statistics-1.js |
| allSame | 30846 | 1 | — | 0460-statistics-1.js |
| statLine | 30849 | 17 | — | 0460-statistics-1.js |
| statR2 | 30868 | 10 | — | 0460-statistics-1.js |
| statModels | 30879 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30996 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31010 | 1 | — | 0460-statistics-1.js |
| notePut | 31011 | 1 | — | 0460-statistics-1.js |
| noteSum | 31012 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31013 | 21 | — | 0460-statistics-1.js |
| slipKey | 31062 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31064 | 155 | — | 0460-statistics-1.js |
| importDecode | 31234 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31252 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31273 | 7 | — | 0460-statistics-1.js |
| importParse | 31281 | 33 | — | 0460-statistics-1.js |
| importFailText | 31314 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31325 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31340 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31416 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31440 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31446 | 2 | — | 0460-statistics-1.js |
| noteWord | 31450 | 1 | — | 0460-statistics-1.js |
| noteUses | 31452 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31466 | 683 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32154 | 9 | — | 0460-statistics-1.js |
| DISTS | 32164 | 7 | — | 0460-statistics-1.js |
| distCheck | 32173 | 7 | — | 0460-statistics-1.js |
| distPdf | 32181 | 14 | — | 0460-statistics-1.js |
| distMoments | 32216 | 7 | — | 0470-statistics-2.js |
| distRange | 32223 | 8 | — | 0470-statistics-2.js |
| distExpr | 32237 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32254 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32297 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32325 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32341 | 8 | — | 0470-statistics-2.js |
| tickNum | 32349 | 1 | — | 0470-statistics-2.js |
| binStep | 32353 | 10 | — | 0470-statistics-2.js |
| statPoly | 32364 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32385 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32387 | 1 | — | 0470-statistics-2.js |
| statsNow | 32393 | 1 | — | 0470-statistics-2.js |
| statsWith | 32400 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32412 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32435 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32449 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33199 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33203 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33204 | 1 | — | 0470-statistics-2.js |
| unitKind | 33215 | 1 | — | 0470-statistics-2.js |
| convUnits | 33218 | 1 | — | 0470-statistics-2.js |
| unitShort | 33220 | 1 | — | 0470-statistics-2.js |
| unitName | 33222 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33224 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33225 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33227 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33229 | 4 | — | 0470-statistics-2.js |
| plainText | 33239 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33241 | 6 | — | 0470-statistics-2.js |
| currencySign | 33248 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33253 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33255 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33258 | 1 | — | 0470-statistics-2.js |
| unitParts | 33260 | 12 | — | 0470-statistics-2.js |
| unitFind | 33273 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33287 | 33 | — | 0470-statistics-2.js |
| openConverter | 33322 | 5 | — | 0470-statistics-2.js |
| convertPane | 33334 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33341 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33794 | 1 | — | 0480-tools-1.js |
| toolMatches | 33795 | 6 | — | 0480-tools-1.js |
| toolTexts | 33806 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33819 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33828 | 4 | — | 0480-tools-1.js |
| toolMoment | 33837 | 1 | — | 0480-tools-1.js |
| toolCopy | 33838 | 1 | — | 0480-tools-1.js |
| toolKeep | 33839 | 1 | — | 0480-tools-1.js |
| toolMemo | 33841 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33842 | 1 | — | 0480-tools-1.js |
| itApi | 33843 | 8 | — | 0480-tools-1.js |
| loadCAD | 33852 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33858 | 4 | — | 0480-tools-1.js |
| cadApi | 33862 | 12 | — | 0480-tools-1.js |
| openCAD | 33874 | 4 | — | 0480-tools-1.js |
| pickCad | 33880 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33905 | 8 | — | 0480-tools-1.js |
| cadArrived | 33913 | 26 | — | 0480-tools-1.js |
| loadAR | 33940 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33943 | 4 | — | 0480-tools-1.js |
| arApi | 33949 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33956 | 3 | — | 0480-tools-1.js |
| loadTech | 33962 | 4 | — | 0480-tools-1.js |
| jsonOf | 33966 | 1 | — | 0480-tools-1.js |
| techApi | 33967 | 23 | — | 0480-tools-1.js |
| openTech | 33990 | 3 | — | 0480-tools-1.js |
| openToolLine | 33994 | 1 | — | 0480-tools-1.js |
| itKindOf | 33999 | 15 | — | 0480-tools-1.js |
| itWork | 34014 | 4 | — | 0480-tools-1.js |
| itPreview | 34019 | 8 | — | 0480-tools-1.js |
| itCommit | 34028 | 11 | — | 0480-tools-1.js |
| updateItBand | 34042 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34058 | 3 | — | 0480-tools-1.js |
| useTool | 34061 | 11 | — | 0480-tools-1.js |
| toolRow | 34072 | 5 | — | 0480-tools-1.js |
| openTools | 34077 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34143 | 2 | — | 0480-tools-1.js |
| PV | 34146 | 23 | — | 0480-tools-1.js |
| PHYS | 34171 | 144 | — | 0480-tools-1.js |
| sigDigits | 34316 | 8 | — | 0480-tools-1.js |
| sigRound | 34326 | 13 | — | 0480-tools-1.js |
| unitShow | 34340 | 1 | — | 0480-tools-1.js |
| supNum | 34341 | 1 | — | 0480-tools-1.js |
| unitDim | 34344 | 8 | — | 0480-tools-1.js |
| closedExpr | 34355 | 1 | — | 0480-tools-1.js |
| physValue | 34356 | 16 | — | 0480-tools-1.js |
| physParse | 34373 | 6 | — | 0480-tools-1.js |
| physSolve | 34385 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34432 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34629 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34630 | 1 | — | 0480-tools-1.js |
| prRng | 34633 | 5 | — | 0480-tools-1.js |
| prGcd | 34638 | 1 | — | 0480-tools-1.js |
| prQ | 34639 | 1 | — | 0480-tools-1.js |
| prQtext | 34640 | 1 | — | 0480-tools-1.js |
| prPoly | 34643 | 9 | — | 0480-tools-1.js |
| prMake | 34653 | 75 | — | 0480-tools-1.js |
| prSteps | 34729 | 1 | — | 0480-tools-1.js |
| prAsk | 34730 | 6 | — | 0480-tools-1.js |
| prAnswer | 34737 | 8 | — | 0480-tools-1.js |
| prParts | 34746 | 7 | — | 0480-tools-1.js |
| prJudge | 34754 | 23 | — | 0480-tools-1.js |
| prHint | 34778 | 11 | — | 0480-tools-1.js |
| prRedo | 34789 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34790 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34791 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34795 | 2 | — | 0480-tools-1.js |
| prIsIT | 34797 | 1 | — | 0480-tools-1.js |
| prSub | 34798 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34799 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34800 | 76 | — | 0480-tools-1.js |
| prAskIT | 34876 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34902 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34914 | 18 | — | 0480-tools-1.js |
| prHintIT | 34933 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34961 | 32 | — | 0480-tools-1.js |
| itGoName | 35109 | 6 | — | 0490-tools-2.js |
| itGo | 35115 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35120 | 23 | — | 0490-tools-2.js |
| openITIndex | 35143 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35157 | 13 | — | 0490-tools-2.js |
| prPrint | 35170 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35180 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35290 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35374 | 1 | — | 0490-tools-2.js |
| cardOf | 35383 | 1 | — | 0490-tools-2.js |
| levelName | 35384 | 1 | — | 0490-tools-2.js |
| openLearn | 35385 | 30 | — | 0490-tools-2.js |
| cardGraph | 35416 | 37 | — | 0490-tools-2.js |
| cardExample | 35457 | 18 | — | 0490-tools-2.js |
| cardSection | 35475 | 1 | — | 0490-tools-2.js |
| symLearned | 35492 | 1 | — | 0490-tools-2.js |
| symDictInto | 35493 | 25 | — | 0490-tools-2.js |
| symExample | 35522 | 7 | — | 0490-tools-2.js |
| symSlider | 35530 | 28 | — | 0490-tools-2.js |
| openSymCard | 35559 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35586 | 33 | — | 0490-tools-2.js |
| openCard | 35620 | 34 | — | 0490-tools-2.js |
| autoArgs | 35655 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35656 | 27 | — | 0490-tools-2.js |
| keyWhere | 35687 | 8 | — | 0490-tools-2.js |
| howShown | 35695 | 1 | — | 0490-tools-2.js |
| howGo | 35696 | 1 | — | 0490-tools-2.js |
| howRow | 35697 | 9 | — | 0490-tools-2.js |
| cardForLine | 35707 | 24 | — | 0490-tools-2.js |
| cardKeys | 35732 | 1 | — | 0490-tools-2.js |
| cardHow | 35737 | 7 | — | 0490-tools-2.js |
| lsE | 35745 | 1 | — | 0490-tools-2.js |
| lsS | 35746 | 1 | — | 0490-tools-2.js |
| ownText | 35748 | 1 | — | 0490-tools-2.js |
| lessonFill | 35759 | 10 | — | 0490-tools-2.js |
| prHow | 35771 | 1 | — | 0490-tools-2.js |
| unitSheet | 35774 | 10 | — | 0490-tools-2.js |
| newestLine | 35787 | 1 | — | 0490-tools-2.js |
| openToolId | 35788 | 1 | — | 0490-tools-2.js |
| open3dTry | 35789 | 7 | — | 0490-tools-2.js |
| needLine | 35796 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35797 | 36 | — | 0490-tools-2.js |
| openAppCard | 35833 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35852 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35857 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35865 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35877 | 8 | — | 0500-lists.js |
| openLists | 35885 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35909 | 2 | — | 0510-result-actions.js |
| copyActs | 35911 | 1 | — | 0510-result-actions.js |
| valueSheet | 35912 | 6 | — | 0510-result-actions.js |
| resultSheet | 35926 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35939 | 7 | — | 0510-result-actions.js |
| keepResult | 35953 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36128 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36336 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36379 | 1 | — | 0520-settings.js |
| updateChips | 36380 | 12 | — | 0520-settings.js |
| fitBar | 36400 | 6 | — | 0520-settings.js |
| fitEntry | 36425 | 27 | — | 0520-settings.js |
| fieldInSight | 36454 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36464 | 10 | — | 0520-settings.js |
| precisionOther | 36475 | 6 | — | 0520-settings.js |
| cycle | 36481 | 7 | — | 0520-settings.js |
| quickNow | 36492 | 1 | — | 0520-settings.js |
| quickSheet | 36493 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36515 | 6 | — | 0520-settings.js |
| saveSettings | 36526 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36544 | 5 | — | 0530-about.js |
| shareApp | 36550 | 6 | — | 0530-about.js |
| sendFeedback | 36558 | 9 | — | 0530-about.js |
| openAbout | 36567 | 51 | — | 0530-about.js |
| loadLicenses | 36619 | 10 | — | 0530-about.js |
| openLicenses | 36629 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36658 | 1 | — | 0540-pro.js |
| proPrompt | 36664 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36701 | 5 | — | 0540-pro.js |
| openTerms | 36709 | 1 | — | 0540-pro.js |
| cautionLine | 36715 | 4 | — | 0540-pro.js |
| joinSentences | 36720 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36725 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36737 | 1 | — | 0540-pro.js |
| PRO_LINE | 36739 | 24 | — | 0540-pro.js |
| PRO_INFO | 36764 | 32 | — | 0540-pro.js |
| proFeatures | 36800 | 7 | — | 0540-pro.js |
| proIco | 36830 | 6 | — | 0540-pro.js |
| freeFeatures | 36837 | 6 | — | 0540-pro.js |
| openPro | 36843 | 7 | — | 0540-pro.js |
| proStrip | 36854 | 18 | — | 0540-pro.js |
| fillPro | 36872 | 78 | — | 0540-pro.js |
| buyPro | 36950 | 4 | — | 0540-pro.js |
| restorePro | 36954 | 5 | — | 0540-pro.js |
| proChanged | 36960 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36976 | 30 | — | 0550-export.js |
| plainNumber | 37011 | 4 | — | 0550-export.js |
| clearHistImport | 37023 | 4 | histImport | 0550-export.js |
| importHistory | 37027 | 6 | histImport | 0550-export.js |
| csvContext | 37048 | 6 | — | 0550-export.js |
| readContext | 37054 | 13 | — | 0550-export.js |
| mapSnapshot | 37067 | 1 | — | 0550-export.js |
| fitFormOk | 37072 | 1 | — | 0550-export.js |
| histArith | 37073 | 1 | — | 0550-export.js |
| histValueOk | 37074 | 1 | — | 0550-export.js |
| saysExact | 37077 | 1 | — | 0550-export.js |
| keptValueOk | 37078 | 1 | — | 0550-export.js |
| histDec | 37086 | 1 | — | 0550-export.js |
| histKindCell | 37094 | 1 | — | 0550-export.js |
| histValueCell | 37102 | 1 | — | 0550-export.js |
| histSolFits | 37105 | 9 | — | 0550-export.js |
| histValueFits | 37117 | 21 | — | 0550-export.js |
| histToolFromFile | 37142 | 15 | — | 0550-export.js |
| exprForm | 37161 | 1 | — | 0550-export.js |
| histKeyExpr | 37162 | 1 | — | 0550-export.js |
| histFromComma | 37164 | 7 | — | 0550-export.js |
| histFromFile | 37175 | 6 | — | 0550-export.js |
| histExprFromFile | 37184 | 4 | — | 0550-export.js |
| histMinute | 37190 | 1 | — | 0550-export.js |
| histFileSame | 37203 | 23 | — | 0550-export.js |
| histAnswerKey | 37229 | 6 | — | 0550-export.js |
| histSameLine | 37238 | 2 | — | 0550-export.js |
| renumberRead | 37244 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37259 | 6 | — | 0550-export.js |
| parseHistoryFile | 37266 | 94 | — | 0550-export.js |
| histCsvKey | 37385 | 1 | — | 0550-export.js |
| readHistoryFile | 37394 | 85 | histPinned | 0550-export.js |
| historyFileText | 37483 | 1 | — | 0550-export.js |
| exportHistory | 37486 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37517 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37522 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37530 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37540 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37546 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37555 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37573 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37603 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37626 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37633 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37670 | 7 | — | 0570-back-pause.js |
| resetKeys | 37681 | 5 | — | 0570-back-pause.js |
| resetSheet | 37686 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37711 | 12 | — | 0570-back-pause.js |
| undoReady | 37725 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37729 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37731 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37734 | 7 | — | 0570-back-pause.js |
| resetAll | 37741 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37771 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37780 | 23 | — | 0570-back-pause.js |
| defsOf | 37803 | 1 | — | 0570-back-pause.js |
| namesGone | 37805 | 10 | — | 0570-back-pause.js |
| putBackLater | 37818 | 7 | — | 0570-back-pause.js |
| lostSheet | 37827 | 10 | — | 0570-back-pause.js |
| resetUndo | 37837 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37898 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37907 | 4 | — | 0570-back-pause.js |
| plainObj | 37911 | 1 | — | 0570-back-pause.js |
| keptInner | 37913 | 1 | — | 0570-back-pause.js |
| nameOk | 37915 | 1 | — | 0570-back-pause.js |
| textOk | 37916 | 1 | — | 0570-back-pause.js |
| defVarOk | 37917 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37918 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37921 | 2 | — | 0570-back-pause.js |
| backupValue | 37924 | 57 | — | 0570-back-pause.js |
| backupCheck | 37984 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38033 | 4 | — | 0570-back-pause.js |
| utf8Size | 38058 | 10 | — | 0570-back-pause.js |
| megabytes | 38068 | 1 | — | 0570-back-pause.js |
| groupedInt | 38069 | 1 | — | 0570-back-pause.js |
| backupOver | 38071 | 35 | — | 0570-back-pause.js |
| backupData | 38107 | 24 | — | 0570-back-pause.js |
| backupExport | 38131 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38168 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38182 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38200 | 13 | — | 0570-back-pause.js |
| backupArrived | 38214 | 7 | — | 0570-back-pause.js |
| backupSheet | 38222 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38252 | 1 | — | 0570-back-pause.js |
| defineEach | 38254 | 13 | — | 0570-back-pause.js |
| backupApply | 38267 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38318 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38319 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38352 | 3 | — | 0580-boot.js |
| activeSkin | 38355 | 1 | — | 0580-boot.js |
| skinFace | 38357 | 6 | — | 0580-boot.js |
| openSettingAt | 38364 | 8 | — | 0580-boot.js |
| openThemes | 38373 | 5 | — | 0580-boot.js |
| closeSkinTip | 38383 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38384 | 21 | skinTip | 0580-boot.js |
| tellBars | 38408 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38418 | 7 | — | 0580-boot.js |
| addKeyHint | 38426 | 4 | — | 0580-boot.js |
| syncKeyHints | 38430 | 6 | — | 0580-boot.js |
| fitKeyHints | 38438 | 13 | — | 0580-boot.js |
| applyTheme | 38452 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38483 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38508 | 19 | — | 0580-boot.js |
| chooseLanguage | 38530 | 5 | — | 0580-boot.js |
| langAutoLabel | 38536 | 5 | — | 0580-boot.js |
| langAutoNote | 38541 | 1 | — | 0580-boot.js |
| setLanguage | 38542 | 25 | — | 0580-boot.js |
| boot | 38591 | 29 | — | 0580-boot.js |
| startupMark | 38625 | 8 | — | 0580-boot.js |
| startEngine | 38633 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
