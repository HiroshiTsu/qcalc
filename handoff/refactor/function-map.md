# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,410、ページの関数の一番上の関数 1,672、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23382 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31311 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30342 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24774 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5360 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23126 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26212 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32067 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28210 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13922 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34875 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16849 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25426 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22211 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9229 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33119 | 187 | tools | 0480-tools-1.js |
| build3d | 19520 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21204 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20289 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17072 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22003 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11626 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29942 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26565 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32868 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16592 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17635 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4833 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16344 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14624 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11794 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28444 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10968 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26737 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8346 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26865 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30215 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12745 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37038 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5324 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5324 | 3 | 2 | commit, commitWork |
| skinTip | 37103 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5324 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12179 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12745 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35742 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3490 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 27648 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35255 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3490 | 2 | 1 | exprChanged |
| busyTimer | 5324 | 2 | 1 | commitWork |
| flashTimer | 5647 | 2 | 1 | flashRecorded |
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
| ansAgain | 1723 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1746 | 6 | — | 0070-history.js |
| ansNowAt | 1753 | 6 | — | 0070-history.js |
| toAsk | 1774 | 1 | — | 0070-history.js |
| askUses | 1775 | 16 | — | 0070-history.js |
| saveHistoryNow | 1792 | 1 | — | 0070-history.js |
| trimHistory | 1795 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1854 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1860 | 1 | — | 0080-elements-1.js |
| histUser | 1861 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1862 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1888 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1903 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1914 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1936 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1942 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1961 | 1 | — | 0080-elements-1.js |
| pinchApply | 1964 | 9 | — | 0080-elements-1.js |
| freezeLong | 1977 | 9 | — | 0080-elements-1.js |
| thawLong | 1986 | 1 | — | 0080-elements-1.js |
| bindPinch | 1987 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2097 | 1 | — | 0080-elements-1.js |
| makeKey | 2136 | 45 | — | 0080-elements-1.js |
| bindPress | 2184 | 25 | — | 0080-elements-1.js |
| openVarPop | 2212 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2224 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2230 | 1 | — | 0080-elements-1.js |
| symPage | 2234 | 23 | — | 0080-elements-1.js |
| symFields | 2258 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2275 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2321 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2344 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2345 | 12 | — | 0080-elements-1.js |
| foldKeys | 2364 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2380 | 35 | — | 0080-elements-1.js |
| setPage | 2415 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2428 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2441 | 9 | — | 0080-elements-1.js |
| progOn | 2461 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2462 | 4 | — | 0080-elements-1.js |
| progType | 2467 | 7 | — | 0080-elements-1.js |
| progInt | 2475 | 5 | — | 0080-elements-1.js |
| progParts | 2480 | 11 | — | 0080-elements-1.js |
| progBand | 2492 | 10 | progEl | 0080-elements-1.js |
| progSave | 2502 | 1 | — | 0080-elements-1.js |
| rpnClean | 2518 | 10 | — | 0080-elements-1.js |
| rpnItem | 2529 | 8 | — | 0080-elements-1.js |
| rpnLine | 2538 | 1 | — | 0080-elements-1.js |
| rpnFill | 2540 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2547 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2554 | 1 | — | 0080-elements-1.js |
| rpnSave | 2556 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2557 | 1 | — | 0080-elements-1.js |
| rpnKey | 2561 | 7 | — | 0080-elements-1.js |
| rpnArg | 2571 | 14 | — | 0080-elements-1.js |
| rpnWork | 2588 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2598 | 1 | — | 0080-elements-1.js |
| rpnTake | 2599 | 15 | — | 0080-elements-1.js |
| rpnOp | 2614 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2639 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2650 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2661 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2667 | 7 | — | 0080-elements-1.js |
| rpnShown | 2678 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2691 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2720 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2723 | 6 | — | 0080-elements-1.js |
| progRefresh | 2730 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2735 | 37 | — | 0080-elements-1.js |
| offerUndo | 2781 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2786 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2804 | 8 | — | 0080-elements-1.js |
| nfOpts | 2816 | 1 | — | 0080-elements-1.js |
| tgt | 2820 | 1 | — | 0080-elements-1.js |
| boxed | 2820 | 1 | — | 0080-elements-1.js |
| targetChanged | 2821 | 1 | — | 0080-elements-1.js |
| boxSelected | 2823 | 1 | — | 0080-elements-1.js |
| insert | 2824 | 32 | — | 0080-elements-1.js |
| naturalKey | 2861 | 17 | — | 0080-elements-1.js |
| naturalMove | 2880 | 11 | — | 0080-elements-1.js |
| mlOn | 2899 | 1 | — | 0080-elements-1.js |
| mlSetup | 2910 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2941 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2943 | 1 | — | 0080-elements-1.js |
| mlFromField | 2947 | 22 | — | 0080-elements-1.js |
| mlPlain | 2969 | 5 | — | 0080-elements-1.js |
| mlChanged | 2976 | 11 | — | 0080-elements-1.js |
| mlText | 2987 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2988 | 2 | — | 0080-elements-1.js |
| mlWords | 2991 | 5 | — | 0080-elements-1.js |
| mlInsert | 2997 | 10 | — | 0080-elements-1.js |
| mlAction | 3008 | 8 | — | 0080-elements-1.js |
| action | 3016 | 92 | — | 0080-elements-1.js |
| toggleKeyboard | 3109 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3228 | 14 | — | 0080-elements-1.js |
| autosize | 3242 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3264 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3271 | 15 | — | 0080-elements-1.js |
| revealX | 3286 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3309 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3351 | 1 | — | 0086-key-modes.js |
| kmParen | 3353 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3359 | 5 | — | 0086-key-modes.js |
| kmBuild | 3364 | 12 | — | 0086-key-modes.js |
| kmTitle | 3376 | 1 | — | 0086-key-modes.js |
| kmChoose | 3377 | 5 | — | 0086-key-modes.js |
| kmSet | 3382 | 4 | — | 0086-key-modes.js |
| kmSync | 3387 | 22 | — | 0086-key-modes.js |
| kmLeave | 3410 | 1 | — | 0086-key-modes.js |
| focusExpr | 3411 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3424 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3443 | 9 | — | 0090-elements-2.js |
| givenExpr | 3459 | 21 | — | 0090-elements-2.js |
| normalizeField | 3480 | 7 | — | 0090-elements-2.js |
| noteField | 3497 | 9 | — | 0090-elements-2.js |
| stepField | 3506 | 13 | — | 0090-elements-2.js |
| syncTyping | 3521 | 1 | — | 0090-elements-2.js |
| exprChanged | 3522 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3543 | 1 | — | 0090-elements-2.js |
| asRead | 3544 | 1 | — | 0090-elements-2.js |
| treeProblem | 3546 | 17 | — | 0090-elements-2.js |
| isOpen | 3564 | 1 | — | 0090-elements-2.js |
| updateMathView | 3568 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3598 | 9 | — | 0090-elements-2.js |
| mathMarks | 3610 | 9 | — | 0090-elements-2.js |
| naturalSource | 3623 | 8 | — | 0090-elements-2.js |
| revealAt | 3631 | 10 | — | 0090-elements-2.js |
| revealIn | 3642 | 5 | — | 0090-elements-2.js |
| inputNotes | 3679 | 75 | — | 0090-elements-2.js |
| withNotes | 3756 | 10 | — | 0090-elements-2.js |
| previewFor | 3768 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3793 | 9 | — | 0090-elements-2.js |
| previewRefs | 3805 | 9 | — | 0090-elements-2.js |
| runPreview | 3814 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3851 | 16 | — | 0090-elements-2.js |
| resultOf | 3869 | 1 | — | 0090-elements-2.js |
| shownText | 3870 | 6 | — | 0090-elements-2.js |
| displayResult | 3876 | 6 | — | 0090-elements-2.js |
| copyResultText | 3884 | 5 | — | 0090-elements-2.js |
| latexOf | 3892 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3926 | 20 | — | 0090-elements-2.js |
| ungroupText | 3948 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3954 | 4 | — | 0090-elements-2.js |
| resultText | 3958 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3969 | 40 | — | 0090-elements-2.js |
| supText | 4022 | 1 | — | 0090-elements-2.js |
| topApprox | 4024 | 13 | — | 0090-elements-2.js |
| resultLines | 4038 | 7 | — | 0090-elements-2.js |
| hasUnits | 4046 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4052 | 7 | — | 0090-elements-2.js |
| numberNodes | 4062 | 41 | — | 0090-elements-2.js |
| plainInto | 4104 | 14 | — | 0090-elements-2.js |
| groupText | 4124 | 14 | — | 0090-elements-2.js |
| mathWords | 4142 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4206 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4237 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4274 | 7 | — | 0090-elements-2.js |
| showResult | 4281 | 20 | — | 0090-elements-2.js |
| showReply | 4301 | 1 | — | 0090-elements-2.js |
| fitLines | 4304 | 33 | — | 0090-elements-2.js |
| isMathWord | 4340 | 1 | — | 0090-elements-2.js |
| mathResult | 4343 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4554 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4555 | 6 | — | 0090-elements-2.js |
| kindText | 4593 | 7 | — | 0090-elements-2.js |
| localMessage | 4602 | 15 | — | 0090-elements-2.js |
| sayable | 4625 | 1 | — | 0090-elements-2.js |
| POLE | 4626 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4627 | 1 | — | 0090-elements-2.js |
| typedCall | 4629 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4633 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4644 | 1 | — | 0100-giac-1.js |
| casKind | 4648 | 4 | — | 0100-giac-1.js |
| lateReply | 4652 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4654 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4665 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4666 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4676 | 7 | — | 0100-giac-1.js |
| casHint | 4684 | 13 | — | 0100-giac-1.js |
| casLoad | 4700 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4704 | 9 | — | 0100-giac-1.js |
| casFailText | 4715 | 1 | — | 0100-giac-1.js |
| casPlain | 4722 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4723 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4728 | 6 | — | 0100-giac-1.js |
| casChecks | 4737 | 1 | — | 0100-giac-1.js |
| casSame | 4738 | 1 | — | 0100-giac-1.js |
| casClose | 4738 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4739 | 1 | — | 0100-giac-1.js |
| casCheck | 4739 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4746 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4776 | 21 | — | 0100-giac-1.js |
| casAngled | 4802 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4808 | 12 | — | 0100-giac-1.js |
| casSigned | 4823 | 9 | — | 0100-giac-1.js |
| casTry | 4833 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4979 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5002 | 64 | — | 0100-giac-1.js |
| whyNone | 5067 | 6 | — | 0100-giac-1.js |
| topArgs | 5074 | 10 | — | 0100-giac-1.js |
| orderNote | 5086 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5089 | 1 | — | 0100-giac-1.js |
| engineForm | 5090 | 1 | — | 0100-giac-1.js |
| exactAgain | 5101 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5112 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5150 | 15 | — | 0100-giac-1.js |
| quantityName | 5165 | 1 | — | 0100-giac-1.js |
| dimText | 5167 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5179 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5184 | 25 | — | 0100-giac-1.js |
| showPreview | 5217 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5229 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5230 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5231 | 36 | — | 0100-giac-1.js |
| inchHint | 5270 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5281 | 1 | — | 0100-giac-1.js |
| symbolNote | 5284 | 21 | — | 0100-giac-1.js |
| inchNote | 5305 | 11 | — | 0100-giac-1.js |
| cutMessage | 5317 | 6 | — | 0100-giac-1.js |
| commit | 5341 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5357 | 3 | — | 0100-giac-1.js |
| commitWork | 5360 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5641 | 1 | — | 0100-giac-1.js |
| keptStale | 5642 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5644 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5648 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5657 | 12 | — | 0100-giac-1.js |
| keepLine | 5669 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5710 | 20 | — | 0100-giac-1.js |
| releaseKept | 5732 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5764 | 1 | — | 0100-giac-1.js |
| keptCut | 5771 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5822 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5847 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 5875 | 16 | — | 0100-giac-1.js |
| definitionMade | 5891 | 25 | — | 0100-giac-1.js |
| setInput | 5916 | 12 | — | 0100-giac-1.js |
| hasAns | 5934 | 1 | — | 0110-giac-2.js |
| ansResolved | 5935 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5956 | 7 | — | 0110-giac-2.js |
| announce | 5988 | 7 | — | 0110-giac-2.js |
| formBoxes | 6021 | 1 | — | 0110-giac-2.js |
| cfRow | 6023 | 1 | — | 0110-giac-2.js |
| cfCol | 6024 | 1 | — | 0110-giac-2.js |
| cfOp | 6025 | 1 | — | 0110-giac-2.js |
| cfBig | 6026 | 1 | — | 0110-giac-2.js |
| cfT | 6027 | 1 | — | 0110-giac-2.js |
| cfLbl | 6028 | 1 | — | 0110-giac-2.js |
| textWidth | 6128 | 1 | — | 0110-giac-2.js |
| cfTeX | 6130 | 1 | — | 0110-giac-2.js |
| renderTeX | 6131 | 4 | — | 0110-giac-2.js |
| scanBox | 6139 | 11 | — | 0110-giac-2.js |
| boxText | 6151 | 5 | — | 0110-giac-2.js |
| asUnknown | 6159 | 5 | — | 0110-giac-2.js |
| formUnknown | 6167 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6169 | 9 | — | 0110-giac-2.js |
| formVar | 6179 | 5 | — | 0110-giac-2.js |
| formValue | 6184 | 10 | — | 0110-giac-2.js |
| eqNames | 6195 | 4 | — | 0110-giac-2.js |
| countEq | 6199 | 1 | — | 0110-giac-2.js |
| formProblems | 6201 | 36 | — | 0110-giac-2.js |
| formMissing | 6238 | 9 | — | 0110-giac-2.js |
| openForm | 6248 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6371 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6433 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6457 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6507 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6511 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6546 | 7 | — | 0110-giac-2.js |
| showCellPos | 6553 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6558 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6587 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6597 | 1 | — | 0110-giac-2.js |
| buildEquations | 6598 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6632 | 2 | — | 0110-giac-2.js |
| removeEquation | 6634 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6645 | 6 | — | 0110-giac-2.js |
| eqSide | 6652 | 5 | — | 0110-giac-2.js |
| solveExpr | 6657 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6671 | 4 | — | 0110-giac-2.js |
| closeForm | 6675 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6687 | 4 | — | 0110-giac-2.js |
| focusBox | 6694 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6703 | 11 | — | 0110-giac-2.js |
| formEnter | 6717 | 17 | — | 0110-giac-2.js |
| formChanged | 6734 | 68 | — | 0110-giac-2.js |
| revealResult | 6806 | 14 | — | 0110-giac-2.js |
| formInsert | 6821 | 17 | — | 0110-giac-2.js |
| formCalculate | 6838 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6871 | 8 | — | 0110-giac-2.js |
| formRestore | 6879 | 8 | — | 0110-giac-2.js |
| formRemember | 6888 | 19 | — | 0110-giac-2.js |
| keepDraft | 6910 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6915 | 5 | — | 0110-giac-2.js |
| formStep | 6921 | 14 | — | 0110-giac-2.js |
| formClear | 6935 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6946 | 23 | — | 0110-giac-2.js |
| matrixCells | 6970 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6980 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6993 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7010 | 11 | — | 0110-giac-2.js |
| pasteValue | 7023 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7031 | 10 | — | 0110-giac-2.js |
| pastedValues | 7042 | 12 | — | 0110-giac-2.js |
| pasteText | 7056 | 6 | — | 0110-giac-2.js |
| clipApi | 7065 | 1 | — | 0110-giac-2.js |
| clipShow | 7068 | 4 | — | 0110-giac-2.js |
| clipLook | 7072 | 8 | — | 0110-giac-2.js |
| clipPaste | 7080 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7093 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7160 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7169 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7198 | 27 | — | 0110-giac-2.js |
| parseBlock | 7225 | 17 | — | 0110-giac-2.js |
| formPaste | 7242 | 42 | — | 0110-giac-2.js |
| splitTop | 7286 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7297 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7340 | 9 | — | 0110-giac-2.js |
| hasX | 7355 | 1 | — | 0110-giac-2.js |
| r6 | 7356 | 1 | — | 0110-giac-2.js |
| eqVars | 7357 | 4 | — | 0110-giac-2.js |
| formGraphable | 7361 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7381 | 12 | — | 0110-giac-2.js |
| around | 7393 | 1 | — | 0110-giac-2.js |
| pairText | 7394 | 1 | — | 0110-giac-2.js |
| formGraph | 7395 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7479 | 11 | — | 0120-giac-3.js |
| plotSystem | 7491 | 15 | — | 0120-giac-3.js |
| matrixRows | 7517 | 15 | — | 0120-giac-3.js |
| graphRoute | 7532 | 39 | — | 0120-giac-3.js |
| graphOf | 7571 | 23 | — | 0120-giac-3.js |
| graphLabel | 7595 | 2 | — | 0120-giac-3.js |
| plottable | 7602 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7611 | 1 | — | 0120-giac-3.js |
| beforeClose | 7613 | 4 | — | 0120-giac-3.js |
| selectBox | 7619 | 17 | — | 0120-giac-3.js |
| firstPart | 7638 | 1 | — | 0120-giac-3.js |
| referenceParts | 7652 | 1 | — | 0120-giac-3.js |
| referenceText | 7653 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7654 | 1 | — | 0120-giac-3.js |
| lineRefs | 7656 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7657 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7684 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7705 | 22 | — | 0120-giac-3.js |
| putAns | 7731 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7742 | 1 | — | 0120-giac-3.js |
| isOwnName | 7753 | 1 | — | 0120-giac-3.js |
| ansApart | 7754 | 1 | — | 0120-giac-3.js |
| ansFixed | 7755 | 12 | — | 0120-giac-3.js |
| ansNot | 7767 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7781 | 1 | — | 0120-giac-3.js |
| hasConstant | 7814 | 4 | — | 0120-giac-3.js |
| rowValue | 7819 | 9 | — | 0120-giac-3.js |
| insertText | 7831 | 1 | — | 0120-giac-3.js |
| wrapValue | 7832 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7835 | 7 | — | 0120-giac-3.js |
| roundHowText | 7843 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7849 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7855 | 1 | — | 0120-giac-3.js |
| sureZeros | 7860 | 5 | — | 0120-giac-3.js |
| farFrom | 7866 | 8 | — | 0120-giac-3.js |
| halfUlp | 7875 | 1 | — | 0120-giac-3.js |
| keptValue | 7883 | 9 | — | 0120-giac-3.js |
| applyUnc | 7894 | 1 | — | 0120-giac-3.js |
| settlePM | 7899 | 1 | — | 0120-giac-3.js |
| settleUnc | 7904 | 23 | — | 0120-giac-3.js |
| pmRight | 7944 | 1 | — | 0120-giac-3.js |
| lossKind | 7945 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7960 | 1 | — | 0120-giac-3.js |
| lossFound | 7964 | 18 | — | 0120-giac-3.js |
| settleLoss | 7984 | 35 | — | 0120-giac-3.js |
| lossPreview | 8021 | 6 | — | 0120-giac-3.js |
| decParts | 8029 | 1 | — | 0120-giac-3.js |
| sigDigits | 8031 | 1 | — | 0120-giac-3.js |
| roundSig | 8033 | 1 | — | 0120-giac-3.js |
| decAgree | 8035 | 1 | — | 0120-giac-3.js |
| curPrecision | 8037 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8041 | 1 | — | 0120-giac-3.js |
| ansBack | 8057 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8075 | 1 | — | 0120-giac-3.js |
| bigGet | 8081 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8084 | 1 | — | 0120-giac-3.js |
| bigTried | 8085 | 1 | — | 0120-giac-3.js |
| hpGet | 8086 | 1 | — | 0120-giac-3.js |
| selUnc | 8090 | 5 | — | 0120-giac-3.js |
| lineUsable | 8096 | 1 | — | 0120-giac-3.js |
| refApprox | 8098 | 7 | — | 0120-giac-3.js |
| refineRefs | 8109 | 36 | — | 0120-giac-3.js |
| askExact | 8151 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8159 | 10 | — | 0120-giac-3.js |
| knowSure | 8171 | 26 | — | 0120-giac-3.js |
| sureRefs | 8198 | 6 | — | 0120-giac-3.js |
| lineAgain | 8209 | 1 | — | 0120-giac-3.js |
| ungrouped | 8210 | 1 | — | 0120-giac-3.js |
| bigExact | 8211 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8252 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8264 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8270 | 4 | — | 0120-giac-3.js |
| insertResult | 8275 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8313 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8322 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8324 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8330 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8331 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8339 | 1 | — | 0120-giac-3.js |
| renderHistory | 8347 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8386 | 4 | — | 0120-giac-3.js |
| drawOlder | 8390 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8405 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8409 | 12 | — | 0120-giac-3.js |
| historyItem | 8422 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8485 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8511 | 16 | — | 0120-giac-3.js |
| oneItems | 8534 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8535 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8536 | 11 | — | 0120-giac-3.js |
| oneLines | 8547 | 14 | — | 0120-giac-3.js |
| edgeFade | 8563 | 6 | — | 0120-giac-3.js |
| fadeSel | 8573 | 1 | — | 0120-giac-3.js |
| fadesIn | 8574 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8587 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8599 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8630 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8682 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8683 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8691 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8726 | 1 | — | 0120-giac-3.js |
| historyMenu | 8727 | 93 | — | 0120-giac-3.js |
| functionOfX | 8823 | 8 | — | 0120-giac-3.js |
| outerParens | 8832 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8851 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8910 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8920 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8930 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8943 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8947 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8959 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8961 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8974 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8977 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8997 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9003 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9004 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9011 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9041 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9042 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9046 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9064 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9182 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9229 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9420 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9482 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9517 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9538 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10652 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10666 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10669 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10675 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10676 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10693 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10697 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10698 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10710 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10720 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10782 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10822 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10952 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10994 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11001 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11002 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11014 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11015 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11016 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11017 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11023 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11049 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11060 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11074 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11140 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11182 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11191 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11200 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11209 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11219 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11233 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11249 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11254 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11266 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11267 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11269 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11272 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11278 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11291 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11292 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11294 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11301 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11319 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11330 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11335 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11349 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11365 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11372 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11380 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11381 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11430 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11432 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11476 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11494 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11502 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11523 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11524 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11537 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11553 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11587 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11601 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11608 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11609 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11621 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11626 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11786 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11796 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11814 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11823 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11844 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11850 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11871 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11877 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11887 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11902 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11934 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11939 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11978 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12008 | 4 | — | 0150-a-line-of-the.js |
| layers | 12012 | 17 | — | 0150-a-line-of-the.js |
| panel | 12031 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12076 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12151 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12159 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12180 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12185 | 14 | — | 0160-examples.js |
| runStarter | 12199 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12209 | 1 | — | 0160-examples.js |
| useExample | 12351 | 5 | — | 0160-examples.js |
| openExamples | 12356 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12390 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12430 | 7 | — | 0170-catalogs.js |
| catName | 12474 | 1 | — | 0170-catalogs.js |
| openCatalog | 12593 | 73 | — | 0170-catalogs.js |
| localName | 12671 | 6 | — | 0170-catalogs.js |
| catalogRow | 12677 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12718 | 11 | — | 0170-catalogs.js |
| useItem | 12729 | 5 | — | 0170-catalogs.js |
| unitText | 12771 | 5 | — | 0170-catalogs.js |
| loadSugData | 12776 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12783 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12811 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12827 | 15 | — | 0170-catalogs.js |
| unitsIn | 12844 | 14 | — | 0170-catalogs.js |
| unitNote | 12858 | 1 | — | 0170-catalogs.js |
| conversionChips | 12893 | 13 | — | 0170-catalogs.js |
| nameChips | 12908 | 40 | — | 0170-catalogs.js |
| unitCategory | 12949 | 4 | — | 0170-catalogs.js |
| showSuggest | 12953 | 11 | — | 0170-catalogs.js |
| applySuggest | 12965 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12986 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13028 | 62 | — | 0170-catalogs.js |
| argContext | 13096 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13114 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13151 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13179 | 1 | — | 0180-plot.js |
| topParts | 13181 | 12 | — | 0180-plot.js |
| topEquals | 13194 | 9 | — | 0180-plot.js |
| polarText | 13204 | 1 | — | 0180-plot.js |
| lineItems | 13206 | 28 | — | 0180-plot.js |
| equal2dKey | 13238 | 1 | — | 0180-plot.js |
| equal2dFor | 13239 | 9 | — | 0180-plot.js |
| plotItems | 13248 | 7 | — | 0180-plot.js |
| itemDefines | 13258 | 1 | — | 0180-plot.js |
| boxKind | 13273 | 1 | — | 0180-plot.js |
| tRange | 13275 | 1 | — | 0180-plot.js |
| sampleCurve | 13277 | 27 | — | 0180-plot.js |
| marchCells | 13306 | 48 | — | 0180-plot.js |
| gridAxis | 13354 | 1 | — | 0180-plot.js |
| computeImplicit | 13356 | 50 | — | 0180-plot.js |
| implicitWindow | 13407 | 8 | — | 0180-plot.js |
| shownExpr | 13418 | 1 | — | 0180-plot.js |
| setItems | 13419 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13459 | 1 | — | 0190-sliders.js |
| sliderLetters | 13461 | 10 | — | 0190-sliders.js |
| withSliders | 13472 | 4 | — | 0190-sliders.js |
| sliderOf | 13479 | 9 | — | 0190-sliders.js |
| sliderSet | 13488 | 5 | — | 0190-sliders.js |
| sliderValues | 13493 | 5 | — | 0190-sliders.js |
| sliderShown | 13498 | 1 | — | 0190-sliders.js |
| sliderBox | 13501 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13629 | 22 | — | 0190-sliders.js |
| sliderGif | 13653 | 39 | — | 0190-sliders.js |
| frameWithBand | 13693 | 12 | — | 0190-sliders.js |
| closedCurve | 13707 | 6 | — | 0190-sliders.js |
| selfCrossings | 13719 | 35 | — | 0190-sliders.js |
| crossesItself | 13754 | 38 | — | 0190-sliders.js |
| overlapShare | 13795 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13831 | 1 | — | 0190-sliders.js |
| curveValue | 13832 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13848 | 23 | — | 0190-sliders.js |
| computeCurves | 13871 | 12 | — | 0190-sliders.js |
| curvesBox | 13884 | 8 | — | 0190-sliders.js |
| drawCurves | 13892 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13912 | 10 | — | 0190-sliders.js |
| openPlot | 13922 | 211 | — | 0190-sliders.js |
| openPlotWith | 14141 | 30 | — | 0190-sliders.js |
| askEngine | 14176 | 4 | — | 0190-sliders.js |
| askNumber | 14185 | 4 | — | 0190-sliders.js |
| askText | 14191 | 1 | — | 0190-sliders.js |
| withoutC | 14195 | 8 | — | 0190-sliders.js |
| applyPending | 14204 | 45 | — | 0190-sliders.js |
| compute | 14249 | 98 | — | 0190-sliders.js |
| autoView | 14347 | 50 | — | 0190-sliders.js |
| ctlRoom | 14398 | 4 | — | 0190-sliders.js |
| withoutRoom | 14403 | 5 | — | 0190-sliders.js |
| gifRoom | 14409 | 5 | — | 0190-sliders.js |
| niceStep | 14414 | 6 | — | 0190-sliders.js |
| fmt | 14421 | 7 | — | 0190-sliders.js |
| gridValues | 14430 | 8 | — | 0190-sliders.js |
| viewOk | 14439 | 4 | — | 0190-sliders.js |
| draw | 14443 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14554 | 27 | — | 0190-sliders.js |
| shortValue | 14583 | 10 | — | 0190-sliders.js |
| zoom | 14593 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14624 | 134 | — | 0190-sliders.js |
| showPoint | 14758 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14784 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14832 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14833 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14838 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14854 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14858 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14859 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14874 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14903 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14913 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14934 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14986 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14990 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14991 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14993 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14997 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15008 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15019 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15029 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15055 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15071 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15092 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15099 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15106 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15125 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15143 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15145 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15158 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15187 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15192 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15205 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15213 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15215 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15235 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15258 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15264 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15271 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15290 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15321 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15333 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15346 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15348 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15353 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15359 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15360 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15362 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15363 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15370 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15381 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15409 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15477 | 62 | — | 0230-area.js |
| syncAreaBox | 15540 | 8 | — | 0230-area.js |
| setAreaOpen | 15550 | 11 | — | 0230-area.js |
| revToggled | 15563 | 11 | — | 0230-area.js |
| revFailed | 15582 | 6 | — | 0230-area.js |
| revLit | 15588 | 1 | — | 0230-area.js |
| revTo3d | 15589 | 25 | — | 0230-area.js |
| revHint | 15616 | 13 | — | 0230-area.js |
| revReady | 15631 | 7 | — | 0230-area.js |
| buildShapes | 15642 | 27 | — | 0230-area.js |
| buildShapes2d | 15669 | 1 | — | 0230-area.js |
| drawShape2d | 15672 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15684 | 23 | — | 0230-area.js |
| areaG | 15707 | 1 | — | 0230-area.js |
| areaTyped | 15711 | 1 | — | 0230-area.js |
| areaPairChanged | 15712 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15784 | 16 | — | 0230-area.js |
| findCrossings | 15804 | 35 | — | 0230-area.js |
| crossingsOver | 15842 | 12 | — | 0230-area.js |
| niceNumber | 15856 | 14 | — | 0230-area.js |
| short | 15870 | 1 | — | 0230-area.js |
| splitRoots | 15872 | 8 | — | 0230-area.js |
| computeArea | 15883 | 11 | — | 0230-area.js |
| areaNotDrawn | 15895 | 10 | — | 0230-area.js |
| areaKey | 15906 | 4 | — | 0230-area.js |
| showAreaMode | 15910 | 7 | — | 0230-area.js |
| setAreaMode | 15917 | 11 | — | 0230-area.js |
| revealArea | 15929 | 9 | — | 0230-area.js |
| computeAreaOnly | 15939 | 75 | — | 0230-area.js |
| seriesY | 16016 | 11 | — | 0230-area.js |
| drawArea | 16027 | 88 | — | 0230-area.js |
| fmtK | 16116 | 5 | — | 0230-area.js |
| revState | 16122 | 4 | — | 0230-area.js |
| revUndoable | 16126 | 12 | — | 0230-area.js |
| revRestore | 16138 | 7 | — | 0230-area.js |
| revOpen | 16146 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16165 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16166 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16168 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16173 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16185 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16188 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16203 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16237 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16244 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16252 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16273 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16283 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16287 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16342 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16344 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16482 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16509 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16592 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16738 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16770 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16783 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16799 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16800 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16802 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16814 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16827 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16834 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16838 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16849 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17055 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17072 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17237 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17255 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17258 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17282 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17302 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17309 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17334 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17347 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17413 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17526 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17561 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17574 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17604 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17626 | 1 | — | 0260-volume.js |
| shapeTo3d | 17628 | 7 | — | 0260-volume.js |
| buildVolume3d | 17635 | 143 | — | 0260-volume.js |
| volumeAuto | 17780 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17792 | 6 | — | 0260-volume.js |
| drawSphere | 17800 | 26 | — | 0260-volume.js |
| clearVolume | 17827 | 8 | — | 0260-volume.js |
| setVolumeShade | 17837 | 15 | — | 0260-volume.js |
| solidNow | 17860 | 7 | — | 0260-volume.js |
| showSolidValues | 17867 | 17 | — | 0260-volume.js |
| solidRefresh | 17885 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17890 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17897 | 30 | — | 0260-volume.js |
| volumeSetup | 17928 | 10 | — | 0260-volume.js |
| realRegion | 17948 | 10 | — | 0260-volume.js |
| findRealRegion | 17958 | 58 | — | 0260-volume.js |
| signChanges | 18017 | 9 | — | 0260-volume.js |
| polar | 18026 | 1 | — | 0260-volume.js |
| regionExpr | 18029 | 6 | — | 0260-volume.js |
| regionNumeric | 18037 | 10 | — | 0260-volume.js |
| regionDigits | 18048 | 1 | — | 0260-volume.js |
| regionExact | 18054 | 1 | — | 0260-volume.js |
| regionIntegral | 18057 | 9 | — | 0260-volume.js |
| aboutValue | 18067 | 1 | — | 0260-volume.js |
| computeVolume | 18070 | 32 | — | 0260-volume.js |
| encOffer | 18105 | 9 | — | 0260-volume.js |
| computeSurface | 18116 | 64 | — | 0260-volume.js |
| encD | 18203 | 1 | — | 0260-volume.js |
| encGrid | 18205 | 5 | — | 0260-volume.js |
| encParts | 18211 | 22 | — | 0260-volume.js |
| encEdge | 18235 | 14 | — | 0260-volume.js |
| nearSimples | 18250 | 12 | — | 0260-volume.js |
| nearSimple | 18262 | 1 | — | 0260-volume.js |
| shiftSq | 18264 | 1 | — | 0260-volume.js |
| encValues | 18266 | 1 | — | 0260-volume.js |
| encRound | 18268 | 39 | — | 0260-volume.js |
| encRect | 18309 | 33 | — | 0260-volume.js |
| encSum | 18344 | 28 | — | 0260-volume.js |
| encNumeric | 18374 | 6 | — | 0260-volume.js |
| encText | 18381 | 12 | — | 0260-volume.js |
| encExpr | 18395 | 13 | — | 0260-volume.js |
| encIntegral | 18410 | 20 | — | 0260-volume.js |
| encRegion | 18433 | 34 | — | 0260-volume.js |
| computeEnclosed | 18468 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18558 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18559 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18572 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18584 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18605 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18607 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18707 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18780 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18797 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18797 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18799 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18806 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18821 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18829 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18835 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18869 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18879 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18891 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18975 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18981 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18990 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19069 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19071 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19080 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19105 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19136 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19202 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19222 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19235 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19246 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19247 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19253 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19311 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19312 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19312 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19313 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19314 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19315 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19316 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19353 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19367 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19368 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19374 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19398 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19407 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19442 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19449 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19452 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19459 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19477 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19481 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19507 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19514 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19519 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19520 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19707 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19720 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19770 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19778 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19794 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19828 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19846 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19847 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19854 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19860 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19872 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19877 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19892 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19911 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19932 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19982 | 10 | — | 0290-3d-plot-1.js |
| labText | 19993 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19996 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19997 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20008 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20023 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20028 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20047 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20062 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20091 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20093 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20095 | 1 | — | 0290-3d-plot-1.js |
| digits | 20097 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20107 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20111 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20118 | 29 | — | 0290-3d-plot-1.js |
| digText | 20148 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20157 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20159 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20161 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20165 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20177 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20257 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20266 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20282 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20289 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20462 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20489 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20518 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20539 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20551 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20564 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20577 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20635 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20638 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20667 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20745 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20776 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20817 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20862 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20869 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20875 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20884 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20889 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20895 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20896 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20897 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20901 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20902 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20903 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20911 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20963 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20987 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21044 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21074 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21107 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21131 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21138 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21197 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21204 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21415 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21434 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21477 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21480 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21481 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21483 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21487 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21493 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21608 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21657 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21677 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21812 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21825 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21882 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22003 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22168 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22211 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22412 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22433 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22435 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22446 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22465 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22496 | 1 | — | 0310-3d-plot-3.js |
| pp | 22498 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22501 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22508 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22518 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22525 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22563 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22603 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22611 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22618 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22648 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22650 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22657 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22674 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22688 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22763 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22878 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22948 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22977 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23030 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23055 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23114 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23126 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23378 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23382 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24169 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24182 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24203 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24234 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24454 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24455 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24457 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24466 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24467 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24469 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24472 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24473 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24479 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24490 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24491 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24504 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24537 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24551 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24571 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24594 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24618 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24639 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24654 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24674 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24700 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24711 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24735 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24748 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24774 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25311 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25317 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25319 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25338 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25396 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25400 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25406 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25414 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25426 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25632 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25635 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25638 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25639 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25640 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25666 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25673 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25685 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25694 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25714 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25737 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25743 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25747 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25766 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25804 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25848 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25882 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25884 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25885 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25891 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25893 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25905 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25918 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25930 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25941 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25960 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25973 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25995 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26002 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26014 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26019 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26064 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26092 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26107 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26144 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26212 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26432 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26457 | 14 | — | 0380-user-definitions.js |
| noteNames | 26472 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26491 | 8 | — | 0380-user-definitions.js |
| noArgument | 26500 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26501 | 27 | — | 0380-user-definitions.js |
| renameDef | 26532 | 9 | — | 0380-user-definitions.js |
| defsNow | 26542 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26548 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26564 | 1 | — | 0380-user-definitions.js |
| openDefs | 26565 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26711 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26719 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26738 | 9 | — | 0390-exchange-rates.js |
| openRates | 26747 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26781 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26791 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26792 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26801 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26812 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26822 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26866 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26887 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26899 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26912 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26925 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26926 | 28 | — | 0400-history-search-selection.js |
| selKey | 26959 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26960 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26984 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27009 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27017 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27046 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27054 | 12 | — | 0400-history-search-selection.js |
| selMore | 27066 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27139 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27144 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27156 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27157 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27173 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27182 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27208 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27234 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27248 | 7 | — | 0410-memory-keys.js |
| showMemory | 27255 | 10 | — | 0410-memory-keys.js |
| memOp | 27271 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27289 | 3 | — | 0410-memory-keys.js |
| memAdd | 27294 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27363 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27377 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27382 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27399 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27409 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27415 | 5 | — | 0420-what-is-new.js |
| closeNews | 27422 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27423 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27479 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27502 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27503 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27506 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27517 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27519 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27548 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27558 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27563 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27572 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27622 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27624 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27640 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27649 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27658 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27676 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27698 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27716 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27725 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27742 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27745 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27751 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27760 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27770 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27781 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27805 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27826 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27827 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27841 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27847 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27853 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27868 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27972 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27979 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28007 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28013 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28022 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28029 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28036 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28038 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28044 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28049 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28054 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28055 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28056 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28065 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28070 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28081 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28088 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28112 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28115 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28132 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28163 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28170 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28173 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28176 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28180 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28191 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28210 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28429 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28447 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28449 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28457 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28460 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28469 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28476 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28483 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28511 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28512 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28516 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28528 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28542 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28604 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28637 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28725 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28738 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28771 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28835 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28837 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28875 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28882 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28884 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28885 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28887 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28887 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28889 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28891 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28894 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28898 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28898 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28900 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28901 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28902 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28904 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28906 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28919 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28923 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28924 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28928 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28987 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28997 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29007 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29105 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29179 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29228 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29302 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29342 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29348 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29406 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29413 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29415 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29435 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29436 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29437 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29439 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29442 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29443 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29489 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29504 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29508 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29514 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29520 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29566 | 1 | — | 0450-conversion.js |
| fuelFrom | 29567 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29570 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29589 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29591 | 5 | — | 0460-statistics-1.js |
| statNum | 29597 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29612 | 5 | — | 0460-statistics-1.js |
| statVal | 29621 | 4 | — | 0460-statistics-1.js |
| statPlain | 29633 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29644 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29656 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29668 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29681 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29688 | 4 | — | 0460-statistics-1.js |
| statMedian | 29698 | 1 | — | 0460-statistics-1.js |
| statSum | 29702 | 5 | — | 0460-statistics-1.js |
| statOne | 29708 | 17 | — | 0460-statistics-1.js |
| allSame | 29728 | 1 | — | 0460-statistics-1.js |
| statLine | 29731 | 17 | — | 0460-statistics-1.js |
| statR2 | 29750 | 10 | — | 0460-statistics-1.js |
| statModels | 29761 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29878 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29891 | 21 | — | 0460-statistics-1.js |
| slipKey | 29940 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29942 | 155 | — | 0460-statistics-1.js |
| importDecode | 30112 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30129 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30150 | 7 | — | 0460-statistics-1.js |
| importParse | 30158 | 33 | — | 0460-statistics-1.js |
| importFailText | 30191 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30202 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30217 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30292 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30316 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30322 | 2 | — | 0460-statistics-1.js |
| noteWord | 30326 | 1 | — | 0460-statistics-1.js |
| noteUses | 30328 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30342 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31016 | 9 | — | 0460-statistics-1.js |
| DISTS | 31026 | 7 | — | 0460-statistics-1.js |
| distCheck | 31035 | 7 | — | 0460-statistics-1.js |
| distPdf | 31043 | 14 | — | 0460-statistics-1.js |
| distMoments | 31078 | 7 | — | 0470-statistics-2.js |
| distRange | 31085 | 8 | — | 0470-statistics-2.js |
| distExpr | 31099 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31116 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31159 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31187 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31203 | 8 | — | 0470-statistics-2.js |
| tickNum | 31211 | 1 | — | 0470-statistics-2.js |
| binStep | 31215 | 10 | — | 0470-statistics-2.js |
| statPoly | 31226 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31247 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31249 | 1 | — | 0470-statistics-2.js |
| statsNow | 31255 | 1 | — | 0470-statistics-2.js |
| statsWith | 31262 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31274 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31297 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31311 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32053 | 5 | — | 0470-statistics-2.js |
| convertPane | 32060 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32067 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32491 | 1 | — | 0480-tools-1.js |
| toolMatches | 32492 | 6 | — | 0480-tools-1.js |
| toolTexts | 32503 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32516 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32525 | 4 | — | 0480-tools-1.js |
| toolMoment | 32534 | 1 | — | 0480-tools-1.js |
| toolCopy | 32535 | 1 | — | 0480-tools-1.js |
| toolKeep | 32536 | 1 | — | 0480-tools-1.js |
| toolMemo | 32538 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32539 | 1 | — | 0480-tools-1.js |
| itApi | 32540 | 8 | — | 0480-tools-1.js |
| loadCAD | 32549 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32555 | 4 | — | 0480-tools-1.js |
| cadApi | 32559 | 12 | — | 0480-tools-1.js |
| openCAD | 32571 | 4 | — | 0480-tools-1.js |
| pickCad | 32577 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32602 | 8 | — | 0480-tools-1.js |
| cadArrived | 32610 | 26 | — | 0480-tools-1.js |
| loadAR | 32637 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32640 | 4 | — | 0480-tools-1.js |
| arApi | 32646 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32653 | 3 | — | 0480-tools-1.js |
| loadTech | 32659 | 4 | — | 0480-tools-1.js |
| jsonOf | 32663 | 1 | — | 0480-tools-1.js |
| techApi | 32664 | 23 | — | 0480-tools-1.js |
| openTech | 32687 | 3 | — | 0480-tools-1.js |
| openToolLine | 32691 | 1 | — | 0480-tools-1.js |
| itKindOf | 32696 | 15 | — | 0480-tools-1.js |
| itWork | 32711 | 4 | — | 0480-tools-1.js |
| itPreview | 32716 | 8 | — | 0480-tools-1.js |
| itCommit | 32725 | 11 | — | 0480-tools-1.js |
| updateItBand | 32739 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32755 | 3 | — | 0480-tools-1.js |
| useTool | 32758 | 11 | — | 0480-tools-1.js |
| toolRow | 32769 | 5 | — | 0480-tools-1.js |
| openTools | 32774 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32840 | 2 | — | 0480-tools-1.js |
| PV | 32843 | 23 | — | 0480-tools-1.js |
| PHYS | 32868 | 144 | — | 0480-tools-1.js |
| sigDigits | 33013 | 8 | — | 0480-tools-1.js |
| sigRound | 33023 | 13 | — | 0480-tools-1.js |
| unitShow | 33037 | 1 | — | 0480-tools-1.js |
| supNum | 33038 | 1 | — | 0480-tools-1.js |
| unitDim | 33041 | 8 | — | 0480-tools-1.js |
| closedExpr | 33052 | 1 | — | 0480-tools-1.js |
| physValue | 33053 | 16 | — | 0480-tools-1.js |
| physParse | 33070 | 6 | — | 0480-tools-1.js |
| physSolve | 33077 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33119 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33314 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33315 | 1 | — | 0480-tools-1.js |
| prRng | 33318 | 5 | — | 0480-tools-1.js |
| prGcd | 33323 | 1 | — | 0480-tools-1.js |
| prQ | 33324 | 1 | — | 0480-tools-1.js |
| prQtext | 33325 | 1 | — | 0480-tools-1.js |
| prPoly | 33328 | 9 | — | 0480-tools-1.js |
| prMake | 33338 | 75 | — | 0480-tools-1.js |
| prSteps | 33414 | 1 | — | 0480-tools-1.js |
| prAsk | 33415 | 6 | — | 0480-tools-1.js |
| prAnswer | 33422 | 8 | — | 0480-tools-1.js |
| prParts | 33431 | 7 | — | 0480-tools-1.js |
| prJudge | 33439 | 23 | — | 0480-tools-1.js |
| prHint | 33463 | 11 | — | 0480-tools-1.js |
| prRedo | 33474 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33475 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33476 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33480 | 2 | — | 0480-tools-1.js |
| prIsIT | 33482 | 1 | — | 0480-tools-1.js |
| prSub | 33483 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33484 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33485 | 76 | — | 0480-tools-1.js |
| prAskIT | 33561 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33587 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33599 | 18 | — | 0480-tools-1.js |
| prHintIT | 33618 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33646 | 32 | — | 0480-tools-1.js |
| itGoName | 33794 | 6 | — | 0490-tools-2.js |
| itGo | 33800 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33805 | 23 | — | 0490-tools-2.js |
| openITIndex | 33828 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33842 | 13 | — | 0490-tools-2.js |
| prPrint | 33855 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33865 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33975 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34059 | 1 | — | 0490-tools-2.js |
| cardOf | 34068 | 1 | — | 0490-tools-2.js |
| levelName | 34069 | 1 | — | 0490-tools-2.js |
| openLearn | 34070 | 30 | — | 0490-tools-2.js |
| cardGraph | 34101 | 37 | — | 0490-tools-2.js |
| cardExample | 34142 | 18 | — | 0490-tools-2.js |
| cardSection | 34160 | 1 | — | 0490-tools-2.js |
| symLearned | 34177 | 1 | — | 0490-tools-2.js |
| symDictInto | 34178 | 26 | — | 0490-tools-2.js |
| symExample | 34208 | 7 | — | 0490-tools-2.js |
| symSlider | 34216 | 28 | — | 0490-tools-2.js |
| openSymCard | 34245 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34272 | 33 | — | 0490-tools-2.js |
| openCard | 34306 | 34 | — | 0490-tools-2.js |
| autoArgs | 34341 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34351 | 27 | — | 0490-tools-2.js |
| keyWhere | 34382 | 8 | — | 0490-tools-2.js |
| howShown | 34390 | 1 | — | 0490-tools-2.js |
| howGo | 34391 | 1 | — | 0490-tools-2.js |
| howRow | 34392 | 9 | — | 0490-tools-2.js |
| cardForLine | 34402 | 24 | — | 0490-tools-2.js |
| cardKeys | 34427 | 1 | — | 0490-tools-2.js |
| cardHow | 34432 | 7 | — | 0490-tools-2.js |
| lsE | 34440 | 1 | — | 0490-tools-2.js |
| lsS | 34441 | 1 | — | 0490-tools-2.js |
| ownText | 34443 | 1 | — | 0490-tools-2.js |
| lessonFill | 34454 | 10 | — | 0490-tools-2.js |
| prHow | 34466 | 1 | — | 0490-tools-2.js |
| unitSheet | 34469 | 10 | — | 0490-tools-2.js |
| newestLine | 34482 | 1 | — | 0490-tools-2.js |
| openToolId | 34483 | 1 | — | 0490-tools-2.js |
| open3dTry | 34484 | 7 | — | 0490-tools-2.js |
| needLine | 34491 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34492 | 36 | — | 0490-tools-2.js |
| openAppCard | 34528 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34547 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34552 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34560 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34572 | 8 | — | 0500-lists.js |
| openLists | 34580 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34590 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34657 | 2 | — | 0510-result-actions.js |
| copyActs | 34659 | 1 | — | 0510-result-actions.js |
| valueSheet | 34660 | 6 | — | 0510-result-actions.js |
| resultSheet | 34674 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34687 | 7 | — | 0510-result-actions.js |
| keepResult | 34701 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34875 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35083 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35125 | 1 | — | 0520-settings.js |
| updateChips | 35126 | 12 | — | 0520-settings.js |
| fitBar | 35146 | 6 | — | 0520-settings.js |
| fitEntry | 35166 | 15 | — | 0520-settings.js |
| fieldInSight | 35182 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35192 | 10 | — | 0520-settings.js |
| precisionOther | 35203 | 6 | — | 0520-settings.js |
| cycle | 35209 | 7 | — | 0520-settings.js |
| quickNow | 35220 | 1 | — | 0520-settings.js |
| quickSheet | 35221 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35243 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35265 | 5 | — | 0530-about.js |
| shareApp | 35271 | 6 | — | 0530-about.js |
| sendFeedback | 35279 | 9 | — | 0530-about.js |
| openAbout | 35288 | 51 | — | 0530-about.js |
| loadLicenses | 35340 | 10 | — | 0530-about.js |
| openLicenses | 35350 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35380 | 1 | — | 0540-pro.js |
| proPrompt | 35386 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35423 | 5 | — | 0540-pro.js |
| openTerms | 35431 | 1 | — | 0540-pro.js |
| cautionLine | 35437 | 4 | — | 0540-pro.js |
| joinSentences | 35442 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35447 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35459 | 1 | — | 0540-pro.js |
| PRO_LINE | 35461 | 24 | — | 0540-pro.js |
| PRO_INFO | 35486 | 32 | — | 0540-pro.js |
| proFeatures | 35522 | 7 | — | 0540-pro.js |
| proIco | 35552 | 6 | — | 0540-pro.js |
| freeFeatures | 35559 | 6 | — | 0540-pro.js |
| openPro | 35565 | 7 | — | 0540-pro.js |
| proStrip | 35576 | 18 | — | 0540-pro.js |
| fillPro | 35594 | 78 | — | 0540-pro.js |
| buyPro | 35672 | 4 | — | 0540-pro.js |
| restorePro | 35676 | 5 | — | 0540-pro.js |
| proChanged | 35682 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35698 | 30 | — | 0550-export.js |
| plainNumber | 35733 | 4 | — | 0550-export.js |
| clearHistImport | 35745 | 4 | histImport | 0550-export.js |
| importHistory | 35749 | 6 | histImport | 0550-export.js |
| csvContext | 35770 | 6 | — | 0550-export.js |
| readContext | 35776 | 13 | — | 0550-export.js |
| mapSnapshot | 35789 | 1 | — | 0550-export.js |
| fitFormOk | 35794 | 1 | — | 0550-export.js |
| histArith | 35795 | 1 | — | 0550-export.js |
| histValueOk | 35796 | 1 | — | 0550-export.js |
| saysExact | 35799 | 1 | — | 0550-export.js |
| keptValueOk | 35800 | 1 | — | 0550-export.js |
| histDec | 35808 | 1 | — | 0550-export.js |
| histKindCell | 35816 | 1 | — | 0550-export.js |
| histValueCell | 35824 | 1 | — | 0550-export.js |
| histSolFits | 35827 | 9 | — | 0550-export.js |
| histValueFits | 35839 | 21 | — | 0550-export.js |
| histToolFromFile | 35864 | 15 | — | 0550-export.js |
| exprForm | 35883 | 1 | — | 0550-export.js |
| histKeyExpr | 35884 | 1 | — | 0550-export.js |
| histFromComma | 35886 | 7 | — | 0550-export.js |
| histFromFile | 35897 | 6 | — | 0550-export.js |
| histExprFromFile | 35906 | 4 | — | 0550-export.js |
| histMinute | 35912 | 1 | — | 0550-export.js |
| histFileSame | 35925 | 23 | — | 0550-export.js |
| histAnswerKey | 35951 | 6 | — | 0550-export.js |
| histSameLine | 35960 | 2 | — | 0550-export.js |
| renumberRead | 35966 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35981 | 6 | — | 0550-export.js |
| parseHistoryFile | 35988 | 94 | — | 0550-export.js |
| histCsvKey | 36107 | 1 | — | 0550-export.js |
| readHistoryFile | 36116 | 85 | histPinned | 0550-export.js |
| historyFileText | 36205 | 1 | — | 0550-export.js |
| exportHistory | 36208 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36239 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36244 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36252 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36262 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36268 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36277 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36295 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36325 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36348 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36355 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36391 | 7 | — | 0570-back-pause.js |
| resetKeys | 36402 | 5 | — | 0570-back-pause.js |
| resetSheet | 36407 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36432 | 12 | — | 0570-back-pause.js |
| undoReady | 36446 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36450 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36452 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36455 | 7 | — | 0570-back-pause.js |
| resetAll | 36462 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36492 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36501 | 23 | — | 0570-back-pause.js |
| defsOf | 36524 | 1 | — | 0570-back-pause.js |
| namesGone | 36526 | 10 | — | 0570-back-pause.js |
| putBackLater | 36539 | 7 | — | 0570-back-pause.js |
| lostSheet | 36548 | 10 | — | 0570-back-pause.js |
| resetUndo | 36558 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36619 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36628 | 4 | — | 0570-back-pause.js |
| plainObj | 36632 | 1 | — | 0570-back-pause.js |
| keptInner | 36634 | 1 | — | 0570-back-pause.js |
| nameOk | 36636 | 1 | — | 0570-back-pause.js |
| textOk | 36637 | 1 | — | 0570-back-pause.js |
| defVarOk | 36638 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36639 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36642 | 2 | — | 0570-back-pause.js |
| backupValue | 36645 | 57 | — | 0570-back-pause.js |
| backupCheck | 36705 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36754 | 4 | — | 0570-back-pause.js |
| utf8Size | 36779 | 10 | — | 0570-back-pause.js |
| megabytes | 36789 | 1 | — | 0570-back-pause.js |
| groupedInt | 36790 | 1 | — | 0570-back-pause.js |
| backupOver | 36792 | 35 | — | 0570-back-pause.js |
| backupData | 36828 | 24 | — | 0570-back-pause.js |
| backupExport | 36852 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36889 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36903 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36921 | 13 | — | 0570-back-pause.js |
| backupArrived | 36935 | 7 | — | 0570-back-pause.js |
| backupSheet | 36943 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36973 | 1 | — | 0570-back-pause.js |
| defineEach | 36975 | 13 | — | 0570-back-pause.js |
| backupApply | 36988 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37039 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37040 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37073 | 3 | — | 0580-boot.js |
| activeSkin | 37076 | 1 | — | 0580-boot.js |
| skinFace | 37078 | 6 | — | 0580-boot.js |
| openSettingAt | 37085 | 8 | — | 0580-boot.js |
| openThemes | 37094 | 5 | — | 0580-boot.js |
| closeSkinTip | 37104 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37105 | 21 | skinTip | 0580-boot.js |
| tellBars | 37129 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37139 | 7 | — | 0580-boot.js |
| addKeyHint | 37147 | 4 | — | 0580-boot.js |
| syncKeyHints | 37151 | 6 | — | 0580-boot.js |
| fitKeyHints | 37159 | 13 | — | 0580-boot.js |
| applyTheme | 37173 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37204 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37228 | 19 | — | 0580-boot.js |
| chooseLanguage | 37250 | 5 | — | 0580-boot.js |
| langAutoLabel | 37256 | 5 | — | 0580-boot.js |
| langAutoNote | 37261 | 1 | — | 0580-boot.js |
| setLanguage | 37262 | 25 | — | 0580-boot.js |
| boot | 37311 | 29 | — | 0580-boot.js |
| startupMark | 37345 | 8 | — | 0580-boot.js |
| startEngine | 37353 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
