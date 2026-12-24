# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,377、ページの関数の一番上の関数 1,671、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23326 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31246 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30277 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24717 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5330 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23070 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26155 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 28145 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| buildConverter | 32002 | 215 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34821 | 208 | settings | 0520-settings.js |
| openPlot | 13875 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16795 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25369 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22155 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9198 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33065 | 187 | tools | 0480-tools-1.js |
| build3d | 19466 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21148 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20233 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17018 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21947 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11579 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29877 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26508 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32816 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16538 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17581 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4803 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16290 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14570 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11747 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1798 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2793 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28379 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10937 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1805 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2296 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2532 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26680 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8316 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2758 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26808 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30150 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1802 | 53 | 2 | keepLine, releaseKept |
| histSel | 1780 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1807 | 7 | 2 | liveCell, liveCellOff |
| page | 2089 | 7 | 2 | setPage, settingsChanged |
| sugData | 12698 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1782 | 5 | 2 | memAdd, memOp |
| backupTip | 37004 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1780 | 4 | 2 | closeNews, showNews |
| fromBand | 1808 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5294 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5294 | 3 | 2 | commit, commitWork |
| skinTip | 37069 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1780 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1807 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1878 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1806 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5294 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12132 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12698 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35709 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 82 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3462 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2340 | 6 | 1 | foldKeys |
| dualKeys | 2296 | 5 | 1 | applyDualKeys |
| histTouching | 1821 | 4 | 1 | histTouchEnd |
| rpnKeys | 2251 | 4 | 1 | buildKeypad |
| digitsSeen | 27583 | 4 | 1 | digitsMark |
| histReveal | 1811 | 3 | 1 | revealHistLine |
| pinch | 1938 | 3 | 1 | bindPinch |
| engineName | 35222 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1806 | 2 | 1 | showPreview |
| progEl | 2468 | 2 | 1 | progBand |
| rpnEl | 2667 | 2 | 1 | rpnPaint |
| previewTimer | 3462 | 2 | 1 | exprChanged |
| busyTimer | 5294 | 2 | 1 | commitWork |
| flashTimer | 5617 | 2 | 1 | flashRecorded |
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
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 787 | 1 | — | 0040-settings.js |
| clampText | 788 | 1 | — | 0040-settings.js |
| textFactor | 789 | 1 | — | 0040-settings.js |
| textScale | 790 | 1 | — | 0040-settings.js |
| histScale | 791 | 1 | — | 0040-settings.js |
| wrapMode | 799 | 1 | — | 0040-settings.js |
| wrapChars | 800 | 1 | — | 0040-settings.js |
| applyWrap | 801 | 5 | — | 0040-settings.js |
| applyTextSize | 810 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 826 | 5 | refitT | 0040-settings.js |
| setTextFactor | 833 | 8 | — | 0040-settings.js |
| saveSettings | 891 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 911 | 4 | — | 0050-number-format.js |
| localeFormat | 918 | 11 | — | 0050-number-format.js |
| groupLike | 936 | 14 | — | 0050-number-format.js |
| applyNumFmt | 951 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 983 | 14 | — | 0050-number-format.js |
| isDigit | 997 | 1 | — | 0050-number-format.js |
| ungroupDots | 1003 | 5 | — | 0050-number-format.js |
| unApart | 1011 | 1 | — | 0050-number-format.js |
| toInternal | 1012 | 12 | — | 0050-number-format.js |
| basedPoint | 1025 | 1 | — | 0050-number-format.js |
| toDisplay | 1030 | 1 | — | 0050-number-format.js |
| answerDisplay | 1032 | 1 | — | 0050-number-format.js |
| withSigns | 1033 | 7 | — | 0050-number-format.js |
| displayed | 1040 | 8 | — | 0050-number-format.js |
| mathSource | 1065 | 13 | — | 0050-number-format.js |
| commaMath | 1079 | 17 | — | 0050-number-format.js |
| decSign | 1097 | 1 | — | 0050-number-format.js |
| digitSpaces | 1109 | 27 | — | 0050-number-format.js |
| groupedRun | 1139 | 11 | — | 0050-number-format.js |
| barsProblem | 1153 | 5 | — | 0050-number-format.js |
| formatProblem | 1159 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1207 | 8 | — | 0060-pro.js |
| proOffered | 1215 | 1 | — | 0060-pro.js |
| hasPro | 1216 | 1 | — | 0060-pro.js |
| proGate | 1287 | 6 | — | 0060-pro.js |
| maxPrecision | 1293 | 1 | — | 0060-pro.js |
| try3dLeft | 1303 | 4 | — | 0060-pro.js |
| can3d | 1307 | 1 | — | 0060-pro.js |
| may3d | 1309 | 1 | — | 0060-pro.js |
| open3dOk | 1311 | 6 | — | 0060-pro.js |
| startTry3d | 1317 | 6 | — | 0060-pro.js |
| endTry3d | 1324 | 7 | — | 0060-pro.js |
| showTry3d | 1331 | 1 | — | 0060-pro.js |
| trycadLeft | 1336 | 1 | — | 0060-pro.js |
| trycadMark | 1340 | 1 | — | 0060-pro.js |
| trycadWasOn | 1341 | 1 | — | 0060-pro.js |
| cadOk | 1342 | 12 | — | 0060-pro.js |
| endTrycad | 1354 | 6 | — | 0060-pro.js |
| left3d | 1362 | 6 | — | 0060-pro.js |
| reviewApi | 1392 | 4 | — | 0060-pro.js |
| reviewRec | 1396 | 1 | — | 0060-pro.js |
| installTime | 1404 | 6 | — | 0060-pro.js |
| reviewWhy | 1411 | 22 | — | 0060-pro.js |
| reviewMoment | 1434 | 6 | — | 0060-pro.js |
| askReview | 1440 | 6 | — | 0060-pro.js |
| reviewNote | 1446 | 1 | — | 0060-pro.js |
| noteUse | 1452 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1457 | 9 | — | 0060-pro.js |
| reviewDone | 1467 | 7 | — | 0060-pro.js |
| decimalsOnly | 1481 | 1 | — | 0060-pro.js |
| optsFor | 1482 | 4 | — | 0060-pro.js |
| addNotes | 1489 | 4 | — | 0060-pro.js |
| exactBeside | 1496 | 4 | — | 0060-pro.js |
| plainerForms | 1500 | 17 | — | 0060-pro.js |
| engineOpts | 1517 | 7 | — | 0060-pro.js |
| timeLimit | 1547 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1565 | 14 | — | 0070-history.js |
| histLineCheck | 1607 | 16 | — | 0070-history.js |
| validAnsNo | 1623 | 1 | — | 0070-history.js |
| histNoOf | 1641 | 1 | — | 0070-history.js |
| numberLines | 1644 | 6 | histNo | 0070-history.js |
| ansSkip | 1659 | 1 | — | 0070-history.js |
| setAnsNos | 1668 | 4 | ansNos | 0070-history.js |
| ansOf | 1674 | 13 | — | 0070-history.js |
| ansFollowHistory | 1689 | 9 | — | 0070-history.js |
| ansOfNow | 1699 | 7 | — | 0070-history.js |
| keepAsAns | 1708 | 15 | — | 0070-history.js |
| ansNowIndex | 1724 | 6 | — | 0070-history.js |
| ansNowAt | 1731 | 6 | — | 0070-history.js |
| toAsk | 1752 | 1 | — | 0070-history.js |
| askUses | 1753 | 16 | — | 0070-history.js |
| saveHistoryNow | 1770 | 1 | — | 0070-history.js |
| trimHistory | 1773 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1832 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1838 | 1 | — | 0080-elements-1.js |
| histUser | 1839 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1840 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1866 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1881 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1892 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1914 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1920 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1939 | 1 | — | 0080-elements-1.js |
| pinchApply | 1942 | 9 | — | 0080-elements-1.js |
| freezeLong | 1955 | 9 | — | 0080-elements-1.js |
| thawLong | 1964 | 1 | — | 0080-elements-1.js |
| bindPinch | 1965 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2075 | 1 | — | 0080-elements-1.js |
| makeKey | 2114 | 45 | — | 0080-elements-1.js |
| bindPress | 2162 | 25 | — | 0080-elements-1.js |
| openVarPop | 2190 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2202 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2208 | 1 | — | 0080-elements-1.js |
| symPage | 2212 | 23 | — | 0080-elements-1.js |
| symFields | 2236 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2252 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2298 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2321 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2322 | 12 | — | 0080-elements-1.js |
| foldKeys | 2341 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2357 | 35 | — | 0080-elements-1.js |
| setPage | 2392 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2405 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2418 | 9 | — | 0080-elements-1.js |
| progOn | 2438 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2439 | 4 | — | 0080-elements-1.js |
| progType | 2444 | 7 | — | 0080-elements-1.js |
| progInt | 2452 | 5 | — | 0080-elements-1.js |
| progParts | 2457 | 11 | — | 0080-elements-1.js |
| progBand | 2469 | 10 | progEl | 0080-elements-1.js |
| progSave | 2479 | 1 | — | 0080-elements-1.js |
| rpnClean | 2495 | 10 | — | 0080-elements-1.js |
| rpnItem | 2506 | 8 | — | 0080-elements-1.js |
| rpnLine | 2515 | 1 | — | 0080-elements-1.js |
| rpnFill | 2517 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2524 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2531 | 1 | — | 0080-elements-1.js |
| rpnSave | 2533 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2534 | 1 | — | 0080-elements-1.js |
| rpnKey | 2538 | 7 | — | 0080-elements-1.js |
| rpnArg | 2548 | 14 | — | 0080-elements-1.js |
| rpnWork | 2565 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2575 | 1 | — | 0080-elements-1.js |
| rpnTake | 2576 | 15 | — | 0080-elements-1.js |
| rpnOp | 2591 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2616 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2627 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2638 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2644 | 7 | — | 0080-elements-1.js |
| rpnShown | 2655 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2668 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2698 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2701 | 6 | — | 0080-elements-1.js |
| progRefresh | 2708 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2713 | 37 | — | 0080-elements-1.js |
| offerUndo | 2759 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2764 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2782 | 8 | — | 0080-elements-1.js |
| tgt | 2794 | 1 | — | 0080-elements-1.js |
| targetChanged | 2795 | 1 | — | 0080-elements-1.js |
| boxSelected | 2797 | 1 | — | 0080-elements-1.js |
| insert | 2798 | 32 | — | 0080-elements-1.js |
| naturalKey | 2835 | 17 | — | 0080-elements-1.js |
| naturalMove | 2854 | 11 | — | 0080-elements-1.js |
| mlOn | 2873 | 1 | — | 0080-elements-1.js |
| mlSetup | 2884 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2915 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2917 | 1 | — | 0080-elements-1.js |
| mlFromField | 2921 | 22 | — | 0080-elements-1.js |
| mlPlain | 2943 | 5 | — | 0080-elements-1.js |
| mlChanged | 2950 | 11 | — | 0080-elements-1.js |
| mlText | 2961 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2962 | 2 | — | 0080-elements-1.js |
| mlWords | 2965 | 5 | — | 0080-elements-1.js |
| mlInsert | 2971 | 10 | — | 0080-elements-1.js |
| mlAction | 2982 | 8 | — | 0080-elements-1.js |
| action | 2990 | 91 | — | 0080-elements-1.js |
| toggleKeyboard | 3082 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3201 | 14 | — | 0080-elements-1.js |
| autosize | 3215 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3237 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3244 | 15 | — | 0080-elements-1.js |
| revealX | 3259 | 15 | — | 0080-elements-1.js |
| focusExpr | 3274 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3292 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3334 | 1 | — | 0086-key-modes.js |
| kmParen | 3336 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3342 | 5 | — | 0086-key-modes.js |
| kmBuild | 3347 | 11 | — | 0086-key-modes.js |
| kmTitle | 3358 | 1 | — | 0086-key-modes.js |
| kmChoose | 3359 | 5 | — | 0086-key-modes.js |
| kmSet | 3364 | 4 | — | 0086-key-modes.js |
| kmSync | 3369 | 22 | — | 0086-key-modes.js |
| kmLeave | 3392 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3396 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3415 | 9 | — | 0090-elements-2.js |
| givenExpr | 3431 | 21 | — | 0090-elements-2.js |
| normalizeField | 3452 | 7 | — | 0090-elements-2.js |
| noteField | 3469 | 9 | — | 0090-elements-2.js |
| stepField | 3478 | 13 | — | 0090-elements-2.js |
| syncTyping | 3493 | 1 | — | 0090-elements-2.js |
| exprChanged | 3494 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3515 | 1 | — | 0090-elements-2.js |
| asRead | 3516 | 1 | — | 0090-elements-2.js |
| treeProblem | 3518 | 17 | — | 0090-elements-2.js |
| isOpen | 3536 | 1 | — | 0090-elements-2.js |
| updateMathView | 3541 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3571 | 9 | — | 0090-elements-2.js |
| mathMarks | 3583 | 9 | — | 0090-elements-2.js |
| naturalSource | 3595 | 8 | — | 0090-elements-2.js |
| revealAt | 3603 | 10 | — | 0090-elements-2.js |
| revealIn | 3614 | 5 | — | 0090-elements-2.js |
| inputNotes | 3651 | 75 | — | 0090-elements-2.js |
| withNotes | 3728 | 10 | — | 0090-elements-2.js |
| previewFor | 3740 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3765 | 9 | — | 0090-elements-2.js |
| previewRefs | 3777 | 9 | — | 0090-elements-2.js |
| runPreview | 3786 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3823 | 16 | — | 0090-elements-2.js |
| shownText | 3840 | 6 | — | 0090-elements-2.js |
| displayResult | 3846 | 6 | — | 0090-elements-2.js |
| copyResultText | 3854 | 5 | — | 0090-elements-2.js |
| latexOf | 3862 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3896 | 20 | — | 0090-elements-2.js |
| ungroupText | 3918 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3924 | 4 | — | 0090-elements-2.js |
| resultText | 3928 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3939 | 40 | — | 0090-elements-2.js |
| supText | 3992 | 1 | — | 0090-elements-2.js |
| topApprox | 3994 | 13 | — | 0090-elements-2.js |
| resultLines | 4008 | 7 | — | 0090-elements-2.js |
| hasUnits | 4016 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4022 | 7 | — | 0090-elements-2.js |
| numberNodes | 4032 | 41 | — | 0090-elements-2.js |
| plainInto | 4074 | 14 | — | 0090-elements-2.js |
| groupText | 4094 | 14 | — | 0090-elements-2.js |
| mathWords | 4112 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4176 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4207 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4244 | 7 | — | 0090-elements-2.js |
| showResult | 4251 | 20 | — | 0090-elements-2.js |
| showReply | 4271 | 1 | — | 0090-elements-2.js |
| fitLines | 4274 | 33 | — | 0090-elements-2.js |
| isMathWord | 4310 | 1 | — | 0090-elements-2.js |
| mathResult | 4313 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4524 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4525 | 6 | — | 0090-elements-2.js |
| kindText | 4563 | 7 | — | 0090-elements-2.js |
| localMessage | 4572 | 15 | — | 0090-elements-2.js |
| sayable | 4595 | 1 | — | 0090-elements-2.js |
| POLE | 4596 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4597 | 1 | — | 0090-elements-2.js |
| typedCall | 4599 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4603 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4614 | 1 | — | 0100-giac-1.js |
| casKind | 4618 | 4 | — | 0100-giac-1.js |
| lateReply | 4622 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4624 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4635 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4636 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4646 | 7 | — | 0100-giac-1.js |
| casHint | 4654 | 13 | — | 0100-giac-1.js |
| casLoad | 4670 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4674 | 9 | — | 0100-giac-1.js |
| casFailText | 4685 | 1 | — | 0100-giac-1.js |
| casPlain | 4692 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4693 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4698 | 6 | — | 0100-giac-1.js |
| casChecks | 4707 | 1 | — | 0100-giac-1.js |
| casSame | 4708 | 1 | — | 0100-giac-1.js |
| casClose | 4708 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4709 | 1 | — | 0100-giac-1.js |
| casCheck | 4709 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4716 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4746 | 21 | — | 0100-giac-1.js |
| casAngled | 4772 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4778 | 12 | — | 0100-giac-1.js |
| casSigned | 4793 | 9 | — | 0100-giac-1.js |
| casTry | 4803 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4949 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4972 | 64 | — | 0100-giac-1.js |
| whyNone | 5037 | 6 | — | 0100-giac-1.js |
| topArgs | 5044 | 10 | — | 0100-giac-1.js |
| orderNote | 5056 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5059 | 1 | — | 0100-giac-1.js |
| engineForm | 5060 | 1 | — | 0100-giac-1.js |
| exactAgain | 5071 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5082 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5120 | 15 | — | 0100-giac-1.js |
| quantityName | 5135 | 1 | — | 0100-giac-1.js |
| dimText | 5137 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5149 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5154 | 25 | — | 0100-giac-1.js |
| showPreview | 5187 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5199 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5200 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5201 | 36 | — | 0100-giac-1.js |
| inchHint | 5240 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5251 | 1 | — | 0100-giac-1.js |
| symbolNote | 5254 | 21 | — | 0100-giac-1.js |
| inchNote | 5275 | 11 | — | 0100-giac-1.js |
| cutMessage | 5287 | 6 | — | 0100-giac-1.js |
| commit | 5311 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5327 | 3 | — | 0100-giac-1.js |
| commitWork | 5330 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5611 | 1 | — | 0100-giac-1.js |
| keptStale | 5612 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5614 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5618 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5627 | 12 | — | 0100-giac-1.js |
| keepLine | 5639 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5680 | 20 | — | 0100-giac-1.js |
| releaseKept | 5702 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5734 | 1 | — | 0100-giac-1.js |
| keptCut | 5741 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5792 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5817 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5827 | 16 | — | 0100-giac-1.js |
| definitionMade | 5843 | 24 | — | 0100-giac-1.js |
| setInput | 5867 | 12 | — | 0100-giac-1.js |
| hasAns | 5885 | 1 | — | 0110-giac-2.js |
| ansResolved | 5886 | 14 | — | 0110-giac-2.js |
| ansAgain | 5905 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5929 | 7 | — | 0110-giac-2.js |
| announce | 5961 | 7 | — | 0110-giac-2.js |
| formBoxes | 5994 | 1 | — | 0110-giac-2.js |
| cfRow | 5996 | 1 | — | 0110-giac-2.js |
| cfCol | 5997 | 1 | — | 0110-giac-2.js |
| cfOp | 5998 | 1 | — | 0110-giac-2.js |
| cfBig | 5999 | 1 | — | 0110-giac-2.js |
| cfT | 6000 | 1 | — | 0110-giac-2.js |
| cfLbl | 6001 | 1 | — | 0110-giac-2.js |
| textWidth | 6101 | 1 | — | 0110-giac-2.js |
| cfTeX | 6103 | 1 | — | 0110-giac-2.js |
| renderTeX | 6104 | 4 | — | 0110-giac-2.js |
| scanBox | 6112 | 11 | — | 0110-giac-2.js |
| boxText | 6124 | 5 | — | 0110-giac-2.js |
| asUnknown | 6132 | 5 | — | 0110-giac-2.js |
| formUnknown | 6140 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6142 | 9 | — | 0110-giac-2.js |
| formVar | 6152 | 5 | — | 0110-giac-2.js |
| formValue | 6157 | 10 | — | 0110-giac-2.js |
| eqNames | 6168 | 4 | — | 0110-giac-2.js |
| countEq | 6172 | 1 | — | 0110-giac-2.js |
| formProblems | 6174 | 36 | — | 0110-giac-2.js |
| formMissing | 6211 | 9 | — | 0110-giac-2.js |
| openForm | 6221 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6344 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6406 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6430 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6480 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6484 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6519 | 7 | — | 0110-giac-2.js |
| showCellPos | 6526 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6531 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6560 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6570 | 1 | — | 0110-giac-2.js |
| buildEquations | 6571 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6605 | 2 | — | 0110-giac-2.js |
| removeEquation | 6607 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6618 | 6 | — | 0110-giac-2.js |
| eqSide | 6625 | 5 | — | 0110-giac-2.js |
| solveExpr | 6630 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6644 | 4 | — | 0110-giac-2.js |
| closeForm | 6648 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6660 | 4 | — | 0110-giac-2.js |
| focusBox | 6667 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6676 | 11 | — | 0110-giac-2.js |
| formEnter | 6690 | 17 | — | 0110-giac-2.js |
| formChanged | 6707 | 68 | — | 0110-giac-2.js |
| revealResult | 6779 | 14 | — | 0110-giac-2.js |
| formInsert | 6794 | 17 | — | 0110-giac-2.js |
| formCalculate | 6811 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6844 | 8 | — | 0110-giac-2.js |
| formRestore | 6852 | 8 | — | 0110-giac-2.js |
| formRemember | 6861 | 19 | — | 0110-giac-2.js |
| keepDraft | 6883 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6888 | 5 | — | 0110-giac-2.js |
| formStep | 6894 | 14 | — | 0110-giac-2.js |
| formClear | 6908 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6919 | 23 | — | 0110-giac-2.js |
| matrixCells | 6943 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6953 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6966 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6983 | 11 | — | 0110-giac-2.js |
| pasteValue | 6996 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7004 | 10 | — | 0110-giac-2.js |
| pastedValues | 7015 | 12 | — | 0110-giac-2.js |
| pasteText | 7029 | 6 | — | 0110-giac-2.js |
| clipApi | 7038 | 1 | — | 0110-giac-2.js |
| clipShow | 7041 | 4 | — | 0110-giac-2.js |
| clipLook | 7045 | 8 | — | 0110-giac-2.js |
| clipPaste | 7053 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7066 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7133 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7142 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7171 | 27 | — | 0110-giac-2.js |
| parseBlock | 7198 | 17 | — | 0110-giac-2.js |
| formPaste | 7215 | 42 | — | 0110-giac-2.js |
| splitTop | 7259 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7270 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7313 | 9 | — | 0110-giac-2.js |
| hasX | 7328 | 1 | — | 0110-giac-2.js |
| r6 | 7329 | 1 | — | 0110-giac-2.js |
| eqVars | 7330 | 4 | — | 0110-giac-2.js |
| formGraphable | 7334 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7354 | 12 | — | 0110-giac-2.js |
| around | 7366 | 1 | — | 0110-giac-2.js |
| pairText | 7367 | 1 | — | 0110-giac-2.js |
| formGraph | 7368 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7452 | 11 | — | 0120-giac-3.js |
| plotSystem | 7464 | 15 | — | 0120-giac-3.js |
| matrixRows | 7490 | 15 | — | 0120-giac-3.js |
| graphRoute | 7505 | 39 | — | 0120-giac-3.js |
| graphOf | 7544 | 23 | — | 0120-giac-3.js |
| graphLabel | 7568 | 2 | — | 0120-giac-3.js |
| plottable | 7575 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7584 | 1 | — | 0120-giac-3.js |
| beforeClose | 7586 | 4 | — | 0120-giac-3.js |
| selectBox | 7592 | 17 | — | 0120-giac-3.js |
| firstPart | 7611 | 1 | — | 0120-giac-3.js |
| referenceParts | 7625 | 1 | — | 0120-giac-3.js |
| referenceText | 7626 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7627 | 1 | — | 0120-giac-3.js |
| lineRefs | 7629 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7630 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7657 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7678 | 22 | — | 0120-giac-3.js |
| putAns | 7704 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7715 | 1 | — | 0120-giac-3.js |
| isOwnName | 7726 | 1 | — | 0120-giac-3.js |
| ansApart | 7727 | 1 | — | 0120-giac-3.js |
| ansFixed | 7728 | 12 | — | 0120-giac-3.js |
| ansNot | 7740 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7754 | 1 | — | 0120-giac-3.js |
| hasConstant | 7785 | 4 | — | 0120-giac-3.js |
| rowValue | 7790 | 9 | — | 0120-giac-3.js |
| insertText | 7802 | 1 | — | 0120-giac-3.js |
| wrapValue | 7803 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7806 | 7 | — | 0120-giac-3.js |
| roundHowText | 7814 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7820 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7826 | 1 | — | 0120-giac-3.js |
| sureZeros | 7831 | 5 | — | 0120-giac-3.js |
| farFrom | 7837 | 8 | — | 0120-giac-3.js |
| halfUlp | 7846 | 1 | — | 0120-giac-3.js |
| keptValue | 7854 | 8 | — | 0120-giac-3.js |
| applyUnc | 7864 | 1 | — | 0120-giac-3.js |
| settlePM | 7869 | 1 | — | 0120-giac-3.js |
| settleUnc | 7874 | 23 | — | 0120-giac-3.js |
| pmRight | 7914 | 1 | — | 0120-giac-3.js |
| lossKind | 7915 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7930 | 1 | — | 0120-giac-3.js |
| lossFound | 7934 | 18 | — | 0120-giac-3.js |
| settleLoss | 7954 | 35 | — | 0120-giac-3.js |
| lossPreview | 7991 | 6 | — | 0120-giac-3.js |
| decParts | 7999 | 1 | — | 0120-giac-3.js |
| sigDigits | 8001 | 1 | — | 0120-giac-3.js |
| roundSig | 8003 | 1 | — | 0120-giac-3.js |
| decAgree | 8005 | 1 | — | 0120-giac-3.js |
| curPrecision | 8007 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8011 | 1 | — | 0120-giac-3.js |
| ansBack | 8027 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8045 | 1 | — | 0120-giac-3.js |
| bigGet | 8051 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8054 | 1 | — | 0120-giac-3.js |
| bigTried | 8055 | 1 | — | 0120-giac-3.js |
| hpGet | 8056 | 1 | — | 0120-giac-3.js |
| selUnc | 8060 | 5 | — | 0120-giac-3.js |
| lineUsable | 8066 | 1 | — | 0120-giac-3.js |
| refApprox | 8068 | 7 | — | 0120-giac-3.js |
| refineRefs | 8079 | 36 | — | 0120-giac-3.js |
| askExact | 8121 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8129 | 10 | — | 0120-giac-3.js |
| knowSure | 8141 | 26 | — | 0120-giac-3.js |
| sureRefs | 8168 | 6 | — | 0120-giac-3.js |
| lineAgain | 8179 | 1 | — | 0120-giac-3.js |
| ungrouped | 8180 | 1 | — | 0120-giac-3.js |
| bigExact | 8181 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8222 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8234 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8240 | 4 | — | 0120-giac-3.js |
| insertResult | 8245 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8283 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8292 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8294 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8300 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8301 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8309 | 1 | — | 0120-giac-3.js |
| renderHistory | 8317 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8356 | 4 | — | 0120-giac-3.js |
| drawOlder | 8360 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8375 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8379 | 12 | — | 0120-giac-3.js |
| historyItem | 8392 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8455 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8481 | 16 | — | 0120-giac-3.js |
| oneItems | 8503 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8504 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8505 | 11 | — | 0120-giac-3.js |
| oneLines | 8516 | 14 | — | 0120-giac-3.js |
| edgeFade | 8532 | 6 | — | 0120-giac-3.js |
| fadeSel | 8542 | 1 | — | 0120-giac-3.js |
| fadesIn | 8543 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8556 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8568 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8599 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8651 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8652 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8660 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8695 | 1 | — | 0120-giac-3.js |
| historyMenu | 8696 | 93 | — | 0120-giac-3.js |
| functionOfX | 8792 | 8 | — | 0120-giac-3.js |
| outerParens | 8801 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8820 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8879 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8889 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8899 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8912 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8916 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8928 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8930 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8943 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8946 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8966 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8972 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8973 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8980 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9010 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9011 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9015 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9033 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9151 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9198 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9389 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9451 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9486 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9507 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10621 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10635 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10638 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10644 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10645 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10662 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10666 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10667 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10679 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10689 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10751 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10791 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10921 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10963 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10970 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10971 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10983 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10984 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10985 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10986 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10992 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11018 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 11027 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11093 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11135 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11144 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11153 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11162 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11172 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11186 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11202 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11207 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11219 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11220 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11222 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11225 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11231 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11244 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11245 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11247 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11254 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11272 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11283 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11288 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11302 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11318 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11325 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11333 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11334 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11383 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11385 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11429 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11447 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11455 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11476 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11477 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11490 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11506 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11540 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11554 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11561 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11562 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11574 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11579 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11739 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11749 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11767 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11776 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11797 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11803 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11824 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11830 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11840 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11855 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11887 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11892 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11931 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11961 | 4 | — | 0150-a-line-of-the.js |
| layers | 11965 | 17 | — | 0150-a-line-of-the.js |
| panel | 11984 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12029 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12104 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12112 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12133 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12138 | 14 | — | 0160-examples.js |
| runStarter | 12152 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12162 | 1 | — | 0160-examples.js |
| useExample | 12304 | 5 | — | 0160-examples.js |
| openExamples | 12309 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12343 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12383 | 7 | — | 0170-catalogs.js |
| catName | 12427 | 1 | — | 0170-catalogs.js |
| openCatalog | 12546 | 73 | — | 0170-catalogs.js |
| localName | 12624 | 6 | — | 0170-catalogs.js |
| catalogRow | 12630 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12671 | 11 | — | 0170-catalogs.js |
| useItem | 12682 | 5 | — | 0170-catalogs.js |
| unitText | 12724 | 5 | — | 0170-catalogs.js |
| loadSugData | 12729 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12736 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12764 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12780 | 15 | — | 0170-catalogs.js |
| unitsIn | 12797 | 14 | — | 0170-catalogs.js |
| unitNote | 12811 | 1 | — | 0170-catalogs.js |
| conversionChips | 12846 | 13 | — | 0170-catalogs.js |
| nameChips | 12861 | 40 | — | 0170-catalogs.js |
| unitCategory | 12902 | 4 | — | 0170-catalogs.js |
| showSuggest | 12906 | 11 | — | 0170-catalogs.js |
| applySuggest | 12918 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12939 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12981 | 62 | — | 0170-catalogs.js |
| argContext | 13049 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13068 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13104 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13132 | 1 | — | 0180-plot.js |
| topParts | 13134 | 12 | — | 0180-plot.js |
| topEquals | 13147 | 9 | — | 0180-plot.js |
| polarText | 13157 | 1 | — | 0180-plot.js |
| lineItems | 13159 | 28 | — | 0180-plot.js |
| equal2dKey | 13191 | 1 | — | 0180-plot.js |
| equal2dFor | 13192 | 9 | — | 0180-plot.js |
| plotItems | 13201 | 7 | — | 0180-plot.js |
| itemDefines | 13211 | 1 | — | 0180-plot.js |
| boxKind | 13226 | 1 | — | 0180-plot.js |
| tRange | 13228 | 1 | — | 0180-plot.js |
| sampleCurve | 13230 | 27 | — | 0180-plot.js |
| marchCells | 13259 | 48 | — | 0180-plot.js |
| gridAxis | 13307 | 1 | — | 0180-plot.js |
| computeImplicit | 13309 | 50 | — | 0180-plot.js |
| implicitWindow | 13360 | 8 | — | 0180-plot.js |
| shownExpr | 13371 | 1 | — | 0180-plot.js |
| setItems | 13372 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13412 | 1 | — | 0190-sliders.js |
| sliderLetters | 13414 | 10 | — | 0190-sliders.js |
| withSliders | 13425 | 4 | — | 0190-sliders.js |
| sliderOf | 13432 | 9 | — | 0190-sliders.js |
| sliderSet | 13441 | 5 | — | 0190-sliders.js |
| sliderValues | 13446 | 5 | — | 0190-sliders.js |
| sliderShown | 13451 | 1 | — | 0190-sliders.js |
| sliderBox | 13454 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13582 | 22 | — | 0190-sliders.js |
| sliderGif | 13606 | 39 | — | 0190-sliders.js |
| frameWithBand | 13646 | 12 | — | 0190-sliders.js |
| closedCurve | 13660 | 6 | — | 0190-sliders.js |
| selfCrossings | 13672 | 35 | — | 0190-sliders.js |
| crossesItself | 13707 | 38 | — | 0190-sliders.js |
| overlapShare | 13748 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13784 | 1 | — | 0190-sliders.js |
| curveValue | 13785 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13801 | 23 | — | 0190-sliders.js |
| computeCurves | 13824 | 12 | — | 0190-sliders.js |
| curvesBox | 13837 | 8 | — | 0190-sliders.js |
| drawCurves | 13845 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13865 | 10 | — | 0190-sliders.js |
| openPlot | 13875 | 204 | — | 0190-sliders.js |
| openPlotWith | 14087 | 30 | — | 0190-sliders.js |
| askEngine | 14122 | 4 | — | 0190-sliders.js |
| askNumber | 14131 | 4 | — | 0190-sliders.js |
| askText | 14137 | 1 | — | 0190-sliders.js |
| withoutC | 14141 | 8 | — | 0190-sliders.js |
| applyPending | 14150 | 45 | — | 0190-sliders.js |
| compute | 14195 | 98 | — | 0190-sliders.js |
| autoView | 14293 | 50 | — | 0190-sliders.js |
| ctlRoom | 14344 | 4 | — | 0190-sliders.js |
| withoutRoom | 14349 | 5 | — | 0190-sliders.js |
| gifRoom | 14355 | 5 | — | 0190-sliders.js |
| niceStep | 14360 | 6 | — | 0190-sliders.js |
| fmt | 14367 | 7 | — | 0190-sliders.js |
| gridValues | 14376 | 8 | — | 0190-sliders.js |
| viewOk | 14385 | 4 | — | 0190-sliders.js |
| draw | 14389 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14500 | 27 | — | 0190-sliders.js |
| shortValue | 14529 | 10 | — | 0190-sliders.js |
| zoom | 14539 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14570 | 134 | — | 0190-sliders.js |
| showPoint | 14704 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14730 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14778 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14779 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14784 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14800 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14804 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14805 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14820 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14849 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14859 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14880 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14932 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14936 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14937 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14939 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14943 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14954 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14965 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14975 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15001 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15017 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15038 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15045 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15052 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15071 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15089 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15091 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15104 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15131 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15133 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15138 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15151 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15159 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15161 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15181 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15204 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15210 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15217 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15236 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15267 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15279 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15292 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15294 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15299 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15305 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15306 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15308 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15309 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15316 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15327 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15355 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15423 | 62 | — | 0230-area.js |
| syncAreaBox | 15486 | 8 | — | 0230-area.js |
| setAreaOpen | 15496 | 11 | — | 0230-area.js |
| revToggled | 15509 | 11 | — | 0230-area.js |
| revFailed | 15528 | 6 | — | 0230-area.js |
| revLit | 15534 | 1 | — | 0230-area.js |
| revTo3d | 15535 | 25 | — | 0230-area.js |
| revHint | 15562 | 13 | — | 0230-area.js |
| revReady | 15577 | 7 | — | 0230-area.js |
| buildShapes | 15588 | 27 | — | 0230-area.js |
| buildShapes2d | 15615 | 1 | — | 0230-area.js |
| drawShape2d | 15618 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15630 | 23 | — | 0230-area.js |
| areaG | 15653 | 1 | — | 0230-area.js |
| areaTyped | 15657 | 1 | — | 0230-area.js |
| areaPairChanged | 15658 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15730 | 16 | — | 0230-area.js |
| findCrossings | 15750 | 35 | — | 0230-area.js |
| crossingsOver | 15788 | 12 | — | 0230-area.js |
| niceNumber | 15802 | 14 | — | 0230-area.js |
| short | 15816 | 1 | — | 0230-area.js |
| splitRoots | 15818 | 8 | — | 0230-area.js |
| computeArea | 15829 | 11 | — | 0230-area.js |
| areaNotDrawn | 15841 | 10 | — | 0230-area.js |
| areaKey | 15852 | 4 | — | 0230-area.js |
| showAreaMode | 15856 | 7 | — | 0230-area.js |
| setAreaMode | 15863 | 11 | — | 0230-area.js |
| revealArea | 15875 | 9 | — | 0230-area.js |
| computeAreaOnly | 15885 | 75 | — | 0230-area.js |
| seriesY | 15962 | 11 | — | 0230-area.js |
| drawArea | 15973 | 88 | — | 0230-area.js |
| fmtK | 16062 | 5 | — | 0230-area.js |
| revState | 16068 | 4 | — | 0230-area.js |
| revUndoable | 16072 | 12 | — | 0230-area.js |
| revRestore | 16084 | 7 | — | 0230-area.js |
| revOpen | 16092 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16111 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16112 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16114 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16119 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16131 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16134 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16149 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16183 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16190 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16198 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16219 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16229 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16233 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16288 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16290 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16428 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16455 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16538 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16684 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16716 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16729 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16745 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16746 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16748 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16760 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16773 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16780 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16784 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16795 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17001 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17018 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17183 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17201 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17204 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17228 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17248 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17255 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17280 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17293 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17359 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17472 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17507 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17520 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17550 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17572 | 1 | — | 0260-volume.js |
| shapeTo3d | 17574 | 7 | — | 0260-volume.js |
| buildVolume3d | 17581 | 143 | — | 0260-volume.js |
| volumeAuto | 17726 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17738 | 6 | — | 0260-volume.js |
| drawSphere | 17746 | 26 | — | 0260-volume.js |
| clearVolume | 17773 | 8 | — | 0260-volume.js |
| setVolumeShade | 17783 | 15 | — | 0260-volume.js |
| solidNow | 17806 | 7 | — | 0260-volume.js |
| showSolidValues | 17813 | 17 | — | 0260-volume.js |
| solidRefresh | 17831 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17836 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17843 | 30 | — | 0260-volume.js |
| volumeSetup | 17874 | 10 | — | 0260-volume.js |
| realRegion | 17894 | 10 | — | 0260-volume.js |
| findRealRegion | 17904 | 58 | — | 0260-volume.js |
| signChanges | 17963 | 9 | — | 0260-volume.js |
| polar | 17972 | 1 | — | 0260-volume.js |
| regionExpr | 17975 | 6 | — | 0260-volume.js |
| regionNumeric | 17983 | 10 | — | 0260-volume.js |
| regionDigits | 17994 | 1 | — | 0260-volume.js |
| regionExact | 18000 | 1 | — | 0260-volume.js |
| regionIntegral | 18003 | 9 | — | 0260-volume.js |
| aboutValue | 18013 | 1 | — | 0260-volume.js |
| computeVolume | 18016 | 32 | — | 0260-volume.js |
| encOffer | 18051 | 9 | — | 0260-volume.js |
| computeSurface | 18062 | 64 | — | 0260-volume.js |
| encD | 18149 | 1 | — | 0260-volume.js |
| encGrid | 18151 | 5 | — | 0260-volume.js |
| encParts | 18157 | 22 | — | 0260-volume.js |
| encEdge | 18181 | 14 | — | 0260-volume.js |
| nearSimples | 18196 | 12 | — | 0260-volume.js |
| nearSimple | 18208 | 1 | — | 0260-volume.js |
| shiftSq | 18210 | 1 | — | 0260-volume.js |
| encValues | 18212 | 1 | — | 0260-volume.js |
| encRound | 18214 | 39 | — | 0260-volume.js |
| encRect | 18255 | 33 | — | 0260-volume.js |
| encSum | 18290 | 28 | — | 0260-volume.js |
| encNumeric | 18320 | 6 | — | 0260-volume.js |
| encText | 18327 | 12 | — | 0260-volume.js |
| encExpr | 18341 | 13 | — | 0260-volume.js |
| encIntegral | 18356 | 20 | — | 0260-volume.js |
| encRegion | 18379 | 34 | — | 0260-volume.js |
| computeEnclosed | 18414 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18504 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18505 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18518 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18530 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18551 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18553 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18653 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18726 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18743 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18743 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18745 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18752 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18767 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18775 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18781 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18815 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18825 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18837 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18921 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18927 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18936 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19015 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19017 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19026 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19051 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19082 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19148 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19168 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19181 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19192 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19193 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19199 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19257 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19258 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19258 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19259 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19260 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19261 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19262 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19299 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19313 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19314 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19320 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19344 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19353 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19388 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19395 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19398 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19405 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19423 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19427 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19453 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19460 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19465 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19466 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19651 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19664 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19714 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19722 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19738 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19772 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19790 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19791 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19798 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19804 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19816 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19821 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19836 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19855 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19876 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19926 | 10 | — | 0290-3d-plot-1.js |
| labText | 19937 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19940 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19941 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19952 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19967 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19972 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19991 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20006 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20035 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20037 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20039 | 1 | — | 0290-3d-plot-1.js |
| digits | 20041 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20051 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20055 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20062 | 29 | — | 0290-3d-plot-1.js |
| digText | 20092 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20101 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20103 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20105 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20109 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20121 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20201 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20210 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20226 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20233 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20406 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20433 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20462 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20483 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20495 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20508 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20521 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20579 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20582 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20611 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20689 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20720 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20761 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20806 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20813 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20819 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20828 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20833 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20839 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20840 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20841 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20845 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20846 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20847 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20855 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20907 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20931 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20988 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21018 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21051 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21075 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21082 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21141 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21148 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21359 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21378 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21421 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21424 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21425 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21427 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21431 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21437 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21552 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21601 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21621 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21756 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21769 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21826 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21947 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22112 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22155 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22356 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22377 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22379 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22390 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22409 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22440 | 1 | — | 0310-3d-plot-3.js |
| pp | 22442 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22445 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22452 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22462 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22469 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22507 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22547 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22555 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22562 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22592 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22594 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22601 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22618 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22632 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22707 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22822 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22892 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22921 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22974 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22999 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23058 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23070 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23322 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23326 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24113 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24126 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24147 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24178 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24398 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24399 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24401 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24410 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24411 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24413 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24416 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24417 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24423 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24434 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24435 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24448 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24481 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24495 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24515 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24538 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24562 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24583 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24598 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24618 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24644 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24654 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24678 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24691 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24717 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25254 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25260 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25262 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25281 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25339 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25343 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25349 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25357 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25369 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25575 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25578 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25581 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25582 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25583 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25609 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25616 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25628 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25637 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25657 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25680 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25686 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25690 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25709 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25747 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25791 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25825 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25827 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25828 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25834 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25836 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25848 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25861 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25873 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25884 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25903 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25916 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25938 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25945 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25957 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25962 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26007 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26035 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26050 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26087 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26155 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26375 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26400 | 14 | — | 0380-user-definitions.js |
| noteNames | 26415 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26434 | 8 | — | 0380-user-definitions.js |
| noArgument | 26443 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26444 | 27 | — | 0380-user-definitions.js |
| renameDef | 26475 | 9 | — | 0380-user-definitions.js |
| defsNow | 26485 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26491 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26507 | 1 | — | 0380-user-definitions.js |
| openDefs | 26508 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26654 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26662 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26681 | 9 | — | 0390-exchange-rates.js |
| openRates | 26690 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26724 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26734 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26735 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26744 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26755 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26765 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26809 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26830 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26842 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26855 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26868 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26869 | 28 | — | 0400-history-search-selection.js |
| selKey | 26902 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26903 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26927 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26952 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26960 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26989 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26997 | 12 | — | 0400-history-search-selection.js |
| selMore | 27009 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27082 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27087 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27099 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27100 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27116 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27125 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27150 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27175 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27189 | 7 | — | 0410-memory-keys.js |
| showMemory | 27196 | 10 | — | 0410-memory-keys.js |
| memOp | 27212 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27230 | 3 | — | 0410-memory-keys.js |
| memAdd | 27235 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27303 | 9 | — | 0420-what-is-new.js |
| NEWS_221 | 27312 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27317 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27334 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27344 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27350 | 5 | — | 0420-what-is-new.js |
| closeNews | 27357 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27358 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27414 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27437 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27438 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27441 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27452 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27454 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27483 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27493 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27498 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27507 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27557 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27559 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27575 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27584 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27593 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27611 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27633 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27651 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27660 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27677 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27680 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27686 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27695 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27705 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27716 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27740 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27761 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27762 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27776 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27782 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27788 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27803 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27907 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27914 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27942 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27948 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27957 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27964 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27971 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27973 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27979 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27984 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27989 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27990 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27991 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28000 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28005 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28016 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28023 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28047 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28050 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28067 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28098 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28105 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28108 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28111 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28115 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28126 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28145 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28364 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28382 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28384 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28392 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28395 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28404 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28411 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28418 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28446 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28447 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28451 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28463 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28477 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28539 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28572 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28660 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28673 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28706 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28770 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28772 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28810 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28817 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28819 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28820 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28822 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28824 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28826 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28829 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28833 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28835 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28836 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28837 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28839 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28841 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28854 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28858 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28859 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28863 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28922 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28932 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28942 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29040 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29114 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29163 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29237 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29277 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29283 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29341 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29348 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29350 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29370 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29371 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29372 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29374 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29377 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29378 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29424 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29439 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29443 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29449 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29455 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29501 | 1 | — | 0450-conversion.js |
| fuelFrom | 29502 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29505 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29524 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29526 | 5 | — | 0460-statistics-1.js |
| statNum | 29532 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29547 | 5 | — | 0460-statistics-1.js |
| statVal | 29556 | 4 | — | 0460-statistics-1.js |
| statPlain | 29568 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29579 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29591 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29603 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29616 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29623 | 4 | — | 0460-statistics-1.js |
| statMedian | 29633 | 1 | — | 0460-statistics-1.js |
| statSum | 29637 | 5 | — | 0460-statistics-1.js |
| statOne | 29643 | 17 | — | 0460-statistics-1.js |
| allSame | 29663 | 1 | — | 0460-statistics-1.js |
| statLine | 29666 | 17 | — | 0460-statistics-1.js |
| statR2 | 29685 | 10 | — | 0460-statistics-1.js |
| statModels | 29696 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29813 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29826 | 21 | — | 0460-statistics-1.js |
| slipKey | 29875 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29877 | 155 | — | 0460-statistics-1.js |
| importDecode | 30047 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30064 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30085 | 7 | — | 0460-statistics-1.js |
| importParse | 30093 | 33 | — | 0460-statistics-1.js |
| importFailText | 30126 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30137 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30152 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30227 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30251 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30257 | 2 | — | 0460-statistics-1.js |
| noteWord | 30261 | 1 | — | 0460-statistics-1.js |
| noteUses | 30263 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30277 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30951 | 9 | — | 0460-statistics-1.js |
| DISTS | 30961 | 7 | — | 0460-statistics-1.js |
| distCheck | 30970 | 7 | — | 0460-statistics-1.js |
| distPdf | 30978 | 14 | — | 0460-statistics-1.js |
| distMoments | 31013 | 7 | — | 0470-statistics-2.js |
| distRange | 31020 | 8 | — | 0470-statistics-2.js |
| distExpr | 31034 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31051 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31094 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31122 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31138 | 8 | — | 0470-statistics-2.js |
| tickNum | 31146 | 1 | — | 0470-statistics-2.js |
| binStep | 31150 | 10 | — | 0470-statistics-2.js |
| statPoly | 31161 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31182 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31184 | 1 | — | 0470-statistics-2.js |
| statsNow | 31190 | 1 | — | 0470-statistics-2.js |
| statsWith | 31197 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31209 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31232 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31246 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31988 | 5 | — | 0470-statistics-2.js |
| convertPane | 31995 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32002 | 215 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32423 | 1 | — | 0480-tools-1.js |
| toolMatches | 32424 | 6 | — | 0480-tools-1.js |
| toolTexts | 32435 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32448 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32457 | 4 | — | 0480-tools-1.js |
| toolMoment | 32466 | 1 | — | 0480-tools-1.js |
| toolCopy | 32467 | 1 | — | 0480-tools-1.js |
| toolKeep | 32468 | 1 | — | 0480-tools-1.js |
| toolMemo | 32470 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32471 | 1 | — | 0480-tools-1.js |
| itApi | 32472 | 8 | — | 0480-tools-1.js |
| loadCAD | 32481 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32487 | 4 | — | 0480-tools-1.js |
| cadApi | 32491 | 12 | — | 0480-tools-1.js |
| openCAD | 32503 | 4 | — | 0480-tools-1.js |
| pickCad | 32509 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32534 | 8 | — | 0480-tools-1.js |
| cadArrived | 32542 | 26 | — | 0480-tools-1.js |
| loadAR | 32569 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32572 | 4 | — | 0480-tools-1.js |
| arApi | 32578 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32585 | 3 | — | 0480-tools-1.js |
| loadTech | 32591 | 4 | — | 0480-tools-1.js |
| jsonOf | 32595 | 1 | — | 0480-tools-1.js |
| techApi | 32596 | 23 | — | 0480-tools-1.js |
| openTech | 32619 | 3 | — | 0480-tools-1.js |
| addToolLine | 32624 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32639 | 1 | — | 0480-tools-1.js |
| itKindOf | 32644 | 15 | — | 0480-tools-1.js |
| itWork | 32659 | 4 | — | 0480-tools-1.js |
| itPreview | 32664 | 8 | — | 0480-tools-1.js |
| itCommit | 32673 | 11 | — | 0480-tools-1.js |
| updateItBand | 32687 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32703 | 3 | — | 0480-tools-1.js |
| useTool | 32706 | 11 | — | 0480-tools-1.js |
| toolRow | 32717 | 5 | — | 0480-tools-1.js |
| openTools | 32722 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32788 | 2 | — | 0480-tools-1.js |
| PV | 32791 | 23 | — | 0480-tools-1.js |
| PHYS | 32816 | 144 | — | 0480-tools-1.js |
| sigDigits | 32961 | 8 | — | 0480-tools-1.js |
| sigRound | 32971 | 13 | — | 0480-tools-1.js |
| unitShow | 32985 | 1 | — | 0480-tools-1.js |
| supNum | 32986 | 1 | — | 0480-tools-1.js |
| unitDim | 32989 | 8 | — | 0480-tools-1.js |
| closedExpr | 33000 | 1 | — | 0480-tools-1.js |
| physValue | 33001 | 15 | — | 0480-tools-1.js |
| physParse | 33017 | 6 | — | 0480-tools-1.js |
| physSolve | 33024 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 33065 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33260 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33261 | 1 | — | 0480-tools-1.js |
| prRng | 33264 | 5 | — | 0480-tools-1.js |
| prGcd | 33269 | 1 | — | 0480-tools-1.js |
| prQ | 33270 | 1 | — | 0480-tools-1.js |
| prQtext | 33271 | 1 | — | 0480-tools-1.js |
| prPoly | 33274 | 9 | — | 0480-tools-1.js |
| prMake | 33284 | 75 | — | 0480-tools-1.js |
| prSteps | 33360 | 1 | — | 0480-tools-1.js |
| prAsk | 33361 | 6 | — | 0480-tools-1.js |
| prAnswer | 33368 | 8 | — | 0480-tools-1.js |
| prParts | 33377 | 7 | — | 0480-tools-1.js |
| prJudge | 33385 | 23 | — | 0480-tools-1.js |
| prHint | 33409 | 11 | — | 0480-tools-1.js |
| prRedo | 33420 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33421 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33422 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33426 | 2 | — | 0480-tools-1.js |
| prIsIT | 33428 | 1 | — | 0480-tools-1.js |
| prSub | 33429 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33430 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33431 | 76 | — | 0480-tools-1.js |
| prAskIT | 33507 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33533 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33545 | 18 | — | 0480-tools-1.js |
| prHintIT | 33564 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33592 | 32 | — | 0480-tools-1.js |
| itGoName | 33740 | 6 | — | 0490-tools-2.js |
| itGo | 33746 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33751 | 23 | — | 0490-tools-2.js |
| openITIndex | 33774 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33788 | 13 | — | 0490-tools-2.js |
| prPrint | 33801 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33811 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33921 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34005 | 1 | — | 0490-tools-2.js |
| cardOf | 34014 | 1 | — | 0490-tools-2.js |
| levelName | 34015 | 1 | — | 0490-tools-2.js |
| openLearn | 34016 | 30 | — | 0490-tools-2.js |
| cardGraph | 34047 | 37 | — | 0490-tools-2.js |
| cardExample | 34088 | 18 | — | 0490-tools-2.js |
| cardSection | 34106 | 1 | — | 0490-tools-2.js |
| symLearned | 34123 | 1 | — | 0490-tools-2.js |
| symDictInto | 34124 | 26 | — | 0490-tools-2.js |
| symExample | 34154 | 7 | — | 0490-tools-2.js |
| symSlider | 34162 | 28 | — | 0490-tools-2.js |
| openSymCard | 34191 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34218 | 33 | — | 0490-tools-2.js |
| openCard | 34252 | 34 | — | 0490-tools-2.js |
| autoArgs | 34287 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34297 | 27 | — | 0490-tools-2.js |
| keyWhere | 34328 | 8 | — | 0490-tools-2.js |
| howShown | 34336 | 1 | — | 0490-tools-2.js |
| howGo | 34337 | 1 | — | 0490-tools-2.js |
| howRow | 34338 | 9 | — | 0490-tools-2.js |
| cardForLine | 34348 | 24 | — | 0490-tools-2.js |
| cardKeys | 34373 | 1 | — | 0490-tools-2.js |
| cardHow | 34378 | 7 | — | 0490-tools-2.js |
| lsE | 34386 | 1 | — | 0490-tools-2.js |
| lsS | 34387 | 1 | — | 0490-tools-2.js |
| ownText | 34389 | 1 | — | 0490-tools-2.js |
| lessonFill | 34400 | 10 | — | 0490-tools-2.js |
| prHow | 34412 | 1 | — | 0490-tools-2.js |
| unitSheet | 34415 | 10 | — | 0490-tools-2.js |
| newestLine | 34428 | 1 | — | 0490-tools-2.js |
| openToolId | 34429 | 1 | — | 0490-tools-2.js |
| open3dTry | 34430 | 7 | — | 0490-tools-2.js |
| needLine | 34437 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34438 | 36 | — | 0490-tools-2.js |
| openAppCard | 34474 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34493 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34498 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34506 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34518 | 8 | — | 0500-lists.js |
| openLists | 34526 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34536 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34603 | 2 | — | 0510-result-actions.js |
| copyActs | 34605 | 1 | — | 0510-result-actions.js |
| valueSheet | 34606 | 6 | — | 0510-result-actions.js |
| resultSheet | 34620 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34633 | 7 | — | 0510-result-actions.js |
| keepResult | 34647 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34821 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35029 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35069 | 1 | — | 0520-settings.js |
| updateChips | 35070 | 14 | — | 0520-settings.js |
| fitBar | 35092 | 6 | — | 0520-settings.js |
| fitEntry | 35112 | 15 | — | 0520-settings.js |
| fieldInSight | 35128 | 6 | — | 0520-settings.js |
| newScreen | 35138 | 5 | — | 0520-settings.js |
| setPrecisionNow | 35148 | 10 | — | 0520-settings.js |
| precisionOther | 35159 | 6 | — | 0520-settings.js |
| precisionSheet | 35165 | 8 | — | 0520-settings.js |
| cycle | 35173 | 7 | — | 0520-settings.js |
| quickNow | 35187 | 1 | — | 0520-settings.js |
| quickSheet | 35188 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35210 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35232 | 5 | — | 0530-about.js |
| shareApp | 35238 | 6 | — | 0530-about.js |
| sendFeedback | 35246 | 9 | — | 0530-about.js |
| openAbout | 35255 | 51 | — | 0530-about.js |
| loadLicenses | 35307 | 10 | — | 0530-about.js |
| openLicenses | 35317 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35347 | 1 | — | 0540-pro.js |
| proPrompt | 35353 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35390 | 5 | — | 0540-pro.js |
| openTerms | 35398 | 1 | — | 0540-pro.js |
| cautionLine | 35404 | 4 | — | 0540-pro.js |
| joinSentences | 35409 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35414 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35426 | 1 | — | 0540-pro.js |
| PRO_LINE | 35428 | 24 | — | 0540-pro.js |
| PRO_INFO | 35453 | 32 | — | 0540-pro.js |
| proFeatures | 35489 | 7 | — | 0540-pro.js |
| proIco | 35519 | 6 | — | 0540-pro.js |
| freeFeatures | 35526 | 6 | — | 0540-pro.js |
| openPro | 35532 | 7 | — | 0540-pro.js |
| proStrip | 35543 | 18 | — | 0540-pro.js |
| fillPro | 35561 | 78 | — | 0540-pro.js |
| buyPro | 35639 | 4 | — | 0540-pro.js |
| restorePro | 35643 | 5 | — | 0540-pro.js |
| proChanged | 35649 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35665 | 30 | — | 0550-export.js |
| plainNumber | 35700 | 4 | — | 0550-export.js |
| clearHistImport | 35712 | 4 | histImport | 0550-export.js |
| importHistory | 35716 | 6 | histImport | 0550-export.js |
| csvContext | 35737 | 6 | — | 0550-export.js |
| readContext | 35743 | 13 | — | 0550-export.js |
| mapSnapshot | 35756 | 1 | — | 0550-export.js |
| fitFormOk | 35761 | 1 | — | 0550-export.js |
| histArith | 35762 | 1 | — | 0550-export.js |
| histValueOk | 35763 | 1 | — | 0550-export.js |
| saysExact | 35766 | 1 | — | 0550-export.js |
| keptValueOk | 35767 | 1 | — | 0550-export.js |
| histDec | 35775 | 1 | — | 0550-export.js |
| histKindCell | 35783 | 1 | — | 0550-export.js |
| histValueCell | 35791 | 1 | — | 0550-export.js |
| histSolFits | 35794 | 9 | — | 0550-export.js |
| histValueFits | 35806 | 21 | — | 0550-export.js |
| histToolFromFile | 35831 | 15 | — | 0550-export.js |
| exprForm | 35850 | 1 | — | 0550-export.js |
| histKeyExpr | 35851 | 1 | — | 0550-export.js |
| histFromComma | 35853 | 7 | — | 0550-export.js |
| histFromFile | 35864 | 6 | — | 0550-export.js |
| histExprFromFile | 35873 | 4 | — | 0550-export.js |
| histMinute | 35879 | 1 | — | 0550-export.js |
| histFileSame | 35892 | 23 | — | 0550-export.js |
| histAnswerKey | 35918 | 6 | — | 0550-export.js |
| histSameLine | 35927 | 2 | — | 0550-export.js |
| renumberRead | 35933 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35948 | 6 | — | 0550-export.js |
| parseHistoryFile | 35955 | 94 | — | 0550-export.js |
| histCsvKey | 36074 | 1 | — | 0550-export.js |
| readHistoryFile | 36083 | 85 | histPinned | 0550-export.js |
| historyFileText | 36172 | 1 | — | 0550-export.js |
| exportHistory | 36175 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36206 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36211 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36219 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36229 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36235 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36244 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36262 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36292 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36315 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36322 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36357 | 7 | — | 0570-back-pause.js |
| resetKeys | 36368 | 5 | — | 0570-back-pause.js |
| resetSheet | 36373 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36398 | 12 | — | 0570-back-pause.js |
| undoReady | 36412 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36416 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36418 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36421 | 7 | — | 0570-back-pause.js |
| resetAll | 36428 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36458 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36467 | 23 | — | 0570-back-pause.js |
| defsOf | 36490 | 1 | — | 0570-back-pause.js |
| namesGone | 36492 | 10 | — | 0570-back-pause.js |
| putBackLater | 36505 | 7 | — | 0570-back-pause.js |
| lostSheet | 36514 | 10 | — | 0570-back-pause.js |
| resetUndo | 36524 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36585 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36594 | 4 | — | 0570-back-pause.js |
| plainObj | 36598 | 1 | — | 0570-back-pause.js |
| keptInner | 36600 | 1 | — | 0570-back-pause.js |
| nameOk | 36602 | 1 | — | 0570-back-pause.js |
| textOk | 36603 | 1 | — | 0570-back-pause.js |
| defVarOk | 36604 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36605 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36608 | 2 | — | 0570-back-pause.js |
| backupValue | 36611 | 57 | — | 0570-back-pause.js |
| backupCheck | 36671 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36720 | 4 | — | 0570-back-pause.js |
| utf8Size | 36745 | 10 | — | 0570-back-pause.js |
| megabytes | 36755 | 1 | — | 0570-back-pause.js |
| groupedInt | 36756 | 1 | — | 0570-back-pause.js |
| backupOver | 36758 | 35 | — | 0570-back-pause.js |
| backupData | 36794 | 24 | — | 0570-back-pause.js |
| backupExport | 36818 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36855 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36869 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36887 | 13 | — | 0570-back-pause.js |
| backupArrived | 36901 | 7 | — | 0570-back-pause.js |
| backupSheet | 36909 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36939 | 1 | — | 0570-back-pause.js |
| defineEach | 36941 | 13 | — | 0570-back-pause.js |
| backupApply | 36954 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37005 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37006 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37039 | 3 | — | 0580-boot.js |
| activeSkin | 37042 | 1 | — | 0580-boot.js |
| skinFace | 37044 | 6 | — | 0580-boot.js |
| openSettingAt | 37051 | 8 | — | 0580-boot.js |
| openThemes | 37060 | 5 | — | 0580-boot.js |
| closeSkinTip | 37070 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37071 | 21 | skinTip | 0580-boot.js |
| tellBars | 37095 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37105 | 7 | — | 0580-boot.js |
| addKeyHint | 37113 | 4 | — | 0580-boot.js |
| syncKeyHints | 37117 | 6 | — | 0580-boot.js |
| fitKeyHints | 37125 | 13 | — | 0580-boot.js |
| applyTheme | 37139 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37170 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37194 | 20 | — | 0580-boot.js |
| chooseLanguage | 37217 | 5 | — | 0580-boot.js |
| langAutoLabel | 37223 | 5 | — | 0580-boot.js |
| langAutoNote | 37228 | 1 | — | 0580-boot.js |
| setLanguage | 37229 | 25 | — | 0580-boot.js |
| boot | 37278 | 29 | — | 0580-boot.js |
| startupMark | 37312 | 8 | — | 0580-boot.js |
| startEngine | 37320 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
