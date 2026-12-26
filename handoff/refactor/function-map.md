# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,902、ページの関数の一番上の関数 1,776、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24520 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32605 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31616 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25937 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5669 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24264 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33497 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27386 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29419 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14603 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36340 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17966 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26596 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23349 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9611 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20655 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34635 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22342 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21427 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18189 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23141 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12044 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31214 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27758 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18753 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34332 | 146 | tools | 0480-tools-1.js |
| revShells | 17445 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17709 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4992 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15307 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12213 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1845 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2840 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29656 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1667 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11353 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1852 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2345 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27939 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8727 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2807 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28052 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31488 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1849 | 57 | 2 | keepLine, releaseKept |
| histSel | 1827 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1854 | 8 | 2 | liveCell, liveCellOff |
| page | 2136 | 7 | 2 | setPage, settingsChanged |
| sugData | 13355 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1829 | 5 | 2 | memAdd, memOp |
| backupTip | 38529 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1827 | 4 | 2 | closeNews, showNews |
| fromBand | 1855 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5598 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5598 | 3 | 2 | commit, commitWork |
| skinTip | 38594 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1827 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1854 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1925 | 2 | 2 | autoFold, foldKeys |
| refitT | 838 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 919 | 1 | 2 | openSettings, saveSettings |
| livePending | 1853 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5598 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12702 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13355 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37232 | 1 | 2 | clearHistImport, importHistory |
| S | 887 | 81 | 1 | openSettings |
| NF | 951 | 46 | 1 | applyNumFmt |
| commaMode | 951 | 30 | 1 | applyNumFmt |
| engineReady | 3553 | 11 | 1 | startEngine |
| ansNos | 1685 | 10 | 1 | setAnsNos |
| PRO | 1230 | 6 | 1 | proChanged |
| keysFolded | 2389 | 6 | 1 | foldKeys |
| rpnKeys | 2300 | 5 | 1 | buildKeypad |
| dualKeys | 2345 | 5 | 1 | applyDualKeys |
| histTouching | 1868 | 4 | 1 | histTouchEnd |
| digitsSeen | 28841 | 4 | 1 | digitsMark |
| histReveal | 1858 | 3 | 1 | revealHistLine |
| pinch | 1985 | 3 | 1 | bindPinch |
| engineName | 36746 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1853 | 2 | 1 | showPreview |
| progEl | 2517 | 2 | 1 | progBand |
| rpnEl | 2717 | 2 | 1 | rpnPaint |
| previewTimer | 3553 | 2 | 1 | exprChanged |
| busyTimer | 5598 | 2 | 1 | commitWork |
| flashTimer | 5963 | 2 | 1 | flashRecorded |
| iRad | 15713 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 583 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 816 | 1 | — | 0040-settings.js |
| clampText | 817 | 1 | — | 0040-settings.js |
| textFactor | 818 | 1 | — | 0040-settings.js |
| textScale | 819 | 1 | — | 0040-settings.js |
| histScale | 820 | 1 | — | 0040-settings.js |
| wrapMode | 828 | 1 | — | 0040-settings.js |
| wrapChars | 829 | 1 | — | 0040-settings.js |
| applyWrap | 830 | 5 | — | 0040-settings.js |
| applyTextSize | 839 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 855 | 5 | refitT | 0040-settings.js |
| setTextFactor | 862 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 933 | 4 | — | 0050-number-format.js |
| localeFormat | 940 | 11 | — | 0050-number-format.js |
| groupLike | 958 | 14 | — | 0050-number-format.js |
| applyNumFmt | 973 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1005 | 14 | — | 0050-number-format.js |
| isDigit | 1019 | 1 | — | 0050-number-format.js |
| ungroupDots | 1025 | 5 | — | 0050-number-format.js |
| unApart | 1033 | 1 | — | 0050-number-format.js |
| toInternal | 1034 | 12 | — | 0050-number-format.js |
| basedPoint | 1047 | 1 | — | 0050-number-format.js |
| toDisplay | 1052 | 1 | — | 0050-number-format.js |
| answerDisplay | 1054 | 1 | — | 0050-number-format.js |
| withSigns | 1055 | 7 | — | 0050-number-format.js |
| displayed | 1062 | 8 | — | 0050-number-format.js |
| mathSource | 1087 | 13 | — | 0050-number-format.js |
| commaMath | 1101 | 17 | — | 0050-number-format.js |
| decSign | 1119 | 1 | — | 0050-number-format.js |
| digitSpaces | 1131 | 27 | — | 0050-number-format.js |
| groupedRun | 1161 | 11 | — | 0050-number-format.js |
| barsProblem | 1175 | 5 | — | 0050-number-format.js |
| formatProblem | 1181 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1231 | 8 | — | 0060-pro.js |
| proOffered | 1239 | 1 | — | 0060-pro.js |
| hasPro | 1240 | 1 | — | 0060-pro.js |
| proGate | 1311 | 6 | — | 0060-pro.js |
| maxPrecision | 1317 | 1 | — | 0060-pro.js |
| try3dLeft | 1327 | 4 | — | 0060-pro.js |
| can3d | 1331 | 1 | — | 0060-pro.js |
| may3d | 1333 | 1 | — | 0060-pro.js |
| open3dOk | 1335 | 6 | — | 0060-pro.js |
| startTry3d | 1341 | 6 | — | 0060-pro.js |
| endTry3d | 1348 | 7 | — | 0060-pro.js |
| showTry3d | 1355 | 1 | — | 0060-pro.js |
| trycadLeft | 1360 | 1 | — | 0060-pro.js |
| trycadMark | 1364 | 1 | — | 0060-pro.js |
| trycadWasOn | 1365 | 1 | — | 0060-pro.js |
| cadOk | 1366 | 12 | — | 0060-pro.js |
| endTrycad | 1378 | 6 | — | 0060-pro.js |
| left3d | 1386 | 6 | — | 0060-pro.js |
| reviewApi | 1416 | 4 | — | 0060-pro.js |
| reviewRec | 1420 | 1 | — | 0060-pro.js |
| installTime | 1428 | 6 | — | 0060-pro.js |
| reviewWhy | 1435 | 22 | — | 0060-pro.js |
| reviewMoment | 1458 | 6 | — | 0060-pro.js |
| askReview | 1464 | 6 | — | 0060-pro.js |
| reviewNote | 1470 | 1 | — | 0060-pro.js |
| noteUse | 1476 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1481 | 9 | — | 0060-pro.js |
| reviewDone | 1491 | 7 | — | 0060-pro.js |
| decimalsOnly | 1505 | 1 | — | 0060-pro.js |
| optsFor | 1506 | 4 | — | 0060-pro.js |
| addNotes | 1513 | 4 | — | 0060-pro.js |
| exactBeside | 1520 | 4 | — | 0060-pro.js |
| plainerForms | 1524 | 18 | — | 0060-pro.js |
| engineOpts | 1542 | 7 | — | 0060-pro.js |
| timeLimit | 1572 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1590 | 14 | — | 0070-history.js |
| histLineCheck | 1632 | 16 | — | 0070-history.js |
| validAnsNo | 1648 | 1 | — | 0070-history.js |
| histNoOf | 1666 | 1 | — | 0070-history.js |
| numberLines | 1669 | 6 | histNo | 0070-history.js |
| ansSkip | 1684 | 1 | — | 0070-history.js |
| setAnsNos | 1693 | 4 | ansNos | 0070-history.js |
| ansOf | 1699 | 13 | — | 0070-history.js |
| ansFollowHistory | 1714 | 9 | — | 0070-history.js |
| ansOfNow | 1724 | 7 | — | 0070-history.js |
| keepAsAns | 1733 | 15 | — | 0070-history.js |
| ansAgain | 1748 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1771 | 6 | — | 0070-history.js |
| ansNowAt | 1778 | 6 | — | 0070-history.js |
| toAsk | 1799 | 1 | — | 0070-history.js |
| askUses | 1800 | 16 | — | 0070-history.js |
| saveHistoryNow | 1817 | 1 | — | 0070-history.js |
| trimHistory | 1820 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1879 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1885 | 1 | — | 0080-elements-1.js |
| histUser | 1886 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1887 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1913 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1928 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1939 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1961 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1967 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1986 | 1 | — | 0080-elements-1.js |
| pinchApply | 1989 | 9 | — | 0080-elements-1.js |
| freezeLong | 2002 | 9 | — | 0080-elements-1.js |
| thawLong | 2011 | 1 | — | 0080-elements-1.js |
| bindPinch | 2012 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2122 | 1 | — | 0080-elements-1.js |
| makeKey | 2161 | 46 | — | 0080-elements-1.js |
| bindPress | 2210 | 25 | — | 0080-elements-1.js |
| openVarPop | 2238 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2250 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2256 | 1 | — | 0080-elements-1.js |
| symPage | 2260 | 23 | — | 0080-elements-1.js |
| symFields | 2284 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2301 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2347 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2370 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2371 | 12 | — | 0080-elements-1.js |
| foldKeys | 2390 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2406 | 35 | — | 0080-elements-1.js |
| setPage | 2441 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2454 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2467 | 9 | — | 0080-elements-1.js |
| progOn | 2487 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2488 | 4 | — | 0080-elements-1.js |
| progType | 2493 | 7 | — | 0080-elements-1.js |
| progInt | 2501 | 5 | — | 0080-elements-1.js |
| progParts | 2506 | 11 | — | 0080-elements-1.js |
| progBand | 2518 | 10 | progEl | 0080-elements-1.js |
| progSave | 2528 | 1 | — | 0080-elements-1.js |
| rpnClean | 2544 | 10 | — | 0080-elements-1.js |
| rpnItem | 2555 | 8 | — | 0080-elements-1.js |
| rpnLine | 2564 | 1 | — | 0080-elements-1.js |
| rpnFill | 2566 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2573 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2580 | 1 | — | 0080-elements-1.js |
| rpnSave | 2582 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2583 | 1 | — | 0080-elements-1.js |
| rpnKey | 2587 | 7 | — | 0080-elements-1.js |
| rpnArg | 2597 | 14 | — | 0080-elements-1.js |
| rpnWork | 2614 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2624 | 1 | — | 0080-elements-1.js |
| rpnTake | 2625 | 16 | — | 0080-elements-1.js |
| rpnOp | 2641 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2666 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2677 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2688 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2694 | 7 | — | 0080-elements-1.js |
| rpnShown | 2705 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2718 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2747 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2750 | 6 | — | 0080-elements-1.js |
| progRefresh | 2757 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2762 | 37 | — | 0080-elements-1.js |
| offerUndo | 2808 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2813 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2831 | 6 | — | 0080-elements-1.js |
| nfOpts | 2841 | 1 | — | 0080-elements-1.js |
| tgt | 2845 | 1 | — | 0080-elements-1.js |
| boxed | 2845 | 1 | — | 0080-elements-1.js |
| targetChanged | 2848 | 1 | — | 0080-elements-1.js |
| boxSelected | 2850 | 1 | — | 0080-elements-1.js |
| insert | 2853 | 34 | — | 0080-elements-1.js |
| naturalKey | 2892 | 17 | — | 0080-elements-1.js |
| naturalMove | 2911 | 11 | — | 0080-elements-1.js |
| mlOn | 2930 | 1 | — | 0080-elements-1.js |
| mlSetup | 2941 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2972 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2974 | 1 | — | 0080-elements-1.js |
| mlFromField | 2978 | 22 | — | 0080-elements-1.js |
| mlPlain | 3000 | 5 | — | 0080-elements-1.js |
| mlChanged | 3007 | 9 | — | 0080-elements-1.js |
| mlText | 3016 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3017 | 2 | — | 0080-elements-1.js |
| mlWords | 3020 | 5 | — | 0080-elements-1.js |
| mlInsert | 3026 | 14 | — | 0080-elements-1.js |
| mlAction | 3041 | 8 | — | 0080-elements-1.js |
| action | 3049 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3139 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3258 | 14 | — | 0080-elements-1.js |
| autosize | 3272 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3294 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3301 | 15 | — | 0080-elements-1.js |
| revealX | 3316 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3339 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3374 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3375 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3411 | 1 | — | 0086-key-modes.js |
| kmParen | 3413 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3419 | 5 | — | 0086-key-modes.js |
| kmBuild | 3424 | 12 | — | 0086-key-modes.js |
| kmTitle | 3436 | 1 | — | 0086-key-modes.js |
| kmChoose | 3437 | 5 | — | 0086-key-modes.js |
| kmSet | 3442 | 4 | — | 0086-key-modes.js |
| kmSync | 3447 | 22 | — | 0086-key-modes.js |
| kmLeave | 3470 | 1 | — | 0086-key-modes.js |
| focusExpr | 3471 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3485 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3504 | 9 | — | 0090-elements-2.js |
| givenExpr | 3520 | 23 | — | 0090-elements-2.js |
| normalizeField | 3543 | 7 | — | 0090-elements-2.js |
| noteField | 3560 | 9 | — | 0090-elements-2.js |
| stepField | 3569 | 13 | — | 0090-elements-2.js |
| syncTyping | 3584 | 1 | — | 0090-elements-2.js |
| exprChanged | 3585 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3606 | 1 | — | 0090-elements-2.js |
| asRead | 3607 | 1 | — | 0090-elements-2.js |
| treeProblem | 3609 | 23 | — | 0090-elements-2.js |
| isOpen | 3633 | 1 | — | 0090-elements-2.js |
| updateMathView | 3637 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3670 | 9 | — | 0090-elements-2.js |
| mathMarks | 3682 | 9 | — | 0090-elements-2.js |
| naturalSource | 3695 | 8 | — | 0090-elements-2.js |
| revealAt | 3703 | 10 | — | 0090-elements-2.js |
| revealIn | 3714 | 5 | — | 0090-elements-2.js |
| inputNotes | 3764 | 72 | — | 0090-elements-2.js |
| withNotes | 3838 | 10 | — | 0090-elements-2.js |
| previewFor | 3850 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3875 | 9 | — | 0090-elements-2.js |
| previewRefs | 3887 | 9 | — | 0090-elements-2.js |
| runPreview | 3896 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3935 | 17 | — | 0090-elements-2.js |
| resultOf | 3954 | 1 | — | 0090-elements-2.js |
| shownText | 3955 | 6 | — | 0090-elements-2.js |
| displayResult | 3961 | 7 | — | 0090-elements-2.js |
| copyResultText | 3970 | 5 | — | 0090-elements-2.js |
| latexOf | 3978 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4012 | 20 | — | 0090-elements-2.js |
| ungroupText | 4034 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4040 | 4 | — | 0090-elements-2.js |
| resultText | 4044 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4055 | 40 | — | 0090-elements-2.js |
| supText | 4108 | 1 | — | 0090-elements-2.js |
| topApprox | 4110 | 13 | — | 0090-elements-2.js |
| answerWords | 4126 | 6 | — | 0090-elements-2.js |
| resultLines | 4133 | 7 | — | 0090-elements-2.js |
| hasUnits | 4141 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4147 | 7 | — | 0090-elements-2.js |
| numberNodes | 4157 | 41 | — | 0090-elements-2.js |
| plainInto | 4199 | 14 | — | 0090-elements-2.js |
| groupText | 4219 | 14 | — | 0090-elements-2.js |
| mathWords | 4237 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4301 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4332 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4369 | 7 | — | 0090-elements-2.js |
| showResult | 4376 | 20 | — | 0090-elements-2.js |
| showReply | 4396 | 1 | — | 0090-elements-2.js |
| fitLines | 4399 | 33 | — | 0090-elements-2.js |
| isMathWord | 4435 | 1 | — | 0090-elements-2.js |
| mathResult | 4438 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4649 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4650 | 6 | — | 0090-elements-2.js |
| argName | 4736 | 8 | — | 0090-elements-2.js |
| argNames | 4744 | 1 | — | 0090-elements-2.js |
| kindText | 4745 | 7 | — | 0090-elements-2.js |
| localMessage | 4754 | 16 | — | 0090-elements-2.js |
| sayable | 4778 | 1 | — | 0090-elements-2.js |
| POLE | 4779 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4780 | 1 | — | 0090-elements-2.js |
| typedCall | 4782 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4786 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4797 | 1 | — | 0100-giac-1.js |
| casKind | 4801 | 4 | — | 0100-giac-1.js |
| lateReply | 4805 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4807 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4820 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4821 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4831 | 7 | — | 0100-giac-1.js |
| casHint | 4839 | 13 | — | 0100-giac-1.js |
| casLoad | 4855 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4859 | 9 | — | 0100-giac-1.js |
| casFailText | 4870 | 1 | — | 0100-giac-1.js |
| casPlain | 4877 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4878 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4883 | 6 | — | 0100-giac-1.js |
| casChecks | 4892 | 1 | — | 0100-giac-1.js |
| casSame | 4893 | 1 | — | 0100-giac-1.js |
| casClose | 4893 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4894 | 1 | — | 0100-giac-1.js |
| casCheck | 4894 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4901 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4931 | 21 | — | 0100-giac-1.js |
| casAngled | 4957 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4963 | 16 | — | 0100-giac-1.js |
| casSigned | 4982 | 9 | — | 0100-giac-1.js |
| casTry | 4992 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5140 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5163 | 64 | — | 0100-giac-1.js |
| whyNone | 5228 | 6 | — | 0100-giac-1.js |
| topArgs | 5235 | 10 | — | 0100-giac-1.js |
| orderNote | 5247 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5250 | 1 | — | 0100-giac-1.js |
| engineForm | 5251 | 1 | — | 0100-giac-1.js |
| exactAgain | 5262 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5273 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5311 | 15 | — | 0100-giac-1.js |
| quantityName | 5326 | 1 | — | 0100-giac-1.js |
| dimText | 5328 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5340 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5350 | 11 | — | 0100-giac-1.js |
| targetOf | 5361 | 17 | — | 0100-giac-1.js |
| dimSum | 5379 | 1 | — | 0100-giac-1.js |
| powersOf | 5380 | 1 | — | 0100-giac-1.js |
| sourceOf | 5382 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5401 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5402 | 1 | — | 0100-giac-1.js |
| otherKind | 5403 | 1 | — | 0100-giac-1.js |
| nearKind | 5406 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5451 | 25 | — | 0100-giac-1.js |
| showPreview | 5484 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5496 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5497 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5498 | 36 | — | 0100-giac-1.js |
| inchHint | 5537 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5551 | 1 | — | 0100-giac-1.js |
| symbolNote | 5554 | 21 | — | 0100-giac-1.js |
| inNote | 5576 | 4 | — | 0100-giac-1.js |
| inchNote | 5580 | 10 | — | 0100-giac-1.js |
| cutMessage | 5591 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5613 | 1 | — | 0100-giac-1.js |
| fieldStep | 5614 | 1 | — | 0100-giac-1.js |
| later | 5615 | 1 | — | 0100-giac-1.js |
| waits | 5616 | 1 | — | 0100-giac-1.js |
| commit | 5637 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5656 | 7 | — | 0100-giac-1.js |
| exactCame | 5666 | 3 | — | 0100-giac-1.js |
| commitWork | 5669 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5955 | 1 | — | 0100-giac-1.js |
| keptStale | 5956 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5960 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5964 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5974 | 12 | — | 0100-giac-1.js |
| keepLine | 5986 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6027 | 20 | — | 0100-giac-1.js |
| releaseKept | 6049 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6081 | 1 | — | 0100-giac-1.js |
| keptCut | 6088 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6139 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6164 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6196 | 16 | — | 0100-giac-1.js |
| definitionMade | 6212 | 27 | — | 0100-giac-1.js |
| setInput | 6239 | 12 | — | 0100-giac-1.js |
| hasAns | 6257 | 1 | — | 0110-giac-2.js |
| ansResolved | 6258 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6279 | 7 | — | 0110-giac-2.js |
| announce | 6311 | 7 | — | 0110-giac-2.js |
| formBoxes | 6344 | 1 | — | 0110-giac-2.js |
| cfRow | 6346 | 1 | — | 0110-giac-2.js |
| cfCol | 6347 | 1 | — | 0110-giac-2.js |
| cfOp | 6348 | 1 | — | 0110-giac-2.js |
| cfBig | 6349 | 1 | — | 0110-giac-2.js |
| cfT | 6350 | 1 | — | 0110-giac-2.js |
| cfLbl | 6351 | 1 | — | 0110-giac-2.js |
| textWidth | 6451 | 1 | — | 0110-giac-2.js |
| cfTeX | 6453 | 1 | — | 0110-giac-2.js |
| renderTeX | 6454 | 4 | — | 0110-giac-2.js |
| scanBox | 6462 | 11 | — | 0110-giac-2.js |
| boxText | 6474 | 5 | — | 0110-giac-2.js |
| asUnknown | 6482 | 5 | — | 0110-giac-2.js |
| formUnknown | 6490 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6492 | 9 | — | 0110-giac-2.js |
| formVar | 6502 | 5 | — | 0110-giac-2.js |
| formValue | 6507 | 10 | — | 0110-giac-2.js |
| eqNames | 6518 | 4 | — | 0110-giac-2.js |
| countEq | 6522 | 1 | — | 0110-giac-2.js |
| formProblems | 6524 | 36 | — | 0110-giac-2.js |
| formMissing | 6561 | 9 | — | 0110-giac-2.js |
| openForm | 6571 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6694 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6756 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6780 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6830 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6834 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6869 | 7 | — | 0110-giac-2.js |
| showCellPos | 6876 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6881 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6910 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6920 | 1 | — | 0110-giac-2.js |
| buildEquations | 6921 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6955 | 2 | — | 0110-giac-2.js |
| removeEquation | 6957 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6968 | 6 | — | 0110-giac-2.js |
| eqSide | 6975 | 5 | — | 0110-giac-2.js |
| solveExpr | 6980 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6994 | 4 | — | 0110-giac-2.js |
| closeForm | 6998 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7010 | 4 | — | 0110-giac-2.js |
| focusBox | 7017 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7026 | 11 | — | 0110-giac-2.js |
| formEnter | 7040 | 17 | — | 0110-giac-2.js |
| formChanged | 7057 | 68 | — | 0110-giac-2.js |
| revealResult | 7129 | 14 | — | 0110-giac-2.js |
| formInsert | 7144 | 17 | — | 0110-giac-2.js |
| formCalculate | 7161 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7194 | 8 | — | 0110-giac-2.js |
| formRestore | 7202 | 8 | — | 0110-giac-2.js |
| formRemember | 7211 | 19 | — | 0110-giac-2.js |
| keepDraft | 7233 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7238 | 5 | — | 0110-giac-2.js |
| formStep | 7244 | 14 | — | 0110-giac-2.js |
| formClear | 7258 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7269 | 23 | — | 0110-giac-2.js |
| matrixCells | 7293 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7303 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7316 | 8 | — | 0110-giac-2.js |
| tableIn | 7333 | 18 | — | 0110-giac-2.js |
| splitRow | 7351 | 1 | — | 0110-giac-2.js |
| pasteValue | 7358 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7366 | 10 | — | 0110-giac-2.js |
| pastedValues | 7377 | 7 | — | 0110-giac-2.js |
| pastedCells | 7385 | 8 | — | 0110-giac-2.js |
| pasteText | 7395 | 6 | — | 0110-giac-2.js |
| clipApi | 7404 | 1 | — | 0110-giac-2.js |
| clipShow | 7407 | 4 | — | 0110-giac-2.js |
| clipLook | 7411 | 8 | — | 0110-giac-2.js |
| clipPaste | 7419 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7432 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7501 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7510 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7539 | 27 | — | 0110-giac-2.js |
| parseBlock | 7567 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7581 | 21 | — | 0110-giac-2.js |
| formPaste | 7602 | 28 | — | 0110-giac-2.js |
| splitTop | 7632 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7643 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7686 | 9 | — | 0110-giac-2.js |
| hasX | 7701 | 1 | — | 0110-giac-2.js |
| r6 | 7702 | 1 | — | 0110-giac-2.js |
| eqVars | 7703 | 4 | — | 0110-giac-2.js |
| formGraphable | 7707 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7727 | 12 | — | 0110-giac-2.js |
| around | 7739 | 1 | — | 0110-giac-2.js |
| pairText | 7740 | 1 | — | 0110-giac-2.js |
| formGraph | 7741 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7825 | 11 | — | 0120-giac-3.js |
| plotSystem | 7837 | 15 | — | 0120-giac-3.js |
| matrixRows | 7863 | 15 | — | 0120-giac-3.js |
| graphRoute | 7878 | 39 | — | 0120-giac-3.js |
| graphOf | 7917 | 23 | — | 0120-giac-3.js |
| graphLabel | 7941 | 2 | — | 0120-giac-3.js |
| plottable | 7948 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7957 | 1 | — | 0120-giac-3.js |
| beforeClose | 7959 | 4 | — | 0120-giac-3.js |
| selectBox | 7965 | 17 | — | 0120-giac-3.js |
| firstPart | 7984 | 1 | — | 0120-giac-3.js |
| referenceParts | 7998 | 1 | — | 0120-giac-3.js |
| referenceText | 7999 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8000 | 1 | — | 0120-giac-3.js |
| lineRefs | 8002 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8003 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8030 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8052 | 1 | — | 0120-giac-3.js |
| refsPut | 8054 | 22 | — | 0120-giac-3.js |
| putAns | 8082 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8093 | 1 | — | 0120-giac-3.js |
| isOwnName | 8104 | 1 | — | 0120-giac-3.js |
| ansApart | 8105 | 1 | — | 0120-giac-3.js |
| ansFixed | 8106 | 12 | — | 0120-giac-3.js |
| ansNot | 8118 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8132 | 1 | — | 0120-giac-3.js |
| hasConstant | 8165 | 4 | — | 0120-giac-3.js |
| rowValue | 8170 | 9 | — | 0120-giac-3.js |
| insertText | 8183 | 1 | — | 0120-giac-3.js |
| wrapValue | 8184 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8187 | 7 | — | 0120-giac-3.js |
| roundHowText | 8195 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8201 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8207 | 1 | — | 0120-giac-3.js |
| sureZeros | 8212 | 5 | — | 0120-giac-3.js |
| farFrom | 8218 | 8 | — | 0120-giac-3.js |
| halfUlp | 8227 | 1 | — | 0120-giac-3.js |
| keptValue | 8235 | 10 | — | 0120-giac-3.js |
| applyUnc | 8247 | 1 | — | 0120-giac-3.js |
| settlePM | 8252 | 1 | — | 0120-giac-3.js |
| settleUnc | 8257 | 23 | — | 0120-giac-3.js |
| pmRight | 8297 | 1 | — | 0120-giac-3.js |
| lossKind | 8298 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8313 | 1 | — | 0120-giac-3.js |
| lossFound | 8317 | 18 | — | 0120-giac-3.js |
| settleLoss | 8337 | 35 | — | 0120-giac-3.js |
| lossPreview | 8374 | 6 | — | 0120-giac-3.js |
| decParts | 8382 | 1 | — | 0120-giac-3.js |
| sigDigits | 8384 | 1 | — | 0120-giac-3.js |
| roundSig | 8386 | 1 | — | 0120-giac-3.js |
| decAgree | 8388 | 1 | — | 0120-giac-3.js |
| curPrecision | 8390 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8394 | 1 | — | 0120-giac-3.js |
| ansBack | 8410 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8428 | 1 | — | 0120-giac-3.js |
| bigGet | 8434 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8437 | 1 | — | 0120-giac-3.js |
| bigTried | 8438 | 1 | — | 0120-giac-3.js |
| hpGet | 8439 | 1 | — | 0120-giac-3.js |
| selUnc | 8443 | 5 | — | 0120-giac-3.js |
| lineUsable | 8449 | 1 | — | 0120-giac-3.js |
| refApprox | 8451 | 7 | — | 0120-giac-3.js |
| refineRefs | 8462 | 36 | — | 0120-giac-3.js |
| askExact | 8508 | 8 | — | 0120-giac-3.js |
| askValue | 8516 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8526 | 23 | — | 0120-giac-3.js |
| knowSure | 8551 | 26 | — | 0120-giac-3.js |
| sureRefs | 8578 | 6 | — | 0120-giac-3.js |
| lineAgain | 8589 | 1 | — | 0120-giac-3.js |
| ungrouped | 8590 | 1 | — | 0120-giac-3.js |
| bigExact | 8591 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8632 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8644 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8650 | 4 | — | 0120-giac-3.js |
| insertResult | 8655 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8694 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8703 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8705 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8711 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8712 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8720 | 1 | — | 0120-giac-3.js |
| renderHistory | 8728 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8767 | 4 | — | 0120-giac-3.js |
| drawOlder | 8771 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8786 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8790 | 12 | — | 0120-giac-3.js |
| historyItem | 8803 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8866 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8892 | 16 | — | 0120-giac-3.js |
| oneItems | 8915 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8916 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8917 | 11 | — | 0120-giac-3.js |
| oneLines | 8928 | 14 | — | 0120-giac-3.js |
| edgeFade | 8944 | 6 | — | 0120-giac-3.js |
| fadeSel | 8954 | 1 | — | 0120-giac-3.js |
| fadesIn | 8955 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8968 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8980 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9011 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9063 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9064 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9072 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9107 | 1 | — | 0120-giac-3.js |
| historyMenu | 9108 | 93 | — | 0120-giac-3.js |
| functionOfX | 9204 | 8 | — | 0120-giac-3.js |
| outerParens | 9213 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9232 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9291 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9301 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9311 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9324 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9329 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9341 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9343 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9356 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9359 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9379 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9385 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9386 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9393 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9423 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9424 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9428 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9446 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9564 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9611 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9802 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9864 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9899 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9920 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11034 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11048 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11051 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11057 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11058 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11075 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11079 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11080 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11092 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11102 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11164 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11204 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11337 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11379 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11386 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11387 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11399 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11400 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11401 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11402 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11408 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11434 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11448 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11455 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11471 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11539 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11581 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11590 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11599 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11608 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11618 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11634 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11642 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11648 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11664 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11669 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11681 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11682 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11684 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11687 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11693 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11706 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11707 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11709 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11716 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11734 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11745 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11750 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11764 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11780 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11787 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11795 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11796 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11845 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11847 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11894 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11912 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11920 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11941 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11942 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11955 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11971 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12005 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12019 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12026 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12027 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12039 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12044 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12205 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12215 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12233 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12242 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12263 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12269 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12290 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12296 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12306 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12321 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12353 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12358 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12397 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12427 | 4 | — | 0150-a-line-of-the.js |
| layers | 12431 | 17 | — | 0150-a-line-of-the.js |
| panel | 12450 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12495 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12570 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12578 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12595 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12646 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12676 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12703 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12708 | 14 | — | 0160-examples.js |
| runStarter | 12722 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12732 | 1 | — | 0160-examples.js |
| useExample | 12874 | 4 | — | 0160-examples.js |
| openExamples | 12878 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12914 | 8 | — | 0170-catalogs.js |
| readCatalog | 12922 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12976 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12984 | 7 | — | 0170-catalogs.js |
| catName | 13032 | 1 | — | 0170-catalogs.js |
| openCatalog | 13194 | 68 | — | 0170-catalogs.js |
| localName | 13267 | 8 | — | 0170-catalogs.js |
| catalogRow | 13275 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13315 | 6 | — | 0170-catalogs.js |
| argSep | 13323 | 1 | — | 0170-catalogs.js |
| syntaxText | 13324 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13335 | 4 | — | 0170-catalogs.js |
| useItem | 13339 | 5 | — | 0170-catalogs.js |
| unitText | 13382 | 5 | — | 0170-catalogs.js |
| loadSugData | 13387 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13394 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13422 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13438 | 15 | — | 0170-catalogs.js |
| unitsIn | 13455 | 14 | — | 0170-catalogs.js |
| unitNote | 13469 | 1 | — | 0170-catalogs.js |
| conversionChips | 13497 | 13 | — | 0170-catalogs.js |
| nameChips | 13512 | 40 | — | 0170-catalogs.js |
| unitCategory | 13553 | 4 | — | 0170-catalogs.js |
| showSuggest | 13557 | 11 | — | 0170-catalogs.js |
| applySuggest | 13569 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13596 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13638 | 62 | — | 0170-catalogs.js |
| argContext | 13706 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13724 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13761 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13793 | 1 | — | 0180-plot.js |
| topParts | 13795 | 12 | — | 0180-plot.js |
| topEquals | 13808 | 9 | — | 0180-plot.js |
| polarText | 13818 | 1 | — | 0180-plot.js |
| lineItems | 13820 | 28 | — | 0180-plot.js |
| equal2dKey | 13852 | 1 | — | 0180-plot.js |
| equal2dFor | 13853 | 9 | — | 0180-plot.js |
| plotItems | 13862 | 7 | — | 0180-plot.js |
| itemDefines | 13872 | 1 | — | 0180-plot.js |
| boxKind | 13887 | 1 | — | 0180-plot.js |
| tRange | 13889 | 1 | — | 0180-plot.js |
| sampleCurve | 13891 | 28 | — | 0180-plot.js |
| marchCells | 13921 | 48 | — | 0180-plot.js |
| gridAxis | 13969 | 1 | — | 0180-plot.js |
| computeImplicit | 13971 | 50 | — | 0180-plot.js |
| implicitWindow | 14022 | 8 | — | 0180-plot.js |
| shownExpr | 14033 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14045 | 1 | — | 0190-sliders.js |
| fkLetters | 14048 | 4 | — | 0190-sliders.js |
| sliderLetters | 14052 | 10 | — | 0190-sliders.js |
| withSliders | 14063 | 4 | — | 0190-sliders.js |
| sliderOf | 14070 | 9 | — | 0190-sliders.js |
| sliderSet | 14079 | 5 | — | 0190-sliders.js |
| sliderValues | 14084 | 5 | — | 0190-sliders.js |
| sliderShown | 14089 | 1 | — | 0190-sliders.js |
| sliderBox | 14092 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14220 | 22 | — | 0190-sliders.js |
| sliderGif | 14244 | 39 | — | 0190-sliders.js |
| frameWithBand | 14284 | 12 | — | 0190-sliders.js |
| closedCurve | 14298 | 6 | — | 0190-sliders.js |
| selfCrossings | 14310 | 35 | — | 0190-sliders.js |
| crossesItself | 14345 | 40 | — | 0190-sliders.js |
| polarCover | 14394 | 42 | — | 0190-sliders.js |
| overlapShare | 14436 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14476 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14507 | 1 | — | 0190-sliders.js |
| curveValue | 14508 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14529 | 23 | — | 0190-sliders.js |
| computeCurves | 14552 | 12 | — | 0190-sliders.js |
| curvesBox | 14565 | 8 | — | 0190-sliders.js |
| drawCurves | 14573 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14593 | 10 | — | 0190-sliders.js |
| openPlot | 14603 | 213 | — | 0190-sliders.js |
| openPlotWith | 14824 | 30 | — | 0190-sliders.js |
| askEngine | 14859 | 4 | — | 0190-sliders.js |
| askNumber | 14868 | 4 | — | 0190-sliders.js |
| askText | 14874 | 1 | — | 0190-sliders.js |
| withoutC | 14878 | 8 | — | 0190-sliders.js |
| applyPending | 14887 | 45 | — | 0190-sliders.js |
| compute | 14932 | 98 | — | 0190-sliders.js |
| autoView | 15030 | 50 | — | 0190-sliders.js |
| ctlRoom | 15081 | 4 | — | 0190-sliders.js |
| withoutRoom | 15086 | 5 | — | 0190-sliders.js |
| gifRoom | 15092 | 5 | — | 0190-sliders.js |
| niceStep | 15097 | 6 | — | 0190-sliders.js |
| fmt | 15104 | 7 | — | 0190-sliders.js |
| gridValues | 15113 | 8 | — | 0190-sliders.js |
| viewOk | 15122 | 4 | — | 0190-sliders.js |
| draw | 15126 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15237 | 27 | — | 0190-sliders.js |
| shortValue | 15266 | 10 | — | 0190-sliders.js |
| zoom | 15276 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15307 | 134 | — | 0190-sliders.js |
| showPoint | 15441 | 22 | — | 0190-sliders.js |
| setItems | 15464 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15496 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15544 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15545 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15550 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15566 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15570 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15571 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15586 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15615 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15625 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15650 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15711 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15716 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15717 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15719 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15723 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15734 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15745 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15755 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15781 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15799 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15823 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15835 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15844 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15847 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15849 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15857 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15877 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15900 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15908 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15910 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15924 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15950 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15952 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15958 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15973 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15983 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16003 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16026 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16032 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16039 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16061 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16092 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16098 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16108 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16140 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16160 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16162 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16172 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16190 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16198 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16205 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16222 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16234 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16247 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16249 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16254 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16260 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16261 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16263 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16264 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16271 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16281 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16289 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16341 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16346 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16354 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16369 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16401 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16470 | 65 | — | 0230-area.js |
| syncAreaBox | 16536 | 8 | — | 0230-area.js |
| setAreaOpen | 16546 | 11 | — | 0230-area.js |
| revToggled | 16559 | 11 | — | 0230-area.js |
| revFailed | 16578 | 6 | — | 0230-area.js |
| revLit | 16584 | 1 | — | 0230-area.js |
| revTo3d | 16585 | 25 | — | 0230-area.js |
| revHint | 16612 | 13 | — | 0230-area.js |
| revReady | 16627 | 7 | — | 0230-area.js |
| buildShapes | 16638 | 27 | — | 0230-area.js |
| buildShapes2d | 16665 | 1 | — | 0230-area.js |
| drawShape2d | 16668 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16680 | 23 | — | 0230-area.js |
| areaG | 16703 | 1 | — | 0230-area.js |
| areaTyped | 16707 | 1 | — | 0230-area.js |
| areaPairChanged | 16708 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16780 | 16 | — | 0230-area.js |
| findCrossings | 16800 | 44 | — | 0230-area.js |
| crossingsOver | 16847 | 12 | — | 0230-area.js |
| niceNumber | 16861 | 14 | — | 0230-area.js |
| short | 16875 | 1 | — | 0230-area.js |
| splitRoots | 16877 | 8 | — | 0230-area.js |
| computeArea | 16888 | 12 | — | 0230-area.js |
| areaNotDrawn | 16901 | 10 | — | 0230-area.js |
| areaKey | 16912 | 4 | — | 0230-area.js |
| showAreaMode | 16916 | 7 | — | 0230-area.js |
| setAreaMode | 16923 | 11 | — | 0230-area.js |
| revealArea | 16935 | 9 | — | 0230-area.js |
| computeAreaOnly | 16945 | 95 | — | 0230-area.js |
| seriesY | 17042 | 11 | — | 0230-area.js |
| drawArea | 17053 | 88 | — | 0230-area.js |
| fmtK | 17142 | 5 | — | 0230-area.js |
| revState | 17148 | 4 | — | 0230-area.js |
| revUndoable | 17152 | 12 | — | 0230-area.js |
| revRestore | 17164 | 7 | — | 0230-area.js |
| revOpen | 17172 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17191 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17192 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17194 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17199 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17211 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17214 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17227 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17242 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17291 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17298 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17305 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17316 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17339 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17360 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17374 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17384 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17388 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17443 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17445 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17591 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17618 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17709 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17855 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17887 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17900 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17916 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17917 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17919 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17931 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17944 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17951 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17955 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17966 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18172 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18189 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18355 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18373 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18376 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18400 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18420 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18427 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18452 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18465 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18531 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18644 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18679 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18692 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18722 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18744 | 1 | — | 0260-volume.js |
| shapeTo3d | 18746 | 7 | — | 0260-volume.js |
| buildVolume3d | 18753 | 146 | — | 0260-volume.js |
| volumeAuto | 18901 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18913 | 7 | — | 0260-volume.js |
| drawSphere | 18922 | 26 | — | 0260-volume.js |
| clearVolume | 18949 | 8 | — | 0260-volume.js |
| setVolumeShade | 18959 | 15 | — | 0260-volume.js |
| solidNow | 18982 | 7 | — | 0260-volume.js |
| showSolidValues | 18989 | 17 | — | 0260-volume.js |
| solidRefresh | 19007 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19012 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19019 | 30 | — | 0260-volume.js |
| volumeSetup | 19050 | 10 | — | 0260-volume.js |
| realRegion | 19070 | 10 | — | 0260-volume.js |
| findRealRegion | 19080 | 58 | — | 0260-volume.js |
| signChanges | 19139 | 9 | — | 0260-volume.js |
| polar | 19148 | 1 | — | 0260-volume.js |
| regionExpr | 19151 | 6 | — | 0260-volume.js |
| regionNumeric | 19159 | 10 | — | 0260-volume.js |
| regionDigits | 19170 | 1 | — | 0260-volume.js |
| regionExact | 19176 | 1 | — | 0260-volume.js |
| regionIntegral | 19179 | 8 | — | 0260-volume.js |
| aboutValue | 19188 | 1 | — | 0260-volume.js |
| computeVolume | 19191 | 32 | — | 0260-volume.js |
| encOffer | 19226 | 9 | — | 0260-volume.js |
| computeSurface | 19237 | 71 | — | 0260-volume.js |
| encD | 19331 | 1 | — | 0260-volume.js |
| encGrid | 19333 | 5 | — | 0260-volume.js |
| encParts | 19339 | 22 | — | 0260-volume.js |
| encEdge | 19363 | 14 | — | 0260-volume.js |
| nearSimples | 19378 | 12 | — | 0260-volume.js |
| nearSimple | 19390 | 1 | — | 0260-volume.js |
| shiftSq | 19392 | 1 | — | 0260-volume.js |
| encValues | 19394 | 1 | — | 0260-volume.js |
| encRound | 19396 | 39 | — | 0260-volume.js |
| encRect | 19437 | 33 | — | 0260-volume.js |
| encSum | 19472 | 28 | — | 0260-volume.js |
| encNumeric | 19502 | 6 | — | 0260-volume.js |
| encText | 19509 | 12 | — | 0260-volume.js |
| encExpr | 19523 | 13 | — | 0260-volume.js |
| encIntegral | 19538 | 20 | — | 0260-volume.js |
| encRegion | 19561 | 34 | — | 0260-volume.js |
| computeEnclosed | 19596 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19686 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19687 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19700 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19712 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19733 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19735 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19835 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19908 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19925 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19925 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19927 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19935 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19950 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19958 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19964 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19999 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20009 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20021 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20105 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20111 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20120 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20199 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20201 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20210 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20235 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20266 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20332 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20352 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20365 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20376 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20377 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20383 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20441 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20442 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20442 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20443 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20444 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20445 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20446 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20483 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20497 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20498 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20504 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20528 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20537 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20572 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20579 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20582 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20589 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20607 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20614 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20642 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20649 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20654 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20655 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20845 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20858 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20908 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20916 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20932 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20966 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20984 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20985 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20992 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20998 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21010 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21015 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21030 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21049 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21070 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21120 | 10 | — | 0290-3d-plot-1.js |
| labText | 21131 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21134 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21135 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21146 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21161 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21166 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21185 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21200 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21229 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21231 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21233 | 1 | — | 0290-3d-plot-1.js |
| digits | 21235 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21245 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21249 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21256 | 29 | — | 0290-3d-plot-1.js |
| digText | 21286 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21295 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21297 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21299 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21303 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21315 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21395 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21404 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21420 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21427 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21600 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21627 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21656 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21677 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21689 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21702 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21715 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21773 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21776 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21805 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21883 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21914 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21955 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22000 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22007 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22013 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22022 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22027 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22033 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22034 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22035 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22039 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22040 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22041 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22049 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22101 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22125 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22182 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22212 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22245 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22269 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22276 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22335 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22342 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22553 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22572 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22615 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22618 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22619 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22621 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22625 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22631 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22746 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22795 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22815 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22950 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22963 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23020 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23141 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23306 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23349 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23550 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23571 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23573 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23584 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23603 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23634 | 1 | — | 0310-3d-plot-3.js |
| pp | 23636 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23639 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23646 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23656 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23663 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23701 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23741 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23749 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23756 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23786 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23788 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23795 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23812 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23826 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23901 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24016 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24086 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24115 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24168 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24193 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24252 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24264 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24516 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24520 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25307 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25320 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25341 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25372 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25592 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25593 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25595 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25604 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25605 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25607 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25610 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25611 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25617 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25628 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25629 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25642 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25675 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25689 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25709 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25732 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25756 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25776 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25793 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25798 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25804 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25818 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25819 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25836 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25862 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25873 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25897 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25910 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25937 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26480 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26486 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26488 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26507 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26565 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26569 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26575 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26583 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26596 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26801 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26863 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26866 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26869 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26870 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26871 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26897 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26904 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26916 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26925 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26945 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26968 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26974 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26978 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26997 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27035 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27079 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27113 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27115 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27116 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27122 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27124 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27136 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27149 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27161 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27172 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27191 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27204 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27226 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27233 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27245 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27250 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27295 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27323 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27338 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27386 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27609 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27634 | 14 | — | 0380-user-definitions.js |
| noteNames | 27649 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27668 | 8 | — | 0380-user-definitions.js |
| noArgument | 27677 | 1 | — | 0380-user-definitions.js |
| savedForm | 27679 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27684 | 30 | — | 0380-user-definitions.js |
| renameDef | 27718 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27729 | 5 | — | 0380-user-definitions.js |
| defsNow | 27735 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27741 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27757 | 1 | — | 0380-user-definitions.js |
| openDefs | 27758 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27913 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27921 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27940 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27968 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27978 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27979 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27988 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27999 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28009 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28053 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28074 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28086 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28099 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28112 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28113 | 28 | — | 0400-history-search-selection.js |
| selKey | 28146 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28147 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28171 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28196 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28204 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28233 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28241 | 12 | — | 0400-history-search-selection.js |
| selMore | 28253 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28326 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28331 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28343 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28344 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28360 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28369 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28399 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28413 | 7 | — | 0410-memory-keys.js |
| showMemory | 28420 | 10 | — | 0410-memory-keys.js |
| memOp | 28436 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28455 | 1 | — | 0410-memory-keys.js |
| memRecall | 28464 | 3 | — | 0410-memory-keys.js |
| memAdd | 28469 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28539 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28545 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28562 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28567 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28584 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28594 | 5 | — | 0420-what-is-new.js |
| CARDS | 28601 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28609 | 5 | — | 0420-what-is-new.js |
| closeNews | 28616 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28617 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28661 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28684 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28685 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28688 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28699 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28701 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28730 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28740 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28745 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28754 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28804 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28806 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28822 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28832 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28842 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28850 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28852 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28873 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28895 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28913 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28922 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28939 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28942 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28948 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28957 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28967 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28978 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29003 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29007 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29014 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29035 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29036 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29050 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29056 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29062 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29077 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29181 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29188 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29216 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29222 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29231 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29238 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29245 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29247 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29253 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29258 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29263 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29264 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29265 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29274 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29279 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29290 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29297 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29321 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29324 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29341 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29372 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29379 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29382 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29385 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29389 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29400 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29419 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29641 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29659 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29661 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29669 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29673 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29680 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29689 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29696 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29703 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29731 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29732 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29736 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29748 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29762 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29824 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29857 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29944 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29957 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29994 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29996 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29998 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30001 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30008 | 1 | — | 0440-everyday-calculations.js |
| grown | 30011 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30013 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30092 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30094 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30133 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30140 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30142 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30143 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30145 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30145 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30147 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30149 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30152 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30156 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30156 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30158 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30159 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30160 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30162 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30164 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30177 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30181 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30182 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30186 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30245 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30255 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30265 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30363 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30437 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30486 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30563 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30607 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30617 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30677 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30684 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30686 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30707 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30710 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30713 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30714 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30760 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30775 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30779 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30785 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30791 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30838 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30854 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30856 | 5 | — | 0460-statistics-1.js |
| statNum | 30862 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30877 | 5 | — | 0460-statistics-1.js |
| statVal | 30886 | 4 | — | 0460-statistics-1.js |
| statPlain | 30898 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30909 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30921 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30933 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30946 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30953 | 4 | — | 0460-statistics-1.js |
| statMedian | 30963 | 1 | — | 0460-statistics-1.js |
| statSum | 30967 | 5 | — | 0460-statistics-1.js |
| statOne | 30973 | 17 | — | 0460-statistics-1.js |
| allSame | 30993 | 1 | — | 0460-statistics-1.js |
| statLine | 30996 | 17 | — | 0460-statistics-1.js |
| statR2 | 31015 | 10 | — | 0460-statistics-1.js |
| statModels | 31026 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31146 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31160 | 1 | — | 0460-statistics-1.js |
| notePut | 31161 | 1 | — | 0460-statistics-1.js |
| noteSum | 31162 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31163 | 21 | — | 0460-statistics-1.js |
| slipKey | 31212 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31214 | 155 | — | 0460-statistics-1.js |
| importDecode | 31384 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31402 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31423 | 7 | — | 0460-statistics-1.js |
| importParse | 31431 | 33 | — | 0460-statistics-1.js |
| importFailText | 31464 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31475 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31490 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31566 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31590 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31596 | 2 | — | 0460-statistics-1.js |
| noteWord | 31600 | 1 | — | 0460-statistics-1.js |
| noteUses | 31602 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31616 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32310 | 9 | — | 0470-statistics-2.js |
| DISTS | 32320 | 7 | — | 0470-statistics-2.js |
| distCheck | 32329 | 7 | — | 0470-statistics-2.js |
| distPdf | 32337 | 14 | — | 0470-statistics-2.js |
| distMoments | 32372 | 7 | — | 0470-statistics-2.js |
| distRange | 32379 | 8 | — | 0470-statistics-2.js |
| distExpr | 32393 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32410 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32453 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32481 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32497 | 8 | — | 0470-statistics-2.js |
| tickNum | 32505 | 1 | — | 0470-statistics-2.js |
| binStep | 32509 | 10 | — | 0470-statistics-2.js |
| statPoly | 32520 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32541 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32543 | 1 | — | 0470-statistics-2.js |
| statsNow | 32549 | 1 | — | 0470-statistics-2.js |
| statsWith | 32556 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32568 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32591 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32605 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33355 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33359 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33360 | 1 | — | 0470-statistics-2.js |
| unitKind | 33371 | 1 | — | 0470-statistics-2.js |
| convUnits | 33374 | 1 | — | 0470-statistics-2.js |
| unitShort | 33376 | 1 | — | 0470-statistics-2.js |
| unitName | 33378 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33380 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33381 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33383 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33385 | 4 | — | 0470-statistics-2.js |
| plainText | 33395 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33397 | 6 | — | 0470-statistics-2.js |
| currencySign | 33404 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33409 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33411 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33414 | 1 | — | 0470-statistics-2.js |
| unitParts | 33416 | 12 | — | 0470-statistics-2.js |
| unitFind | 33429 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33443 | 33 | — | 0470-statistics-2.js |
| openConverter | 33478 | 5 | — | 0470-statistics-2.js |
| convertPane | 33490 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33497 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33951 | 1 | — | 0480-tools-1.js |
| toolMatches | 33952 | 6 | — | 0480-tools-1.js |
| toolTexts | 33963 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33976 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33985 | 4 | — | 0480-tools-1.js |
| toolMoment | 33994 | 1 | — | 0480-tools-1.js |
| toolCopy | 33995 | 1 | — | 0480-tools-1.js |
| toolKeep | 33996 | 1 | — | 0480-tools-1.js |
| toolMemo | 33998 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33999 | 1 | — | 0480-tools-1.js |
| itApi | 34000 | 8 | — | 0480-tools-1.js |
| loadCAD | 34009 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34015 | 4 | — | 0480-tools-1.js |
| cadApi | 34019 | 12 | — | 0480-tools-1.js |
| openCAD | 34031 | 4 | — | 0480-tools-1.js |
| pickCad | 34037 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34062 | 8 | — | 0480-tools-1.js |
| cadArrived | 34070 | 26 | — | 0480-tools-1.js |
| loadAR | 34097 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34100 | 4 | — | 0480-tools-1.js |
| arApi | 34106 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34113 | 3 | — | 0480-tools-1.js |
| loadTech | 34119 | 4 | — | 0480-tools-1.js |
| jsonOf | 34123 | 1 | — | 0480-tools-1.js |
| techApi | 34124 | 23 | — | 0480-tools-1.js |
| openTech | 34147 | 3 | — | 0480-tools-1.js |
| openToolLine | 34151 | 1 | — | 0480-tools-1.js |
| itKindOf | 34156 | 17 | — | 0480-tools-1.js |
| itWork | 34173 | 4 | — | 0480-tools-1.js |
| itPreview | 34178 | 8 | — | 0480-tools-1.js |
| itCommit | 34187 | 13 | — | 0480-tools-1.js |
| updateItBand | 34203 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34219 | 3 | — | 0480-tools-1.js |
| useTool | 34222 | 11 | — | 0480-tools-1.js |
| toolRow | 34233 | 5 | — | 0480-tools-1.js |
| openTools | 34238 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34304 | 2 | — | 0480-tools-1.js |
| PV | 34307 | 23 | — | 0480-tools-1.js |
| PHYS | 34332 | 146 | — | 0480-tools-1.js |
| sigDigits | 34479 | 8 | — | 0480-tools-1.js |
| sigRound | 34491 | 16 | — | 0480-tools-1.js |
| unitShow | 34508 | 1 | — | 0480-tools-1.js |
| supNum | 34509 | 1 | — | 0480-tools-1.js |
| unitDim | 34512 | 8 | — | 0480-tools-1.js |
| closedExpr | 34523 | 1 | — | 0480-tools-1.js |
| physValue | 34524 | 16 | — | 0480-tools-1.js |
| physParse | 34541 | 6 | — | 0480-tools-1.js |
| physAsk | 34560 | 1 | — | 0480-tools-1.js |
| physGate | 34562 | 21 | — | 0480-tools-1.js |
| physSolve | 34583 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34635 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34832 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34833 | 1 | — | 0480-tools-1.js |
| prRng | 34836 | 5 | — | 0480-tools-1.js |
| prGcd | 34841 | 1 | — | 0480-tools-1.js |
| prQ | 34842 | 1 | — | 0480-tools-1.js |
| prQtext | 34843 | 1 | — | 0480-tools-1.js |
| prPoly | 34846 | 9 | — | 0480-tools-1.js |
| prMake | 34856 | 75 | — | 0480-tools-1.js |
| prSteps | 34932 | 1 | — | 0480-tools-1.js |
| prAsk | 34933 | 6 | — | 0480-tools-1.js |
| prAnswer | 34940 | 8 | — | 0480-tools-1.js |
| prParts | 34949 | 7 | — | 0480-tools-1.js |
| prJudge | 34957 | 23 | — | 0480-tools-1.js |
| prHint | 34981 | 11 | — | 0480-tools-1.js |
| prRedo | 34992 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34993 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34994 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34998 | 2 | — | 0480-tools-1.js |
| prIsIT | 35000 | 1 | — | 0480-tools-1.js |
| prSub | 35001 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35002 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35003 | 76 | — | 0480-tools-1.js |
| prAskIT | 35079 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35105 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35117 | 18 | — | 0480-tools-1.js |
| prHintIT | 35136 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35164 | 32 | — | 0480-tools-1.js |
| itGoName | 35312 | 6 | — | 0490-tools-2.js |
| itGo | 35318 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35323 | 23 | — | 0490-tools-2.js |
| openITIndex | 35346 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35360 | 13 | — | 0490-tools-2.js |
| prPrint | 35373 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35383 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35493 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35577 | 1 | — | 0490-tools-2.js |
| cardOf | 35586 | 1 | — | 0490-tools-2.js |
| levelName | 35587 | 1 | — | 0490-tools-2.js |
| openLearn | 35588 | 30 | — | 0490-tools-2.js |
| cardGraph | 35619 | 37 | — | 0490-tools-2.js |
| cardExample | 35660 | 18 | — | 0490-tools-2.js |
| cardSection | 35678 | 1 | — | 0490-tools-2.js |
| symLearned | 35695 | 1 | — | 0490-tools-2.js |
| symDictInto | 35696 | 25 | — | 0490-tools-2.js |
| symExample | 35725 | 7 | — | 0490-tools-2.js |
| symSlider | 35733 | 28 | — | 0490-tools-2.js |
| openSymCard | 35762 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35789 | 33 | — | 0490-tools-2.js |
| openCard | 35823 | 34 | — | 0490-tools-2.js |
| autoArgs | 35858 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35859 | 27 | — | 0490-tools-2.js |
| keyWhere | 35890 | 8 | — | 0490-tools-2.js |
| howShown | 35898 | 1 | — | 0490-tools-2.js |
| howGo | 35899 | 1 | — | 0490-tools-2.js |
| howRow | 35900 | 9 | — | 0490-tools-2.js |
| cardForLine | 35910 | 24 | — | 0490-tools-2.js |
| cardKeys | 35935 | 1 | — | 0490-tools-2.js |
| cardHow | 35940 | 7 | — | 0490-tools-2.js |
| lsE | 35948 | 1 | — | 0490-tools-2.js |
| lsS | 35949 | 1 | — | 0490-tools-2.js |
| ownText | 35951 | 1 | — | 0490-tools-2.js |
| lessonFill | 35962 | 10 | — | 0490-tools-2.js |
| prHow | 35974 | 1 | — | 0490-tools-2.js |
| unitSheet | 35977 | 10 | — | 0490-tools-2.js |
| newestLine | 35990 | 1 | — | 0490-tools-2.js |
| openToolId | 35991 | 1 | — | 0490-tools-2.js |
| open3dTry | 35992 | 7 | — | 0490-tools-2.js |
| needLine | 35999 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36000 | 36 | — | 0490-tools-2.js |
| openAppCard | 36036 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36055 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36060 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36068 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36080 | 8 | — | 0500-lists.js |
| openLists | 36088 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36112 | 2 | — | 0510-result-actions.js |
| copyActs | 36114 | 1 | — | 0510-result-actions.js |
| valueSheet | 36115 | 6 | — | 0510-result-actions.js |
| resultSheet | 36129 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36142 | 7 | — | 0510-result-actions.js |
| keepResult | 36157 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36167 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36340 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36548 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36591 | 1 | — | 0520-settings.js |
| updateChips | 36592 | 12 | — | 0520-settings.js |
| fitBar | 36612 | 6 | — | 0520-settings.js |
| fitEntry | 36637 | 27 | — | 0520-settings.js |
| fieldInSight | 36666 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36676 | 10 | — | 0520-settings.js |
| precisionOther | 36687 | 6 | — | 0520-settings.js |
| cycle | 36693 | 7 | — | 0520-settings.js |
| quickNow | 36704 | 1 | — | 0520-settings.js |
| quickSheet | 36705 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36727 | 6 | — | 0520-settings.js |
| saveSettings | 36738 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36756 | 5 | — | 0530-about.js |
| shareApp | 36762 | 6 | — | 0530-about.js |
| sendFeedback | 36770 | 9 | — | 0530-about.js |
| openAbout | 36779 | 51 | — | 0530-about.js |
| loadLicenses | 36831 | 10 | — | 0530-about.js |
| openLicenses | 36841 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36870 | 1 | — | 0540-pro.js |
| proPrompt | 36876 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36913 | 5 | — | 0540-pro.js |
| openTerms | 36921 | 1 | — | 0540-pro.js |
| cautionLine | 36927 | 4 | — | 0540-pro.js |
| joinSentences | 36932 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36937 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36949 | 1 | — | 0540-pro.js |
| PRO_LINE | 36951 | 24 | — | 0540-pro.js |
| PRO_INFO | 36976 | 32 | — | 0540-pro.js |
| proFeatures | 37012 | 7 | — | 0540-pro.js |
| proIco | 37042 | 6 | — | 0540-pro.js |
| freeFeatures | 37049 | 6 | — | 0540-pro.js |
| openPro | 37055 | 7 | — | 0540-pro.js |
| proStrip | 37066 | 18 | — | 0540-pro.js |
| fillPro | 37084 | 78 | — | 0540-pro.js |
| buyPro | 37162 | 4 | — | 0540-pro.js |
| restorePro | 37166 | 5 | — | 0540-pro.js |
| proChanged | 37172 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37188 | 30 | — | 0550-export.js |
| plainNumber | 37223 | 4 | — | 0550-export.js |
| clearHistImport | 37235 | 4 | histImport | 0550-export.js |
| importHistory | 37239 | 6 | histImport | 0550-export.js |
| csvContext | 37260 | 6 | — | 0550-export.js |
| readContext | 37266 | 13 | — | 0550-export.js |
| mapSnapshot | 37279 | 1 | — | 0550-export.js |
| fitFormOk | 37284 | 1 | — | 0550-export.js |
| histArith | 37285 | 1 | — | 0550-export.js |
| histValueOk | 37286 | 1 | — | 0550-export.js |
| saysExact | 37289 | 1 | — | 0550-export.js |
| keptValueOk | 37290 | 1 | — | 0550-export.js |
| histDec | 37298 | 1 | — | 0550-export.js |
| histKindCell | 37306 | 1 | — | 0550-export.js |
| histValueCell | 37314 | 1 | — | 0550-export.js |
| histSolFits | 37317 | 9 | — | 0550-export.js |
| histValueFits | 37329 | 21 | — | 0550-export.js |
| histToolFromFile | 37354 | 15 | — | 0550-export.js |
| exprForm | 37373 | 1 | — | 0550-export.js |
| histKeyExpr | 37374 | 1 | — | 0550-export.js |
| histFromComma | 37376 | 7 | — | 0550-export.js |
| histFromFile | 37387 | 6 | — | 0550-export.js |
| histExprFromFile | 37396 | 4 | — | 0550-export.js |
| histMinute | 37402 | 1 | — | 0550-export.js |
| histFileSame | 37415 | 23 | — | 0550-export.js |
| histAnswerKey | 37441 | 6 | — | 0550-export.js |
| histSameLine | 37450 | 2 | — | 0550-export.js |
| renumberRead | 37456 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37471 | 6 | — | 0550-export.js |
| parseHistoryFile | 37478 | 94 | — | 0550-export.js |
| histCsvKey | 37597 | 1 | — | 0550-export.js |
| readHistoryFile | 37606 | 85 | histPinned | 0550-export.js |
| historyFileText | 37695 | 1 | — | 0550-export.js |
| exportHistory | 37698 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37729 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37734 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37742 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37752 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37758 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37767 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37785 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37815 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37838 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37845 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37882 | 7 | — | 0570-back-pause.js |
| resetKeys | 37893 | 5 | — | 0570-back-pause.js |
| resetSheet | 37898 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37923 | 12 | — | 0570-back-pause.js |
| undoReady | 37937 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37941 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37943 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37946 | 7 | — | 0570-back-pause.js |
| resetAll | 37953 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37983 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37992 | 23 | — | 0570-back-pause.js |
| defsOf | 38015 | 1 | — | 0570-back-pause.js |
| namesGone | 38017 | 10 | — | 0570-back-pause.js |
| putBackLater | 38030 | 7 | — | 0570-back-pause.js |
| lostSheet | 38039 | 10 | — | 0570-back-pause.js |
| resetUndo | 38049 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38110 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38119 | 4 | — | 0570-back-pause.js |
| plainObj | 38123 | 1 | — | 0570-back-pause.js |
| keptInner | 38125 | 1 | — | 0570-back-pause.js |
| nameOk | 38127 | 1 | — | 0570-back-pause.js |
| textOk | 38128 | 1 | — | 0570-back-pause.js |
| defVarOk | 38129 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38130 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38133 | 2 | — | 0570-back-pause.js |
| backupValue | 38136 | 57 | — | 0570-back-pause.js |
| backupCheck | 38196 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38245 | 4 | — | 0570-back-pause.js |
| utf8Size | 38270 | 10 | — | 0570-back-pause.js |
| megabytes | 38280 | 1 | — | 0570-back-pause.js |
| groupedInt | 38281 | 1 | — | 0570-back-pause.js |
| backupOver | 38283 | 35 | — | 0570-back-pause.js |
| backupData | 38319 | 24 | — | 0570-back-pause.js |
| backupExport | 38343 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38380 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38394 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38412 | 13 | — | 0570-back-pause.js |
| backupArrived | 38426 | 7 | — | 0570-back-pause.js |
| backupSheet | 38434 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38464 | 1 | — | 0570-back-pause.js |
| defineEach | 38466 | 13 | — | 0570-back-pause.js |
| backupApply | 38479 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38530 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38531 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38564 | 3 | — | 0580-boot.js |
| activeSkin | 38567 | 1 | — | 0580-boot.js |
| skinFace | 38569 | 6 | — | 0580-boot.js |
| openSettingAt | 38576 | 8 | — | 0580-boot.js |
| openThemes | 38585 | 5 | — | 0580-boot.js |
| closeSkinTip | 38595 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38596 | 21 | skinTip | 0580-boot.js |
| tellBars | 38620 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38630 | 7 | — | 0580-boot.js |
| addKeyHint | 38638 | 4 | — | 0580-boot.js |
| syncKeyHints | 38642 | 6 | — | 0580-boot.js |
| fitKeyHints | 38650 | 13 | — | 0580-boot.js |
| applyTheme | 38664 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38695 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38720 | 19 | — | 0580-boot.js |
| chooseLanguage | 38742 | 5 | — | 0580-boot.js |
| langAutoLabel | 38748 | 5 | — | 0580-boot.js |
| langAutoNote | 38753 | 1 | — | 0580-boot.js |
| setLanguage | 38754 | 25 | — | 0580-boot.js |
| boot | 38803 | 29 | — | 0580-boot.js |
| startupMark | 38837 | 8 | — | 0580-boot.js |
| startEngine | 38845 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
