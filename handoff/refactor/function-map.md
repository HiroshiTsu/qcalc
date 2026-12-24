# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,390、ページの関数の一番上の関数 1,671、共有の変数（let）125。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23363 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31291 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30322 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24755 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5363 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23107 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26193 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32047 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28190 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13903 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34855 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16830 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25407 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22192 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9210 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33099 | 187 | tools | 0480-tools-1.js |
| build3d | 19501 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21185 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20270 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17053 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21984 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11607 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29922 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26546 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32848 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16573 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17616 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4836 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16325 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14605 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11775 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2815 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28424 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10949 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2319 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2555 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26718 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8327 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2780 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26846 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30195 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 52 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 7 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12726 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37018 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5327 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5327 | 3 | 2 | commit, commitWork |
| skinTip | 37083 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| keyDone | 2825 | 1 | 2 | action, insert |
| commitWaiting | 5327 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12160 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12726 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35722 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3495 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2363 | 6 | 1 | foldKeys |
| dualKeys | 2319 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2274 | 4 | 1 | buildKeypad |
| digitsSeen | 27628 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35235 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2491 | 2 | 1 | progBand |
| rpnEl | 2690 | 2 | 1 | rpnPaint |
| previewTimer | 3495 | 2 | 1 | exprChanged |
| busyTimer | 5327 | 2 | 1 | commitWork |
| flashTimer | 5650 | 2 | 1 | flashRecorded |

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
| insert | 2826 | 34 | keyDone | 0080-elements-1.js |
| naturalKey | 2865 | 17 | — | 0080-elements-1.js |
| naturalMove | 2884 | 11 | — | 0080-elements-1.js |
| mlOn | 2903 | 1 | — | 0080-elements-1.js |
| mlSetup | 2914 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2945 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2947 | 1 | — | 0080-elements-1.js |
| mlFromField | 2951 | 22 | — | 0080-elements-1.js |
| mlPlain | 2973 | 5 | — | 0080-elements-1.js |
| mlChanged | 2980 | 11 | — | 0080-elements-1.js |
| mlText | 2991 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2992 | 2 | — | 0080-elements-1.js |
| mlWords | 2995 | 5 | — | 0080-elements-1.js |
| mlInsert | 3001 | 14 | — | 0080-elements-1.js |
| mlAction | 3016 | 8 | — | 0080-elements-1.js |
| action | 3024 | 89 | keyDone | 0080-elements-1.js |
| toggleKeyboard | 3114 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3233 | 14 | — | 0080-elements-1.js |
| autosize | 3247 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3269 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3276 | 15 | — | 0080-elements-1.js |
| revealX | 3291 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3314 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3356 | 1 | — | 0086-key-modes.js |
| kmParen | 3358 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3364 | 5 | — | 0086-key-modes.js |
| kmBuild | 3369 | 12 | — | 0086-key-modes.js |
| kmTitle | 3381 | 1 | — | 0086-key-modes.js |
| kmChoose | 3382 | 5 | — | 0086-key-modes.js |
| kmSet | 3387 | 4 | — | 0086-key-modes.js |
| kmSync | 3392 | 22 | — | 0086-key-modes.js |
| kmLeave | 3415 | 1 | — | 0086-key-modes.js |
| focusExpr | 3416 | 10 | — | 0090-elements-2.js |
| normalizeJa | 3429 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3448 | 9 | — | 0090-elements-2.js |
| givenExpr | 3464 | 21 | — | 0090-elements-2.js |
| normalizeField | 3485 | 7 | — | 0090-elements-2.js |
| noteField | 3502 | 9 | — | 0090-elements-2.js |
| stepField | 3511 | 13 | — | 0090-elements-2.js |
| syncTyping | 3526 | 1 | — | 0090-elements-2.js |
| exprChanged | 3527 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3548 | 1 | — | 0090-elements-2.js |
| asRead | 3549 | 1 | — | 0090-elements-2.js |
| treeProblem | 3551 | 17 | — | 0090-elements-2.js |
| isOpen | 3569 | 1 | — | 0090-elements-2.js |
| updateMathView | 3573 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3603 | 9 | — | 0090-elements-2.js |
| mathMarks | 3615 | 9 | — | 0090-elements-2.js |
| naturalSource | 3628 | 8 | — | 0090-elements-2.js |
| revealAt | 3636 | 10 | — | 0090-elements-2.js |
| revealIn | 3647 | 5 | — | 0090-elements-2.js |
| inputNotes | 3684 | 75 | — | 0090-elements-2.js |
| withNotes | 3761 | 10 | — | 0090-elements-2.js |
| previewFor | 3773 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3798 | 9 | — | 0090-elements-2.js |
| previewRefs | 3810 | 9 | — | 0090-elements-2.js |
| runPreview | 3819 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3856 | 16 | — | 0090-elements-2.js |
| shownText | 3873 | 6 | — | 0090-elements-2.js |
| displayResult | 3879 | 6 | — | 0090-elements-2.js |
| copyResultText | 3887 | 5 | — | 0090-elements-2.js |
| latexOf | 3895 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3929 | 20 | — | 0090-elements-2.js |
| ungroupText | 3951 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3957 | 4 | — | 0090-elements-2.js |
| resultText | 3961 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3972 | 40 | — | 0090-elements-2.js |
| supText | 4025 | 1 | — | 0090-elements-2.js |
| topApprox | 4027 | 13 | — | 0090-elements-2.js |
| resultLines | 4041 | 7 | — | 0090-elements-2.js |
| hasUnits | 4049 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4055 | 7 | — | 0090-elements-2.js |
| numberNodes | 4065 | 41 | — | 0090-elements-2.js |
| plainInto | 4107 | 14 | — | 0090-elements-2.js |
| groupText | 4127 | 14 | — | 0090-elements-2.js |
| mathWords | 4145 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4209 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4240 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4277 | 7 | — | 0090-elements-2.js |
| showResult | 4284 | 20 | — | 0090-elements-2.js |
| showReply | 4304 | 1 | — | 0090-elements-2.js |
| fitLines | 4307 | 33 | — | 0090-elements-2.js |
| isMathWord | 4343 | 1 | — | 0090-elements-2.js |
| mathResult | 4346 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4557 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4558 | 6 | — | 0090-elements-2.js |
| kindText | 4596 | 7 | — | 0090-elements-2.js |
| localMessage | 4605 | 15 | — | 0090-elements-2.js |
| sayable | 4628 | 1 | — | 0090-elements-2.js |
| POLE | 4629 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4630 | 1 | — | 0090-elements-2.js |
| typedCall | 4632 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4636 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4647 | 1 | — | 0100-giac-1.js |
| casKind | 4651 | 4 | — | 0100-giac-1.js |
| lateReply | 4655 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4657 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4668 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4669 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4679 | 7 | — | 0100-giac-1.js |
| casHint | 4687 | 13 | — | 0100-giac-1.js |
| casLoad | 4703 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4707 | 9 | — | 0100-giac-1.js |
| casFailText | 4718 | 1 | — | 0100-giac-1.js |
| casPlain | 4725 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4726 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4731 | 6 | — | 0100-giac-1.js |
| casChecks | 4740 | 1 | — | 0100-giac-1.js |
| casSame | 4741 | 1 | — | 0100-giac-1.js |
| casClose | 4741 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4742 | 1 | — | 0100-giac-1.js |
| casCheck | 4742 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4749 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4779 | 21 | — | 0100-giac-1.js |
| casAngled | 4805 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4811 | 12 | — | 0100-giac-1.js |
| casSigned | 4826 | 9 | — | 0100-giac-1.js |
| casTry | 4836 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4982 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5005 | 64 | — | 0100-giac-1.js |
| whyNone | 5070 | 6 | — | 0100-giac-1.js |
| topArgs | 5077 | 10 | — | 0100-giac-1.js |
| orderNote | 5089 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5092 | 1 | — | 0100-giac-1.js |
| engineForm | 5093 | 1 | — | 0100-giac-1.js |
| exactAgain | 5104 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5115 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5153 | 15 | — | 0100-giac-1.js |
| quantityName | 5168 | 1 | — | 0100-giac-1.js |
| dimText | 5170 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5182 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5187 | 25 | — | 0100-giac-1.js |
| showPreview | 5220 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5232 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5233 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5234 | 36 | — | 0100-giac-1.js |
| inchHint | 5273 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5284 | 1 | — | 0100-giac-1.js |
| symbolNote | 5287 | 21 | — | 0100-giac-1.js |
| inchNote | 5308 | 11 | — | 0100-giac-1.js |
| cutMessage | 5320 | 6 | — | 0100-giac-1.js |
| commit | 5344 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5360 | 3 | — | 0100-giac-1.js |
| commitWork | 5363 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5644 | 1 | — | 0100-giac-1.js |
| keptStale | 5645 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5647 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5651 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5660 | 12 | — | 0100-giac-1.js |
| keepLine | 5672 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5713 | 20 | — | 0100-giac-1.js |
| releaseKept | 5735 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5767 | 1 | — | 0100-giac-1.js |
| keptCut | 5774 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5825 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5850 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5860 | 16 | — | 0100-giac-1.js |
| definitionMade | 5876 | 24 | — | 0100-giac-1.js |
| setInput | 5900 | 12 | — | 0100-giac-1.js |
| hasAns | 5918 | 1 | — | 0110-giac-2.js |
| ansResolved | 5919 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5940 | 7 | — | 0110-giac-2.js |
| announce | 5972 | 7 | — | 0110-giac-2.js |
| formBoxes | 6005 | 1 | — | 0110-giac-2.js |
| cfRow | 6007 | 1 | — | 0110-giac-2.js |
| cfCol | 6008 | 1 | — | 0110-giac-2.js |
| cfOp | 6009 | 1 | — | 0110-giac-2.js |
| cfBig | 6010 | 1 | — | 0110-giac-2.js |
| cfT | 6011 | 1 | — | 0110-giac-2.js |
| cfLbl | 6012 | 1 | — | 0110-giac-2.js |
| textWidth | 6112 | 1 | — | 0110-giac-2.js |
| cfTeX | 6114 | 1 | — | 0110-giac-2.js |
| renderTeX | 6115 | 4 | — | 0110-giac-2.js |
| scanBox | 6123 | 11 | — | 0110-giac-2.js |
| boxText | 6135 | 5 | — | 0110-giac-2.js |
| asUnknown | 6143 | 5 | — | 0110-giac-2.js |
| formUnknown | 6151 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6153 | 9 | — | 0110-giac-2.js |
| formVar | 6163 | 5 | — | 0110-giac-2.js |
| formValue | 6168 | 10 | — | 0110-giac-2.js |
| eqNames | 6179 | 4 | — | 0110-giac-2.js |
| countEq | 6183 | 1 | — | 0110-giac-2.js |
| formProblems | 6185 | 36 | — | 0110-giac-2.js |
| formMissing | 6222 | 9 | — | 0110-giac-2.js |
| openForm | 6232 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6355 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6417 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6441 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6491 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6495 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6530 | 7 | — | 0110-giac-2.js |
| showCellPos | 6537 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6542 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6571 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6581 | 1 | — | 0110-giac-2.js |
| buildEquations | 6582 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6616 | 2 | — | 0110-giac-2.js |
| removeEquation | 6618 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6629 | 6 | — | 0110-giac-2.js |
| eqSide | 6636 | 5 | — | 0110-giac-2.js |
| solveExpr | 6641 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6655 | 4 | — | 0110-giac-2.js |
| closeForm | 6659 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6671 | 4 | — | 0110-giac-2.js |
| focusBox | 6678 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6687 | 11 | — | 0110-giac-2.js |
| formEnter | 6701 | 17 | — | 0110-giac-2.js |
| formChanged | 6718 | 68 | — | 0110-giac-2.js |
| revealResult | 6790 | 14 | — | 0110-giac-2.js |
| formInsert | 6805 | 17 | — | 0110-giac-2.js |
| formCalculate | 6822 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6855 | 8 | — | 0110-giac-2.js |
| formRestore | 6863 | 8 | — | 0110-giac-2.js |
| formRemember | 6872 | 19 | — | 0110-giac-2.js |
| keepDraft | 6894 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6899 | 5 | — | 0110-giac-2.js |
| formStep | 6905 | 14 | — | 0110-giac-2.js |
| formClear | 6919 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6930 | 23 | — | 0110-giac-2.js |
| matrixCells | 6954 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6964 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6977 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6994 | 11 | — | 0110-giac-2.js |
| pasteValue | 7007 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7015 | 10 | — | 0110-giac-2.js |
| pastedValues | 7026 | 12 | — | 0110-giac-2.js |
| pasteText | 7040 | 6 | — | 0110-giac-2.js |
| clipApi | 7049 | 1 | — | 0110-giac-2.js |
| clipShow | 7052 | 4 | — | 0110-giac-2.js |
| clipLook | 7056 | 8 | — | 0110-giac-2.js |
| clipPaste | 7064 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7077 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7144 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7153 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7182 | 27 | — | 0110-giac-2.js |
| parseBlock | 7209 | 17 | — | 0110-giac-2.js |
| formPaste | 7226 | 42 | — | 0110-giac-2.js |
| splitTop | 7270 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7281 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7324 | 9 | — | 0110-giac-2.js |
| hasX | 7339 | 1 | — | 0110-giac-2.js |
| r6 | 7340 | 1 | — | 0110-giac-2.js |
| eqVars | 7341 | 4 | — | 0110-giac-2.js |
| formGraphable | 7345 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7365 | 12 | — | 0110-giac-2.js |
| around | 7377 | 1 | — | 0110-giac-2.js |
| pairText | 7378 | 1 | — | 0110-giac-2.js |
| formGraph | 7379 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7463 | 11 | — | 0120-giac-3.js |
| plotSystem | 7475 | 15 | — | 0120-giac-3.js |
| matrixRows | 7501 | 15 | — | 0120-giac-3.js |
| graphRoute | 7516 | 39 | — | 0120-giac-3.js |
| graphOf | 7555 | 23 | — | 0120-giac-3.js |
| graphLabel | 7579 | 2 | — | 0120-giac-3.js |
| plottable | 7586 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7595 | 1 | — | 0120-giac-3.js |
| beforeClose | 7597 | 4 | — | 0120-giac-3.js |
| selectBox | 7603 | 17 | — | 0120-giac-3.js |
| firstPart | 7622 | 1 | — | 0120-giac-3.js |
| referenceParts | 7636 | 1 | — | 0120-giac-3.js |
| referenceText | 7637 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7638 | 1 | — | 0120-giac-3.js |
| lineRefs | 7640 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7641 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7668 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7689 | 22 | — | 0120-giac-3.js |
| putAns | 7715 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7726 | 1 | — | 0120-giac-3.js |
| isOwnName | 7737 | 1 | — | 0120-giac-3.js |
| ansApart | 7738 | 1 | — | 0120-giac-3.js |
| ansFixed | 7739 | 12 | — | 0120-giac-3.js |
| ansNot | 7751 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7765 | 1 | — | 0120-giac-3.js |
| hasConstant | 7796 | 4 | — | 0120-giac-3.js |
| rowValue | 7801 | 9 | — | 0120-giac-3.js |
| insertText | 7813 | 1 | — | 0120-giac-3.js |
| wrapValue | 7814 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7817 | 7 | — | 0120-giac-3.js |
| roundHowText | 7825 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7831 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7837 | 1 | — | 0120-giac-3.js |
| sureZeros | 7842 | 5 | — | 0120-giac-3.js |
| farFrom | 7848 | 8 | — | 0120-giac-3.js |
| halfUlp | 7857 | 1 | — | 0120-giac-3.js |
| keptValue | 7865 | 8 | — | 0120-giac-3.js |
| applyUnc | 7875 | 1 | — | 0120-giac-3.js |
| settlePM | 7880 | 1 | — | 0120-giac-3.js |
| settleUnc | 7885 | 23 | — | 0120-giac-3.js |
| pmRight | 7925 | 1 | — | 0120-giac-3.js |
| lossKind | 7926 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7941 | 1 | — | 0120-giac-3.js |
| lossFound | 7945 | 18 | — | 0120-giac-3.js |
| settleLoss | 7965 | 35 | — | 0120-giac-3.js |
| lossPreview | 8002 | 6 | — | 0120-giac-3.js |
| decParts | 8010 | 1 | — | 0120-giac-3.js |
| sigDigits | 8012 | 1 | — | 0120-giac-3.js |
| roundSig | 8014 | 1 | — | 0120-giac-3.js |
| decAgree | 8016 | 1 | — | 0120-giac-3.js |
| curPrecision | 8018 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8022 | 1 | — | 0120-giac-3.js |
| ansBack | 8038 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8056 | 1 | — | 0120-giac-3.js |
| bigGet | 8062 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8065 | 1 | — | 0120-giac-3.js |
| bigTried | 8066 | 1 | — | 0120-giac-3.js |
| hpGet | 8067 | 1 | — | 0120-giac-3.js |
| selUnc | 8071 | 5 | — | 0120-giac-3.js |
| lineUsable | 8077 | 1 | — | 0120-giac-3.js |
| refApprox | 8079 | 7 | — | 0120-giac-3.js |
| refineRefs | 8090 | 36 | — | 0120-giac-3.js |
| askExact | 8132 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8140 | 10 | — | 0120-giac-3.js |
| knowSure | 8152 | 26 | — | 0120-giac-3.js |
| sureRefs | 8179 | 6 | — | 0120-giac-3.js |
| lineAgain | 8190 | 1 | — | 0120-giac-3.js |
| ungrouped | 8191 | 1 | — | 0120-giac-3.js |
| bigExact | 8192 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8233 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8245 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8251 | 4 | — | 0120-giac-3.js |
| insertResult | 8256 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8294 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8303 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8305 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8311 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8312 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8320 | 1 | — | 0120-giac-3.js |
| renderHistory | 8328 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8367 | 4 | — | 0120-giac-3.js |
| drawOlder | 8371 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8386 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8390 | 12 | — | 0120-giac-3.js |
| historyItem | 8403 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8466 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8492 | 16 | — | 0120-giac-3.js |
| oneItems | 8515 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8516 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8517 | 11 | — | 0120-giac-3.js |
| oneLines | 8528 | 14 | — | 0120-giac-3.js |
| edgeFade | 8544 | 6 | — | 0120-giac-3.js |
| fadeSel | 8554 | 1 | — | 0120-giac-3.js |
| fadesIn | 8555 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8568 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8580 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8611 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8663 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8664 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8672 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8707 | 1 | — | 0120-giac-3.js |
| historyMenu | 8708 | 93 | — | 0120-giac-3.js |
| functionOfX | 8804 | 8 | — | 0120-giac-3.js |
| outerParens | 8813 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8832 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8891 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8901 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8911 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8924 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8928 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8940 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8942 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8955 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8958 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8978 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8984 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8985 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8992 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9022 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9023 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9027 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9045 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9163 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9210 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9401 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9463 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9498 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9519 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10633 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10647 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10650 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10656 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10657 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10674 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10678 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10679 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10691 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10701 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10763 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10803 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10933 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10975 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10982 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10983 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10995 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10996 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10997 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10998 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11004 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11030 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11041 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11055 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 11121 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11163 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11172 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11181 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11190 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11200 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11214 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11230 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11235 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11247 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11248 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11250 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11253 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11259 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11272 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11273 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11275 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11282 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11300 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11311 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11316 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11330 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11346 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11353 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11361 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11362 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11411 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11413 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11457 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11475 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11483 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11504 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11505 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11518 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11534 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11568 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11582 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11589 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11590 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11602 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11607 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11767 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11777 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11795 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11804 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11825 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11831 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11852 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11858 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11868 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11883 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11915 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11920 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11959 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11989 | 4 | — | 0150-a-line-of-the.js |
| layers | 11993 | 17 | — | 0150-a-line-of-the.js |
| panel | 12012 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12057 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12132 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12140 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12161 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12166 | 14 | — | 0160-examples.js |
| runStarter | 12180 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12190 | 1 | — | 0160-examples.js |
| useExample | 12332 | 5 | — | 0160-examples.js |
| openExamples | 12337 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12371 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12411 | 7 | — | 0170-catalogs.js |
| catName | 12455 | 1 | — | 0170-catalogs.js |
| openCatalog | 12574 | 73 | — | 0170-catalogs.js |
| localName | 12652 | 6 | — | 0170-catalogs.js |
| catalogRow | 12658 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12699 | 11 | — | 0170-catalogs.js |
| useItem | 12710 | 5 | — | 0170-catalogs.js |
| unitText | 12752 | 5 | — | 0170-catalogs.js |
| loadSugData | 12757 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12764 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12792 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12808 | 15 | — | 0170-catalogs.js |
| unitsIn | 12825 | 14 | — | 0170-catalogs.js |
| unitNote | 12839 | 1 | — | 0170-catalogs.js |
| conversionChips | 12874 | 13 | — | 0170-catalogs.js |
| nameChips | 12889 | 40 | — | 0170-catalogs.js |
| unitCategory | 12930 | 4 | — | 0170-catalogs.js |
| showSuggest | 12934 | 11 | — | 0170-catalogs.js |
| applySuggest | 12946 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12967 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13009 | 62 | — | 0170-catalogs.js |
| argContext | 13077 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13095 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13132 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13160 | 1 | — | 0180-plot.js |
| topParts | 13162 | 12 | — | 0180-plot.js |
| topEquals | 13175 | 9 | — | 0180-plot.js |
| polarText | 13185 | 1 | — | 0180-plot.js |
| lineItems | 13187 | 28 | — | 0180-plot.js |
| equal2dKey | 13219 | 1 | — | 0180-plot.js |
| equal2dFor | 13220 | 9 | — | 0180-plot.js |
| plotItems | 13229 | 7 | — | 0180-plot.js |
| itemDefines | 13239 | 1 | — | 0180-plot.js |
| boxKind | 13254 | 1 | — | 0180-plot.js |
| tRange | 13256 | 1 | — | 0180-plot.js |
| sampleCurve | 13258 | 27 | — | 0180-plot.js |
| marchCells | 13287 | 48 | — | 0180-plot.js |
| gridAxis | 13335 | 1 | — | 0180-plot.js |
| computeImplicit | 13337 | 50 | — | 0180-plot.js |
| implicitWindow | 13388 | 8 | — | 0180-plot.js |
| shownExpr | 13399 | 1 | — | 0180-plot.js |
| setItems | 13400 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13440 | 1 | — | 0190-sliders.js |
| sliderLetters | 13442 | 10 | — | 0190-sliders.js |
| withSliders | 13453 | 4 | — | 0190-sliders.js |
| sliderOf | 13460 | 9 | — | 0190-sliders.js |
| sliderSet | 13469 | 5 | — | 0190-sliders.js |
| sliderValues | 13474 | 5 | — | 0190-sliders.js |
| sliderShown | 13479 | 1 | — | 0190-sliders.js |
| sliderBox | 13482 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13610 | 22 | — | 0190-sliders.js |
| sliderGif | 13634 | 39 | — | 0190-sliders.js |
| frameWithBand | 13674 | 12 | — | 0190-sliders.js |
| closedCurve | 13688 | 6 | — | 0190-sliders.js |
| selfCrossings | 13700 | 35 | — | 0190-sliders.js |
| crossesItself | 13735 | 38 | — | 0190-sliders.js |
| overlapShare | 13776 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13812 | 1 | — | 0190-sliders.js |
| curveValue | 13813 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13829 | 23 | — | 0190-sliders.js |
| computeCurves | 13852 | 12 | — | 0190-sliders.js |
| curvesBox | 13865 | 8 | — | 0190-sliders.js |
| drawCurves | 13873 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13893 | 10 | — | 0190-sliders.js |
| openPlot | 13903 | 211 | — | 0190-sliders.js |
| openPlotWith | 14122 | 30 | — | 0190-sliders.js |
| askEngine | 14157 | 4 | — | 0190-sliders.js |
| askNumber | 14166 | 4 | — | 0190-sliders.js |
| askText | 14172 | 1 | — | 0190-sliders.js |
| withoutC | 14176 | 8 | — | 0190-sliders.js |
| applyPending | 14185 | 45 | — | 0190-sliders.js |
| compute | 14230 | 98 | — | 0190-sliders.js |
| autoView | 14328 | 50 | — | 0190-sliders.js |
| ctlRoom | 14379 | 4 | — | 0190-sliders.js |
| withoutRoom | 14384 | 5 | — | 0190-sliders.js |
| gifRoom | 14390 | 5 | — | 0190-sliders.js |
| niceStep | 14395 | 6 | — | 0190-sliders.js |
| fmt | 14402 | 7 | — | 0190-sliders.js |
| gridValues | 14411 | 8 | — | 0190-sliders.js |
| viewOk | 14420 | 4 | — | 0190-sliders.js |
| draw | 14424 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14535 | 27 | — | 0190-sliders.js |
| shortValue | 14564 | 10 | — | 0190-sliders.js |
| zoom | 14574 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14605 | 134 | — | 0190-sliders.js |
| showPoint | 14739 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14765 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14813 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14814 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14819 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14835 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14839 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14840 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14855 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14884 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14894 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14915 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14967 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14971 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14972 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14974 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14978 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14989 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15000 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15010 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15036 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15052 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15073 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15080 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15087 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15106 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15124 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15126 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15139 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15168 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15173 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15194 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15196 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15216 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15239 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15245 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15252 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15271 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15302 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15314 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15327 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15329 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15334 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15340 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15341 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15343 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15344 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15351 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15362 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15390 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15458 | 62 | — | 0230-area.js |
| syncAreaBox | 15521 | 8 | — | 0230-area.js |
| setAreaOpen | 15531 | 11 | — | 0230-area.js |
| revToggled | 15544 | 11 | — | 0230-area.js |
| revFailed | 15563 | 6 | — | 0230-area.js |
| revLit | 15569 | 1 | — | 0230-area.js |
| revTo3d | 15570 | 25 | — | 0230-area.js |
| revHint | 15597 | 13 | — | 0230-area.js |
| revReady | 15612 | 7 | — | 0230-area.js |
| buildShapes | 15623 | 27 | — | 0230-area.js |
| buildShapes2d | 15650 | 1 | — | 0230-area.js |
| drawShape2d | 15653 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15665 | 23 | — | 0230-area.js |
| areaG | 15688 | 1 | — | 0230-area.js |
| areaTyped | 15692 | 1 | — | 0230-area.js |
| areaPairChanged | 15693 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15765 | 16 | — | 0230-area.js |
| findCrossings | 15785 | 35 | — | 0230-area.js |
| crossingsOver | 15823 | 12 | — | 0230-area.js |
| niceNumber | 15837 | 14 | — | 0230-area.js |
| short | 15851 | 1 | — | 0230-area.js |
| splitRoots | 15853 | 8 | — | 0230-area.js |
| computeArea | 15864 | 11 | — | 0230-area.js |
| areaNotDrawn | 15876 | 10 | — | 0230-area.js |
| areaKey | 15887 | 4 | — | 0230-area.js |
| showAreaMode | 15891 | 7 | — | 0230-area.js |
| setAreaMode | 15898 | 11 | — | 0230-area.js |
| revealArea | 15910 | 9 | — | 0230-area.js |
| computeAreaOnly | 15920 | 75 | — | 0230-area.js |
| seriesY | 15997 | 11 | — | 0230-area.js |
| drawArea | 16008 | 88 | — | 0230-area.js |
| fmtK | 16097 | 5 | — | 0230-area.js |
| revState | 16103 | 4 | — | 0230-area.js |
| revUndoable | 16107 | 12 | — | 0230-area.js |
| revRestore | 16119 | 7 | — | 0230-area.js |
| revOpen | 16127 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16146 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16147 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16149 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16154 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16166 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16169 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16184 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16218 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16225 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16233 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16254 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16264 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16268 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16323 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16325 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16463 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16490 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16573 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16719 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16751 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16764 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16780 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16781 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16783 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16795 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16808 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16815 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16819 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16830 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17036 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17053 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17218 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17236 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17239 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17263 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17283 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17290 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17315 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17328 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17394 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17507 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17542 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17555 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17585 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17607 | 1 | — | 0260-volume.js |
| shapeTo3d | 17609 | 7 | — | 0260-volume.js |
| buildVolume3d | 17616 | 143 | — | 0260-volume.js |
| volumeAuto | 17761 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17773 | 6 | — | 0260-volume.js |
| drawSphere | 17781 | 26 | — | 0260-volume.js |
| clearVolume | 17808 | 8 | — | 0260-volume.js |
| setVolumeShade | 17818 | 15 | — | 0260-volume.js |
| solidNow | 17841 | 7 | — | 0260-volume.js |
| showSolidValues | 17848 | 17 | — | 0260-volume.js |
| solidRefresh | 17866 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17871 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17878 | 30 | — | 0260-volume.js |
| volumeSetup | 17909 | 10 | — | 0260-volume.js |
| realRegion | 17929 | 10 | — | 0260-volume.js |
| findRealRegion | 17939 | 58 | — | 0260-volume.js |
| signChanges | 17998 | 9 | — | 0260-volume.js |
| polar | 18007 | 1 | — | 0260-volume.js |
| regionExpr | 18010 | 6 | — | 0260-volume.js |
| regionNumeric | 18018 | 10 | — | 0260-volume.js |
| regionDigits | 18029 | 1 | — | 0260-volume.js |
| regionExact | 18035 | 1 | — | 0260-volume.js |
| regionIntegral | 18038 | 9 | — | 0260-volume.js |
| aboutValue | 18048 | 1 | — | 0260-volume.js |
| computeVolume | 18051 | 32 | — | 0260-volume.js |
| encOffer | 18086 | 9 | — | 0260-volume.js |
| computeSurface | 18097 | 64 | — | 0260-volume.js |
| encD | 18184 | 1 | — | 0260-volume.js |
| encGrid | 18186 | 5 | — | 0260-volume.js |
| encParts | 18192 | 22 | — | 0260-volume.js |
| encEdge | 18216 | 14 | — | 0260-volume.js |
| nearSimples | 18231 | 12 | — | 0260-volume.js |
| nearSimple | 18243 | 1 | — | 0260-volume.js |
| shiftSq | 18245 | 1 | — | 0260-volume.js |
| encValues | 18247 | 1 | — | 0260-volume.js |
| encRound | 18249 | 39 | — | 0260-volume.js |
| encRect | 18290 | 33 | — | 0260-volume.js |
| encSum | 18325 | 28 | — | 0260-volume.js |
| encNumeric | 18355 | 6 | — | 0260-volume.js |
| encText | 18362 | 12 | — | 0260-volume.js |
| encExpr | 18376 | 13 | — | 0260-volume.js |
| encIntegral | 18391 | 20 | — | 0260-volume.js |
| encRegion | 18414 | 34 | — | 0260-volume.js |
| computeEnclosed | 18449 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18539 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18540 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18553 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18565 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18586 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18588 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18688 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18761 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18778 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18778 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18780 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18787 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18802 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18810 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18816 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18850 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18860 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18872 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18956 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18962 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18971 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19050 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19052 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19061 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19086 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19117 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19183 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19203 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19216 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19227 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19228 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19234 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19292 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19293 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19293 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19294 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19295 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19296 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19297 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19334 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19348 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19349 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19355 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19379 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19388 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19423 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19430 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19433 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19440 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19458 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19462 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19488 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19495 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19500 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19501 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19688 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19701 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19751 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19759 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19775 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19809 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19827 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19828 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19835 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19841 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19853 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19858 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19873 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19892 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19913 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19963 | 10 | — | 0290-3d-plot-1.js |
| labText | 19974 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19977 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19978 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19989 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20004 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20009 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20028 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20043 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20072 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20074 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20076 | 1 | — | 0290-3d-plot-1.js |
| digits | 20078 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20088 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20092 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20099 | 29 | — | 0290-3d-plot-1.js |
| digText | 20129 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20138 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20140 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20142 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20146 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20158 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20238 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20247 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20263 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20270 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20443 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20470 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20499 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20520 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20532 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20545 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20558 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20616 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20619 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20648 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20726 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20757 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20798 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20843 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20850 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20856 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20865 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20870 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20876 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20877 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20878 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20882 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20883 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20884 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20892 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20944 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20968 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21025 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21055 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21088 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21112 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21119 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21178 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21185 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21396 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21415 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21458 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21461 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21462 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21464 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21468 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21474 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21589 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21638 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21658 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21793 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21806 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21863 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21984 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22149 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22192 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22393 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22414 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22416 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22427 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22446 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22477 | 1 | — | 0310-3d-plot-3.js |
| pp | 22479 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22482 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22489 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22499 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22506 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22544 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22584 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22592 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22599 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22629 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22631 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22638 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22655 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22669 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22744 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22859 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22929 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22958 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23011 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23036 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23095 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23107 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23359 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23363 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24150 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24163 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24184 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24215 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24435 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24436 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24438 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24447 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24448 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24450 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24453 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24454 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24460 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24471 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24472 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24485 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24518 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24532 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24552 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24575 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24599 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24620 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24635 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24655 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24681 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24692 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24716 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24729 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24755 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25292 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25298 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25300 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25319 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25377 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25381 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25387 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25395 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25407 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25613 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25616 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25619 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25620 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25621 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25647 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25654 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25666 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25675 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25695 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25718 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25724 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25728 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25747 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25785 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25829 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25863 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25865 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25866 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25872 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25874 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25886 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25899 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25911 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25922 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25941 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25954 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25976 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25983 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25995 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26000 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26045 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26073 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26088 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26125 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26193 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26413 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26438 | 14 | — | 0380-user-definitions.js |
| noteNames | 26453 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26472 | 8 | — | 0380-user-definitions.js |
| noArgument | 26481 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26482 | 27 | — | 0380-user-definitions.js |
| renameDef | 26513 | 9 | — | 0380-user-definitions.js |
| defsNow | 26523 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26529 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26545 | 1 | — | 0380-user-definitions.js |
| openDefs | 26546 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26692 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26700 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26719 | 9 | — | 0390-exchange-rates.js |
| openRates | 26728 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26762 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26772 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26773 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26782 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26793 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26803 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26847 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26868 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26880 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26893 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26906 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26907 | 28 | — | 0400-history-search-selection.js |
| selKey | 26940 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26941 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26965 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26990 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26998 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27027 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27035 | 12 | — | 0400-history-search-selection.js |
| selMore | 27047 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27120 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27125 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27137 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27138 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27154 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27163 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27189 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27215 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27229 | 7 | — | 0410-memory-keys.js |
| showMemory | 27236 | 10 | — | 0410-memory-keys.js |
| memOp | 27252 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27270 | 3 | — | 0410-memory-keys.js |
| memAdd | 27275 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27343 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27357 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27362 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27379 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27389 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27395 | 5 | — | 0420-what-is-new.js |
| closeNews | 27402 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27403 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27459 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27482 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27483 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27486 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27497 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27499 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27528 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27538 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27543 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27552 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27602 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27604 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27620 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27629 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27638 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27656 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27678 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27696 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27705 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27722 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27725 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27731 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27740 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27750 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27761 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27785 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27806 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27807 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27821 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27827 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27833 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27848 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27952 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27959 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27987 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27993 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28002 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28009 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28016 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28018 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28024 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28029 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28034 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28035 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28036 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28045 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28050 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28061 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28068 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28092 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28095 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28112 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28143 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28150 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28153 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28156 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28160 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28171 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28190 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28409 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28427 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28429 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28437 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28440 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28449 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28456 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28463 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28491 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28492 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28496 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28508 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28522 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28584 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28617 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28705 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28718 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28751 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28815 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28817 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28855 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28862 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28864 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28865 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28867 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28867 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28869 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28871 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28874 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28878 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28880 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28881 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28882 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28884 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28886 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28899 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28903 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28904 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28908 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28967 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28977 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28987 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29085 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29159 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29208 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29282 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29322 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29328 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29386 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29393 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29395 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29415 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29416 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29417 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29419 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29422 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29423 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29469 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29484 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29488 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29494 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29500 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29546 | 1 | — | 0450-conversion.js |
| fuelFrom | 29547 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29550 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29569 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29571 | 5 | — | 0460-statistics-1.js |
| statNum | 29577 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29592 | 5 | — | 0460-statistics-1.js |
| statVal | 29601 | 4 | — | 0460-statistics-1.js |
| statPlain | 29613 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29624 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29636 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29648 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29661 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29668 | 4 | — | 0460-statistics-1.js |
| statMedian | 29678 | 1 | — | 0460-statistics-1.js |
| statSum | 29682 | 5 | — | 0460-statistics-1.js |
| statOne | 29688 | 17 | — | 0460-statistics-1.js |
| allSame | 29708 | 1 | — | 0460-statistics-1.js |
| statLine | 29711 | 17 | — | 0460-statistics-1.js |
| statR2 | 29730 | 10 | — | 0460-statistics-1.js |
| statModels | 29741 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29858 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29871 | 21 | — | 0460-statistics-1.js |
| slipKey | 29920 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29922 | 155 | — | 0460-statistics-1.js |
| importDecode | 30092 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30109 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30130 | 7 | — | 0460-statistics-1.js |
| importParse | 30138 | 33 | — | 0460-statistics-1.js |
| importFailText | 30171 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30182 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30197 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30272 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30296 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30302 | 2 | — | 0460-statistics-1.js |
| noteWord | 30306 | 1 | — | 0460-statistics-1.js |
| noteUses | 30308 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30322 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30996 | 9 | — | 0460-statistics-1.js |
| DISTS | 31006 | 7 | — | 0460-statistics-1.js |
| distCheck | 31015 | 7 | — | 0460-statistics-1.js |
| distPdf | 31023 | 14 | — | 0460-statistics-1.js |
| distMoments | 31058 | 7 | — | 0470-statistics-2.js |
| distRange | 31065 | 8 | — | 0470-statistics-2.js |
| distExpr | 31079 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31096 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31139 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31167 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31183 | 8 | — | 0470-statistics-2.js |
| tickNum | 31191 | 1 | — | 0470-statistics-2.js |
| binStep | 31195 | 10 | — | 0470-statistics-2.js |
| statPoly | 31206 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31227 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31229 | 1 | — | 0470-statistics-2.js |
| statsNow | 31235 | 1 | — | 0470-statistics-2.js |
| statsWith | 31242 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31254 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31277 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31291 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32033 | 5 | — | 0470-statistics-2.js |
| convertPane | 32040 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32047 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32471 | 1 | — | 0480-tools-1.js |
| toolMatches | 32472 | 6 | — | 0480-tools-1.js |
| toolTexts | 32483 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32496 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32505 | 4 | — | 0480-tools-1.js |
| toolMoment | 32514 | 1 | — | 0480-tools-1.js |
| toolCopy | 32515 | 1 | — | 0480-tools-1.js |
| toolKeep | 32516 | 1 | — | 0480-tools-1.js |
| toolMemo | 32518 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32519 | 1 | — | 0480-tools-1.js |
| itApi | 32520 | 8 | — | 0480-tools-1.js |
| loadCAD | 32529 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32535 | 4 | — | 0480-tools-1.js |
| cadApi | 32539 | 12 | — | 0480-tools-1.js |
| openCAD | 32551 | 4 | — | 0480-tools-1.js |
| pickCad | 32557 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32582 | 8 | — | 0480-tools-1.js |
| cadArrived | 32590 | 26 | — | 0480-tools-1.js |
| loadAR | 32617 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32620 | 4 | — | 0480-tools-1.js |
| arApi | 32626 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32633 | 3 | — | 0480-tools-1.js |
| loadTech | 32639 | 4 | — | 0480-tools-1.js |
| jsonOf | 32643 | 1 | — | 0480-tools-1.js |
| techApi | 32644 | 23 | — | 0480-tools-1.js |
| openTech | 32667 | 3 | — | 0480-tools-1.js |
| openToolLine | 32671 | 1 | — | 0480-tools-1.js |
| itKindOf | 32676 | 15 | — | 0480-tools-1.js |
| itWork | 32691 | 4 | — | 0480-tools-1.js |
| itPreview | 32696 | 8 | — | 0480-tools-1.js |
| itCommit | 32705 | 11 | — | 0480-tools-1.js |
| updateItBand | 32719 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32735 | 3 | — | 0480-tools-1.js |
| useTool | 32738 | 11 | — | 0480-tools-1.js |
| toolRow | 32749 | 5 | — | 0480-tools-1.js |
| openTools | 32754 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32820 | 2 | — | 0480-tools-1.js |
| PV | 32823 | 23 | — | 0480-tools-1.js |
| PHYS | 32848 | 144 | — | 0480-tools-1.js |
| sigDigits | 32993 | 8 | — | 0480-tools-1.js |
| sigRound | 33003 | 13 | — | 0480-tools-1.js |
| unitShow | 33017 | 1 | — | 0480-tools-1.js |
| supNum | 33018 | 1 | — | 0480-tools-1.js |
| unitDim | 33021 | 8 | — | 0480-tools-1.js |
| closedExpr | 33032 | 1 | — | 0480-tools-1.js |
| physValue | 33033 | 16 | — | 0480-tools-1.js |
| physParse | 33050 | 6 | — | 0480-tools-1.js |
| physSolve | 33057 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33099 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33294 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33295 | 1 | — | 0480-tools-1.js |
| prRng | 33298 | 5 | — | 0480-tools-1.js |
| prGcd | 33303 | 1 | — | 0480-tools-1.js |
| prQ | 33304 | 1 | — | 0480-tools-1.js |
| prQtext | 33305 | 1 | — | 0480-tools-1.js |
| prPoly | 33308 | 9 | — | 0480-tools-1.js |
| prMake | 33318 | 75 | — | 0480-tools-1.js |
| prSteps | 33394 | 1 | — | 0480-tools-1.js |
| prAsk | 33395 | 6 | — | 0480-tools-1.js |
| prAnswer | 33402 | 8 | — | 0480-tools-1.js |
| prParts | 33411 | 7 | — | 0480-tools-1.js |
| prJudge | 33419 | 23 | — | 0480-tools-1.js |
| prHint | 33443 | 11 | — | 0480-tools-1.js |
| prRedo | 33454 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33455 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33456 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33460 | 2 | — | 0480-tools-1.js |
| prIsIT | 33462 | 1 | — | 0480-tools-1.js |
| prSub | 33463 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33464 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33465 | 76 | — | 0480-tools-1.js |
| prAskIT | 33541 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33567 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33579 | 18 | — | 0480-tools-1.js |
| prHintIT | 33598 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33626 | 32 | — | 0480-tools-1.js |
| itGoName | 33774 | 6 | — | 0490-tools-2.js |
| itGo | 33780 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33785 | 23 | — | 0490-tools-2.js |
| openITIndex | 33808 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33822 | 13 | — | 0490-tools-2.js |
| prPrint | 33835 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33845 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33955 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34039 | 1 | — | 0490-tools-2.js |
| cardOf | 34048 | 1 | — | 0490-tools-2.js |
| levelName | 34049 | 1 | — | 0490-tools-2.js |
| openLearn | 34050 | 30 | — | 0490-tools-2.js |
| cardGraph | 34081 | 37 | — | 0490-tools-2.js |
| cardExample | 34122 | 18 | — | 0490-tools-2.js |
| cardSection | 34140 | 1 | — | 0490-tools-2.js |
| symLearned | 34157 | 1 | — | 0490-tools-2.js |
| symDictInto | 34158 | 26 | — | 0490-tools-2.js |
| symExample | 34188 | 7 | — | 0490-tools-2.js |
| symSlider | 34196 | 28 | — | 0490-tools-2.js |
| openSymCard | 34225 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34252 | 33 | — | 0490-tools-2.js |
| openCard | 34286 | 34 | — | 0490-tools-2.js |
| autoArgs | 34321 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34331 | 27 | — | 0490-tools-2.js |
| keyWhere | 34362 | 8 | — | 0490-tools-2.js |
| howShown | 34370 | 1 | — | 0490-tools-2.js |
| howGo | 34371 | 1 | — | 0490-tools-2.js |
| howRow | 34372 | 9 | — | 0490-tools-2.js |
| cardForLine | 34382 | 24 | — | 0490-tools-2.js |
| cardKeys | 34407 | 1 | — | 0490-tools-2.js |
| cardHow | 34412 | 7 | — | 0490-tools-2.js |
| lsE | 34420 | 1 | — | 0490-tools-2.js |
| lsS | 34421 | 1 | — | 0490-tools-2.js |
| ownText | 34423 | 1 | — | 0490-tools-2.js |
| lessonFill | 34434 | 10 | — | 0490-tools-2.js |
| prHow | 34446 | 1 | — | 0490-tools-2.js |
| unitSheet | 34449 | 10 | — | 0490-tools-2.js |
| newestLine | 34462 | 1 | — | 0490-tools-2.js |
| openToolId | 34463 | 1 | — | 0490-tools-2.js |
| open3dTry | 34464 | 7 | — | 0490-tools-2.js |
| needLine | 34471 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34472 | 36 | — | 0490-tools-2.js |
| openAppCard | 34508 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34527 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34532 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34540 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34552 | 8 | — | 0500-lists.js |
| openLists | 34560 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34570 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34637 | 2 | — | 0510-result-actions.js |
| copyActs | 34639 | 1 | — | 0510-result-actions.js |
| valueSheet | 34640 | 6 | — | 0510-result-actions.js |
| resultSheet | 34654 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34667 | 7 | — | 0510-result-actions.js |
| keepResult | 34681 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34855 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35063 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35105 | 1 | — | 0520-settings.js |
| updateChips | 35106 | 12 | — | 0520-settings.js |
| fitBar | 35126 | 6 | — | 0520-settings.js |
| fitEntry | 35146 | 15 | — | 0520-settings.js |
| fieldInSight | 35162 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35172 | 10 | — | 0520-settings.js |
| precisionOther | 35183 | 6 | — | 0520-settings.js |
| cycle | 35189 | 7 | — | 0520-settings.js |
| quickNow | 35200 | 1 | — | 0520-settings.js |
| quickSheet | 35201 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35223 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35245 | 5 | — | 0530-about.js |
| shareApp | 35251 | 6 | — | 0530-about.js |
| sendFeedback | 35259 | 9 | — | 0530-about.js |
| openAbout | 35268 | 51 | — | 0530-about.js |
| loadLicenses | 35320 | 10 | — | 0530-about.js |
| openLicenses | 35330 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35360 | 1 | — | 0540-pro.js |
| proPrompt | 35366 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35403 | 5 | — | 0540-pro.js |
| openTerms | 35411 | 1 | — | 0540-pro.js |
| cautionLine | 35417 | 4 | — | 0540-pro.js |
| joinSentences | 35422 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35427 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35439 | 1 | — | 0540-pro.js |
| PRO_LINE | 35441 | 24 | — | 0540-pro.js |
| PRO_INFO | 35466 | 32 | — | 0540-pro.js |
| proFeatures | 35502 | 7 | — | 0540-pro.js |
| proIco | 35532 | 6 | — | 0540-pro.js |
| freeFeatures | 35539 | 6 | — | 0540-pro.js |
| openPro | 35545 | 7 | — | 0540-pro.js |
| proStrip | 35556 | 18 | — | 0540-pro.js |
| fillPro | 35574 | 78 | — | 0540-pro.js |
| buyPro | 35652 | 4 | — | 0540-pro.js |
| restorePro | 35656 | 5 | — | 0540-pro.js |
| proChanged | 35662 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35678 | 30 | — | 0550-export.js |
| plainNumber | 35713 | 4 | — | 0550-export.js |
| clearHistImport | 35725 | 4 | histImport | 0550-export.js |
| importHistory | 35729 | 6 | histImport | 0550-export.js |
| csvContext | 35750 | 6 | — | 0550-export.js |
| readContext | 35756 | 13 | — | 0550-export.js |
| mapSnapshot | 35769 | 1 | — | 0550-export.js |
| fitFormOk | 35774 | 1 | — | 0550-export.js |
| histArith | 35775 | 1 | — | 0550-export.js |
| histValueOk | 35776 | 1 | — | 0550-export.js |
| saysExact | 35779 | 1 | — | 0550-export.js |
| keptValueOk | 35780 | 1 | — | 0550-export.js |
| histDec | 35788 | 1 | — | 0550-export.js |
| histKindCell | 35796 | 1 | — | 0550-export.js |
| histValueCell | 35804 | 1 | — | 0550-export.js |
| histSolFits | 35807 | 9 | — | 0550-export.js |
| histValueFits | 35819 | 21 | — | 0550-export.js |
| histToolFromFile | 35844 | 15 | — | 0550-export.js |
| exprForm | 35863 | 1 | — | 0550-export.js |
| histKeyExpr | 35864 | 1 | — | 0550-export.js |
| histFromComma | 35866 | 7 | — | 0550-export.js |
| histFromFile | 35877 | 6 | — | 0550-export.js |
| histExprFromFile | 35886 | 4 | — | 0550-export.js |
| histMinute | 35892 | 1 | — | 0550-export.js |
| histFileSame | 35905 | 23 | — | 0550-export.js |
| histAnswerKey | 35931 | 6 | — | 0550-export.js |
| histSameLine | 35940 | 2 | — | 0550-export.js |
| renumberRead | 35946 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35961 | 6 | — | 0550-export.js |
| parseHistoryFile | 35968 | 94 | — | 0550-export.js |
| histCsvKey | 36087 | 1 | — | 0550-export.js |
| readHistoryFile | 36096 | 85 | histPinned | 0550-export.js |
| historyFileText | 36185 | 1 | — | 0550-export.js |
| exportHistory | 36188 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36219 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36224 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36232 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36242 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36248 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36257 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36275 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36305 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36328 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36335 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36371 | 7 | — | 0570-back-pause.js |
| resetKeys | 36382 | 5 | — | 0570-back-pause.js |
| resetSheet | 36387 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36412 | 12 | — | 0570-back-pause.js |
| undoReady | 36426 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36430 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36432 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36435 | 7 | — | 0570-back-pause.js |
| resetAll | 36442 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36472 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36481 | 23 | — | 0570-back-pause.js |
| defsOf | 36504 | 1 | — | 0570-back-pause.js |
| namesGone | 36506 | 10 | — | 0570-back-pause.js |
| putBackLater | 36519 | 7 | — | 0570-back-pause.js |
| lostSheet | 36528 | 10 | — | 0570-back-pause.js |
| resetUndo | 36538 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36599 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36608 | 4 | — | 0570-back-pause.js |
| plainObj | 36612 | 1 | — | 0570-back-pause.js |
| keptInner | 36614 | 1 | — | 0570-back-pause.js |
| nameOk | 36616 | 1 | — | 0570-back-pause.js |
| textOk | 36617 | 1 | — | 0570-back-pause.js |
| defVarOk | 36618 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36619 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36622 | 2 | — | 0570-back-pause.js |
| backupValue | 36625 | 57 | — | 0570-back-pause.js |
| backupCheck | 36685 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36734 | 4 | — | 0570-back-pause.js |
| utf8Size | 36759 | 10 | — | 0570-back-pause.js |
| megabytes | 36769 | 1 | — | 0570-back-pause.js |
| groupedInt | 36770 | 1 | — | 0570-back-pause.js |
| backupOver | 36772 | 35 | — | 0570-back-pause.js |
| backupData | 36808 | 24 | — | 0570-back-pause.js |
| backupExport | 36832 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36869 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36883 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36901 | 13 | — | 0570-back-pause.js |
| backupArrived | 36915 | 7 | — | 0570-back-pause.js |
| backupSheet | 36923 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36953 | 1 | — | 0570-back-pause.js |
| defineEach | 36955 | 13 | — | 0570-back-pause.js |
| backupApply | 36968 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37019 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37020 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37053 | 3 | — | 0580-boot.js |
| activeSkin | 37056 | 1 | — | 0580-boot.js |
| skinFace | 37058 | 6 | — | 0580-boot.js |
| openSettingAt | 37065 | 8 | — | 0580-boot.js |
| openThemes | 37074 | 5 | — | 0580-boot.js |
| closeSkinTip | 37084 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37085 | 21 | skinTip | 0580-boot.js |
| tellBars | 37109 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37119 | 7 | — | 0580-boot.js |
| addKeyHint | 37127 | 4 | — | 0580-boot.js |
| syncKeyHints | 37131 | 6 | — | 0580-boot.js |
| fitKeyHints | 37139 | 13 | — | 0580-boot.js |
| applyTheme | 37153 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37184 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37208 | 19 | — | 0580-boot.js |
| chooseLanguage | 37230 | 5 | — | 0580-boot.js |
| langAutoLabel | 37236 | 5 | — | 0580-boot.js |
| langAutoNote | 37241 | 1 | — | 0580-boot.js |
| setLanguage | 37242 | 25 | — | 0580-boot.js |
| boot | 37291 | 29 | — | 0580-boot.js |
| startupMark | 37325 | 8 | — | 0580-boot.js |
| startEngine | 37333 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
