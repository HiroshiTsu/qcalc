# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,907、ページの関数の一番上の関数 1,778、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24525 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32610 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31621 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25942 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5671 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24269 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33502 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27391 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29424 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14608 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36345 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17971 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26601 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23354 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9616 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20660 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34640 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22347 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21432 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18194 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23146 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12049 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31219 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27763 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18758 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34337 | 146 | tools | 0480-tools-1.js |
| revShells | 17450 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17714 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4991 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15312 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12218 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1845 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2840 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29661 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1667 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11358 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1852 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2345 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27944 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8732 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2807 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28057 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31493 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1849 | 57 | 2 | keepLine, releaseKept |
| histSel | 1827 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1854 | 8 | 2 | liveCell, liveCellOff |
| page | 2136 | 7 | 2 | setPage, settingsChanged |
| sugData | 13360 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1829 | 5 | 2 | memAdd, memOp |
| backupTip | 38534 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1827 | 4 | 2 | closeNews, showNews |
| fromBand | 1855 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5600 | 4 | 2 | commit, commitWork |
| ansLater | 567 | 3 | 2 | ansAgain, ansBack |
| committing | 5600 | 3 | 2 | commit, commitWork |
| skinTip | 38599 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1827 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1854 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1925 | 2 | 2 | autoFold, foldKeys |
| refitT | 838 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 919 | 1 | 2 | openSettings, saveSettings |
| livePending | 1853 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5600 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12707 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13360 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37237 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28846 | 4 | 1 | digitsMark |
| histReveal | 1858 | 3 | 1 | revealHistLine |
| pinch | 1985 | 3 | 1 | bindPinch |
| engineName | 36751 | 3 | 1 | startEngine |
| ansFromPage | 577 | 2 | 1 | setAnsFromPage |
| liveRes | 1853 | 2 | 1 | showPreview |
| progEl | 2517 | 2 | 1 | progBand |
| rpnEl | 2717 | 2 | 1 | rpnPaint |
| previewTimer | 3553 | 2 | 1 | exprChanged |
| busyTimer | 5600 | 2 | 1 | commitWork |
| flashTimer | 5965 | 2 | 1 | flashRecorded |
| iRad | 15718 | 2 | 1 | computeCurveSolid |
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
| stepOver | 2852 | 1 | — | 0080-elements-1.js |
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
| runPreview | 3896 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3934 | 17 | — | 0090-elements-2.js |
| resultOf | 3953 | 1 | — | 0090-elements-2.js |
| shownText | 3954 | 6 | — | 0090-elements-2.js |
| displayResult | 3960 | 7 | — | 0090-elements-2.js |
| copyResultText | 3969 | 5 | — | 0090-elements-2.js |
| latexOf | 3977 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4011 | 20 | — | 0090-elements-2.js |
| ungroupText | 4033 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4039 | 4 | — | 0090-elements-2.js |
| resultText | 4043 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4054 | 40 | — | 0090-elements-2.js |
| supText | 4107 | 1 | — | 0090-elements-2.js |
| topApprox | 4109 | 13 | — | 0090-elements-2.js |
| answerWords | 4125 | 6 | — | 0090-elements-2.js |
| resultLines | 4132 | 7 | — | 0090-elements-2.js |
| hasUnits | 4140 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4146 | 7 | — | 0090-elements-2.js |
| numberNodes | 4156 | 41 | — | 0090-elements-2.js |
| plainInto | 4198 | 14 | — | 0090-elements-2.js |
| groupText | 4218 | 14 | — | 0090-elements-2.js |
| mathWords | 4236 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4300 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4331 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4368 | 7 | — | 0090-elements-2.js |
| showResult | 4375 | 20 | — | 0090-elements-2.js |
| showReply | 4395 | 1 | — | 0090-elements-2.js |
| fitLines | 4398 | 33 | — | 0090-elements-2.js |
| isMathWord | 4434 | 1 | — | 0090-elements-2.js |
| mathResult | 4437 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4648 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4649 | 6 | — | 0090-elements-2.js |
| argName | 4735 | 8 | — | 0090-elements-2.js |
| argNames | 4743 | 1 | — | 0090-elements-2.js |
| kindText | 4744 | 7 | — | 0090-elements-2.js |
| localMessage | 4753 | 16 | — | 0090-elements-2.js |
| sayable | 4777 | 1 | — | 0090-elements-2.js |
| POLE | 4778 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4779 | 1 | — | 0090-elements-2.js |
| typedCall | 4781 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4785 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4796 | 1 | — | 0100-giac-1.js |
| casKind | 4800 | 4 | — | 0100-giac-1.js |
| lateReply | 4804 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4806 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4819 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4820 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4830 | 7 | — | 0100-giac-1.js |
| casHint | 4838 | 13 | — | 0100-giac-1.js |
| casLoad | 4854 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4858 | 9 | — | 0100-giac-1.js |
| casFailText | 4869 | 1 | — | 0100-giac-1.js |
| casPlain | 4876 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4877 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4882 | 6 | — | 0100-giac-1.js |
| casChecks | 4891 | 1 | — | 0100-giac-1.js |
| casSame | 4892 | 1 | — | 0100-giac-1.js |
| casClose | 4892 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4893 | 1 | — | 0100-giac-1.js |
| casCheck | 4893 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4900 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4930 | 21 | — | 0100-giac-1.js |
| casAngled | 4956 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4962 | 16 | — | 0100-giac-1.js |
| casSigned | 4981 | 9 | — | 0100-giac-1.js |
| casTry | 4991 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5139 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5162 | 64 | — | 0100-giac-1.js |
| whyNone | 5227 | 6 | — | 0100-giac-1.js |
| topArgs | 5234 | 10 | — | 0100-giac-1.js |
| orderNote | 5246 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5249 | 1 | — | 0100-giac-1.js |
| engineForm | 5250 | 1 | — | 0100-giac-1.js |
| exactAgain | 5261 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5272 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5310 | 15 | — | 0100-giac-1.js |
| quantityName | 5325 | 1 | — | 0100-giac-1.js |
| dimText | 5327 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5339 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5349 | 11 | — | 0100-giac-1.js |
| targetOf | 5360 | 17 | — | 0100-giac-1.js |
| dimSum | 5378 | 1 | — | 0100-giac-1.js |
| powersOf | 5379 | 1 | — | 0100-giac-1.js |
| sourceOf | 5381 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5400 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5401 | 1 | — | 0100-giac-1.js |
| otherKind | 5402 | 1 | — | 0100-giac-1.js |
| nearKind | 5405 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5450 | 25 | — | 0100-giac-1.js |
| showPreview | 5483 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5495 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5496 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5497 | 39 | — | 0100-giac-1.js |
| inchHint | 5539 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5553 | 1 | — | 0100-giac-1.js |
| symbolNote | 5556 | 21 | — | 0100-giac-1.js |
| inNote | 5578 | 4 | — | 0100-giac-1.js |
| inchNote | 5582 | 10 | — | 0100-giac-1.js |
| cutMessage | 5593 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5615 | 1 | — | 0100-giac-1.js |
| fieldStep | 5616 | 1 | — | 0100-giac-1.js |
| later | 5617 | 1 | — | 0100-giac-1.js |
| waits | 5618 | 1 | — | 0100-giac-1.js |
| commit | 5639 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5658 | 7 | — | 0100-giac-1.js |
| exactCame | 5668 | 3 | — | 0100-giac-1.js |
| commitWork | 5671 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5957 | 1 | — | 0100-giac-1.js |
| keptStale | 5958 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5962 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5966 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5976 | 12 | — | 0100-giac-1.js |
| keepLine | 5988 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6029 | 20 | — | 0100-giac-1.js |
| releaseKept | 6051 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6083 | 1 | — | 0100-giac-1.js |
| keptCut | 6090 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6141 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6166 | 13 | defCount | 0100-giac-1.js |
| saveArgs | 6197 | 16 | — | 0100-giac-1.js |
| definitionMade | 6213 | 27 | — | 0100-giac-1.js |
| setInput | 6240 | 12 | — | 0100-giac-1.js |
| hasAns | 6258 | 1 | — | 0110-giac-2.js |
| ansResolved | 6259 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6280 | 7 | — | 0110-giac-2.js |
| announce | 6312 | 7 | — | 0110-giac-2.js |
| formBoxes | 6345 | 1 | — | 0110-giac-2.js |
| cfRow | 6347 | 1 | — | 0110-giac-2.js |
| cfCol | 6348 | 1 | — | 0110-giac-2.js |
| cfOp | 6349 | 1 | — | 0110-giac-2.js |
| cfBig | 6350 | 1 | — | 0110-giac-2.js |
| cfT | 6351 | 1 | — | 0110-giac-2.js |
| cfLbl | 6352 | 1 | — | 0110-giac-2.js |
| textWidth | 6452 | 1 | — | 0110-giac-2.js |
| cfTeX | 6454 | 1 | — | 0110-giac-2.js |
| renderTeX | 6455 | 4 | — | 0110-giac-2.js |
| scanBox | 6463 | 11 | — | 0110-giac-2.js |
| boxText | 6475 | 5 | — | 0110-giac-2.js |
| asUnknown | 6483 | 5 | — | 0110-giac-2.js |
| formUnknown | 6491 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6493 | 9 | — | 0110-giac-2.js |
| formVar | 6503 | 5 | — | 0110-giac-2.js |
| formValue | 6508 | 10 | — | 0110-giac-2.js |
| eqNames | 6519 | 4 | — | 0110-giac-2.js |
| countEq | 6523 | 1 | — | 0110-giac-2.js |
| formProblems | 6525 | 36 | — | 0110-giac-2.js |
| formMissing | 6562 | 9 | — | 0110-giac-2.js |
| openForm | 6572 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6695 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6757 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6781 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6831 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6835 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6870 | 7 | — | 0110-giac-2.js |
| showCellPos | 6877 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6882 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6911 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6921 | 1 | — | 0110-giac-2.js |
| buildEquations | 6922 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6956 | 2 | — | 0110-giac-2.js |
| removeEquation | 6958 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6969 | 6 | — | 0110-giac-2.js |
| eqSide | 6976 | 5 | — | 0110-giac-2.js |
| solveExpr | 6981 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6995 | 4 | — | 0110-giac-2.js |
| closeForm | 6999 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7011 | 4 | — | 0110-giac-2.js |
| focusBox | 7018 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7027 | 11 | — | 0110-giac-2.js |
| formEnter | 7041 | 17 | — | 0110-giac-2.js |
| formChanged | 7058 | 68 | — | 0110-giac-2.js |
| revealResult | 7130 | 14 | — | 0110-giac-2.js |
| formInsert | 7145 | 17 | — | 0110-giac-2.js |
| formCalculate | 7162 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7195 | 8 | — | 0110-giac-2.js |
| formRestore | 7203 | 8 | — | 0110-giac-2.js |
| formRemember | 7212 | 19 | — | 0110-giac-2.js |
| keepDraft | 7234 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7239 | 5 | — | 0110-giac-2.js |
| formStep | 7245 | 14 | — | 0110-giac-2.js |
| formClear | 7259 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7270 | 23 | — | 0110-giac-2.js |
| matrixCells | 7294 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7304 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7317 | 8 | — | 0110-giac-2.js |
| tableIn | 7334 | 18 | — | 0110-giac-2.js |
| splitRow | 7352 | 1 | — | 0110-giac-2.js |
| pasteValue | 7359 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7367 | 10 | — | 0110-giac-2.js |
| pastedValues | 7378 | 7 | — | 0110-giac-2.js |
| pastedCells | 7386 | 8 | — | 0110-giac-2.js |
| pasteText | 7396 | 6 | — | 0110-giac-2.js |
| clipApi | 7405 | 1 | — | 0110-giac-2.js |
| clipShow | 7408 | 4 | — | 0110-giac-2.js |
| clipLook | 7412 | 8 | — | 0110-giac-2.js |
| clipPaste | 7420 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7433 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7502 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7511 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7540 | 27 | — | 0110-giac-2.js |
| parseBlock | 7568 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7582 | 21 | — | 0110-giac-2.js |
| formPaste | 7603 | 28 | — | 0110-giac-2.js |
| splitTop | 7633 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7644 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7687 | 9 | — | 0110-giac-2.js |
| hasX | 7702 | 1 | — | 0110-giac-2.js |
| r6 | 7703 | 1 | — | 0110-giac-2.js |
| eqVars | 7704 | 4 | — | 0110-giac-2.js |
| formGraphable | 7708 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7728 | 12 | — | 0110-giac-2.js |
| around | 7740 | 1 | — | 0110-giac-2.js |
| pairText | 7741 | 1 | — | 0110-giac-2.js |
| formGraph | 7742 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7826 | 11 | — | 0120-giac-3.js |
| plotSystem | 7838 | 15 | — | 0120-giac-3.js |
| matrixRows | 7864 | 15 | — | 0120-giac-3.js |
| graphRoute | 7879 | 39 | — | 0120-giac-3.js |
| graphOf | 7918 | 23 | — | 0120-giac-3.js |
| graphLabel | 7942 | 2 | — | 0120-giac-3.js |
| plottable | 7949 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7958 | 1 | — | 0120-giac-3.js |
| beforeClose | 7960 | 4 | — | 0120-giac-3.js |
| selectBox | 7966 | 17 | — | 0120-giac-3.js |
| firstPart | 7985 | 1 | — | 0120-giac-3.js |
| referenceParts | 7999 | 1 | — | 0120-giac-3.js |
| referenceText | 8000 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8001 | 1 | — | 0120-giac-3.js |
| lineRefs | 8003 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8004 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8031 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8053 | 1 | — | 0120-giac-3.js |
| asValue | 8056 | 1 | — | 0120-giac-3.js |
| refsPut | 8058 | 23 | — | 0120-giac-3.js |
| putAns | 8087 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8098 | 1 | — | 0120-giac-3.js |
| isOwnName | 8109 | 1 | — | 0120-giac-3.js |
| ansApart | 8110 | 1 | — | 0120-giac-3.js |
| ansFixed | 8111 | 12 | — | 0120-giac-3.js |
| ansNot | 8123 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8137 | 1 | — | 0120-giac-3.js |
| hasConstant | 8170 | 4 | — | 0120-giac-3.js |
| rowValue | 8175 | 9 | — | 0120-giac-3.js |
| insertText | 8188 | 1 | — | 0120-giac-3.js |
| wrapValue | 8189 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8192 | 7 | — | 0120-giac-3.js |
| roundHowText | 8200 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8206 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8212 | 1 | — | 0120-giac-3.js |
| sureZeros | 8217 | 5 | — | 0120-giac-3.js |
| farFrom | 8223 | 8 | — | 0120-giac-3.js |
| halfUlp | 8232 | 1 | — | 0120-giac-3.js |
| keptValue | 8240 | 10 | — | 0120-giac-3.js |
| applyUnc | 8252 | 1 | — | 0120-giac-3.js |
| settlePM | 8257 | 1 | — | 0120-giac-3.js |
| settleUnc | 8262 | 23 | — | 0120-giac-3.js |
| pmRight | 8302 | 1 | — | 0120-giac-3.js |
| lossKind | 8303 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8318 | 1 | — | 0120-giac-3.js |
| lossFound | 8322 | 18 | — | 0120-giac-3.js |
| settleLoss | 8342 | 35 | — | 0120-giac-3.js |
| lossPreview | 8379 | 6 | — | 0120-giac-3.js |
| decParts | 8387 | 1 | — | 0120-giac-3.js |
| sigDigits | 8389 | 1 | — | 0120-giac-3.js |
| roundSig | 8391 | 1 | — | 0120-giac-3.js |
| decAgree | 8393 | 1 | — | 0120-giac-3.js |
| curPrecision | 8395 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8399 | 1 | — | 0120-giac-3.js |
| ansBack | 8415 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8433 | 1 | — | 0120-giac-3.js |
| bigGet | 8439 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8442 | 1 | — | 0120-giac-3.js |
| bigTried | 8443 | 1 | — | 0120-giac-3.js |
| hpGet | 8444 | 1 | — | 0120-giac-3.js |
| selUnc | 8448 | 5 | — | 0120-giac-3.js |
| lineUsable | 8454 | 1 | — | 0120-giac-3.js |
| refApprox | 8456 | 7 | — | 0120-giac-3.js |
| refineRefs | 8467 | 36 | — | 0120-giac-3.js |
| askExact | 8513 | 8 | — | 0120-giac-3.js |
| askValue | 8521 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8531 | 23 | — | 0120-giac-3.js |
| knowSure | 8556 | 26 | — | 0120-giac-3.js |
| sureRefs | 8583 | 6 | — | 0120-giac-3.js |
| lineAgain | 8594 | 1 | — | 0120-giac-3.js |
| ungrouped | 8595 | 1 | — | 0120-giac-3.js |
| bigExact | 8596 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8637 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8649 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8655 | 4 | — | 0120-giac-3.js |
| insertResult | 8660 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8699 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8708 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8710 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8716 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8717 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8725 | 1 | — | 0120-giac-3.js |
| renderHistory | 8733 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8772 | 4 | — | 0120-giac-3.js |
| drawOlder | 8776 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8791 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8795 | 12 | — | 0120-giac-3.js |
| historyItem | 8808 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8871 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8897 | 16 | — | 0120-giac-3.js |
| oneItems | 8920 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8921 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8922 | 11 | — | 0120-giac-3.js |
| oneLines | 8933 | 14 | — | 0120-giac-3.js |
| edgeFade | 8949 | 6 | — | 0120-giac-3.js |
| fadeSel | 8959 | 1 | — | 0120-giac-3.js |
| fadesIn | 8960 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8973 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8985 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9016 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9068 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9069 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9077 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9112 | 1 | — | 0120-giac-3.js |
| historyMenu | 9113 | 93 | — | 0120-giac-3.js |
| functionOfX | 9209 | 8 | — | 0120-giac-3.js |
| outerParens | 9218 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9237 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9296 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9306 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9316 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9329 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9334 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9346 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9348 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9361 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9364 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9384 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9390 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9391 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9398 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9428 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9429 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9433 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9451 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9569 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9616 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9807 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9869 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9904 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9925 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11039 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11053 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11056 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11062 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11063 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11080 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11084 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11085 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11097 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11107 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11169 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11209 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11342 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11384 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11391 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11392 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11404 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11405 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11406 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11407 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11413 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11439 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11453 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11460 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11476 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11544 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11586 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11595 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11604 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11613 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11623 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11639 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11647 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11653 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11669 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11674 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11686 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11687 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11689 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11692 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11698 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11711 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11712 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11714 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11721 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11739 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11750 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11755 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11769 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11785 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11792 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11800 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11801 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11850 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11852 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11899 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11917 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11925 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11946 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11947 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11960 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11976 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12010 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12024 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12031 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12032 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12044 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12049 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12210 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12220 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12238 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12247 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12268 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12274 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12295 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12301 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12311 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12326 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12358 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12363 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12402 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12432 | 4 | — | 0150-a-line-of-the.js |
| layers | 12436 | 17 | — | 0150-a-line-of-the.js |
| panel | 12455 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12500 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12575 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12583 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12600 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12651 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12681 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12708 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12713 | 14 | — | 0160-examples.js |
| runStarter | 12727 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12737 | 1 | — | 0160-examples.js |
| useExample | 12879 | 4 | — | 0160-examples.js |
| openExamples | 12883 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12919 | 8 | — | 0170-catalogs.js |
| readCatalog | 12927 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12981 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12989 | 7 | — | 0170-catalogs.js |
| catName | 13037 | 1 | — | 0170-catalogs.js |
| openCatalog | 13199 | 68 | — | 0170-catalogs.js |
| localName | 13272 | 8 | — | 0170-catalogs.js |
| catalogRow | 13280 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13320 | 6 | — | 0170-catalogs.js |
| argSep | 13328 | 1 | — | 0170-catalogs.js |
| syntaxText | 13329 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13340 | 4 | — | 0170-catalogs.js |
| useItem | 13344 | 5 | — | 0170-catalogs.js |
| unitText | 13387 | 5 | — | 0170-catalogs.js |
| loadSugData | 13392 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13399 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13427 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13443 | 15 | — | 0170-catalogs.js |
| unitsIn | 13460 | 14 | — | 0170-catalogs.js |
| unitNote | 13474 | 1 | — | 0170-catalogs.js |
| conversionChips | 13502 | 13 | — | 0170-catalogs.js |
| nameChips | 13517 | 40 | — | 0170-catalogs.js |
| unitCategory | 13558 | 4 | — | 0170-catalogs.js |
| showSuggest | 13562 | 11 | — | 0170-catalogs.js |
| applySuggest | 13574 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13601 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13643 | 62 | — | 0170-catalogs.js |
| argContext | 13711 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13729 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13766 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13798 | 1 | — | 0180-plot.js |
| topParts | 13800 | 12 | — | 0180-plot.js |
| topEquals | 13813 | 9 | — | 0180-plot.js |
| polarText | 13823 | 1 | — | 0180-plot.js |
| lineItems | 13825 | 28 | — | 0180-plot.js |
| equal2dKey | 13857 | 1 | — | 0180-plot.js |
| equal2dFor | 13858 | 9 | — | 0180-plot.js |
| plotItems | 13867 | 7 | — | 0180-plot.js |
| itemDefines | 13877 | 1 | — | 0180-plot.js |
| boxKind | 13892 | 1 | — | 0180-plot.js |
| tRange | 13894 | 1 | — | 0180-plot.js |
| sampleCurve | 13896 | 28 | — | 0180-plot.js |
| marchCells | 13926 | 48 | — | 0180-plot.js |
| gridAxis | 13974 | 1 | — | 0180-plot.js |
| computeImplicit | 13976 | 50 | — | 0180-plot.js |
| implicitWindow | 14027 | 8 | — | 0180-plot.js |
| shownExpr | 14038 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14050 | 1 | — | 0190-sliders.js |
| fkLetters | 14053 | 4 | — | 0190-sliders.js |
| sliderLetters | 14057 | 10 | — | 0190-sliders.js |
| withSliders | 14068 | 4 | — | 0190-sliders.js |
| sliderOf | 14075 | 9 | — | 0190-sliders.js |
| sliderSet | 14084 | 5 | — | 0190-sliders.js |
| sliderValues | 14089 | 5 | — | 0190-sliders.js |
| sliderShown | 14094 | 1 | — | 0190-sliders.js |
| sliderBox | 14097 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14225 | 22 | — | 0190-sliders.js |
| sliderGif | 14249 | 39 | — | 0190-sliders.js |
| frameWithBand | 14289 | 12 | — | 0190-sliders.js |
| closedCurve | 14303 | 6 | — | 0190-sliders.js |
| selfCrossings | 14315 | 35 | — | 0190-sliders.js |
| crossesItself | 14350 | 40 | — | 0190-sliders.js |
| polarCover | 14399 | 42 | — | 0190-sliders.js |
| overlapShare | 14441 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14481 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14512 | 1 | — | 0190-sliders.js |
| curveValue | 14513 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14534 | 23 | — | 0190-sliders.js |
| computeCurves | 14557 | 12 | — | 0190-sliders.js |
| curvesBox | 14570 | 8 | — | 0190-sliders.js |
| drawCurves | 14578 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14598 | 10 | — | 0190-sliders.js |
| openPlot | 14608 | 213 | — | 0190-sliders.js |
| openPlotWith | 14829 | 30 | — | 0190-sliders.js |
| askEngine | 14864 | 4 | — | 0190-sliders.js |
| askNumber | 14873 | 4 | — | 0190-sliders.js |
| askText | 14879 | 1 | — | 0190-sliders.js |
| withoutC | 14883 | 8 | — | 0190-sliders.js |
| applyPending | 14892 | 45 | — | 0190-sliders.js |
| compute | 14937 | 98 | — | 0190-sliders.js |
| autoView | 15035 | 50 | — | 0190-sliders.js |
| ctlRoom | 15086 | 4 | — | 0190-sliders.js |
| withoutRoom | 15091 | 5 | — | 0190-sliders.js |
| gifRoom | 15097 | 5 | — | 0190-sliders.js |
| niceStep | 15102 | 6 | — | 0190-sliders.js |
| fmt | 15109 | 7 | — | 0190-sliders.js |
| gridValues | 15118 | 8 | — | 0190-sliders.js |
| viewOk | 15127 | 4 | — | 0190-sliders.js |
| draw | 15131 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15242 | 27 | — | 0190-sliders.js |
| shortValue | 15271 | 10 | — | 0190-sliders.js |
| zoom | 15281 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15312 | 134 | — | 0190-sliders.js |
| showPoint | 15446 | 22 | — | 0190-sliders.js |
| setItems | 15469 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15501 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15549 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15550 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15555 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15571 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15575 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15576 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15591 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15620 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15630 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15655 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15716 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15721 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15722 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15724 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15728 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15739 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15750 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15760 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15786 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15804 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15828 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15840 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15849 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15852 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15854 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15862 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15882 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15905 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15913 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15915 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15929 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15955 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15957 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15963 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15978 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15986 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15988 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16008 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16031 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16037 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16044 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16066 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16097 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16103 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16113 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16145 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16165 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16167 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16177 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16195 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16203 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16210 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16227 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16239 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16252 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16254 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16259 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16265 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16266 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16268 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16269 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16276 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16286 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16294 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16346 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16351 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16359 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16374 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16406 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16475 | 65 | — | 0230-area.js |
| syncAreaBox | 16541 | 8 | — | 0230-area.js |
| setAreaOpen | 16551 | 11 | — | 0230-area.js |
| revToggled | 16564 | 11 | — | 0230-area.js |
| revFailed | 16583 | 6 | — | 0230-area.js |
| revLit | 16589 | 1 | — | 0230-area.js |
| revTo3d | 16590 | 25 | — | 0230-area.js |
| revHint | 16617 | 13 | — | 0230-area.js |
| revReady | 16632 | 7 | — | 0230-area.js |
| buildShapes | 16643 | 27 | — | 0230-area.js |
| buildShapes2d | 16670 | 1 | — | 0230-area.js |
| drawShape2d | 16673 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16685 | 23 | — | 0230-area.js |
| areaG | 16708 | 1 | — | 0230-area.js |
| areaTyped | 16712 | 1 | — | 0230-area.js |
| areaPairChanged | 16713 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16785 | 16 | — | 0230-area.js |
| findCrossings | 16805 | 44 | — | 0230-area.js |
| crossingsOver | 16852 | 12 | — | 0230-area.js |
| niceNumber | 16866 | 14 | — | 0230-area.js |
| short | 16880 | 1 | — | 0230-area.js |
| splitRoots | 16882 | 8 | — | 0230-area.js |
| computeArea | 16893 | 12 | — | 0230-area.js |
| areaNotDrawn | 16906 | 10 | — | 0230-area.js |
| areaKey | 16917 | 4 | — | 0230-area.js |
| showAreaMode | 16921 | 7 | — | 0230-area.js |
| setAreaMode | 16928 | 11 | — | 0230-area.js |
| revealArea | 16940 | 9 | — | 0230-area.js |
| computeAreaOnly | 16950 | 95 | — | 0230-area.js |
| seriesY | 17047 | 11 | — | 0230-area.js |
| drawArea | 17058 | 88 | — | 0230-area.js |
| fmtK | 17147 | 5 | — | 0230-area.js |
| revState | 17153 | 4 | — | 0230-area.js |
| revUndoable | 17157 | 12 | — | 0230-area.js |
| revRestore | 17169 | 7 | — | 0230-area.js |
| revOpen | 17177 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17196 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17197 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17199 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17204 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17216 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17219 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17232 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17247 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17296 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17303 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17310 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17321 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17344 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17365 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17379 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17389 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17393 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17448 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17450 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17596 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17623 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17714 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17860 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17892 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17905 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17921 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17922 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17924 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17936 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17949 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17956 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17960 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17971 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18177 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18194 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18360 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18378 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18381 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18405 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18425 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18432 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18457 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18470 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18536 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18649 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18684 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18697 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18727 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18749 | 1 | — | 0260-volume.js |
| shapeTo3d | 18751 | 7 | — | 0260-volume.js |
| buildVolume3d | 18758 | 146 | — | 0260-volume.js |
| volumeAuto | 18906 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18918 | 7 | — | 0260-volume.js |
| drawSphere | 18927 | 26 | — | 0260-volume.js |
| clearVolume | 18954 | 8 | — | 0260-volume.js |
| setVolumeShade | 18964 | 15 | — | 0260-volume.js |
| solidNow | 18987 | 7 | — | 0260-volume.js |
| showSolidValues | 18994 | 17 | — | 0260-volume.js |
| solidRefresh | 19012 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19017 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19024 | 30 | — | 0260-volume.js |
| volumeSetup | 19055 | 10 | — | 0260-volume.js |
| realRegion | 19075 | 10 | — | 0260-volume.js |
| findRealRegion | 19085 | 58 | — | 0260-volume.js |
| signChanges | 19144 | 9 | — | 0260-volume.js |
| polar | 19153 | 1 | — | 0260-volume.js |
| regionExpr | 19156 | 6 | — | 0260-volume.js |
| regionNumeric | 19164 | 10 | — | 0260-volume.js |
| regionDigits | 19175 | 1 | — | 0260-volume.js |
| regionExact | 19181 | 1 | — | 0260-volume.js |
| regionIntegral | 19184 | 8 | — | 0260-volume.js |
| aboutValue | 19193 | 1 | — | 0260-volume.js |
| computeVolume | 19196 | 32 | — | 0260-volume.js |
| encOffer | 19231 | 9 | — | 0260-volume.js |
| computeSurface | 19242 | 71 | — | 0260-volume.js |
| encD | 19336 | 1 | — | 0260-volume.js |
| encGrid | 19338 | 5 | — | 0260-volume.js |
| encParts | 19344 | 22 | — | 0260-volume.js |
| encEdge | 19368 | 14 | — | 0260-volume.js |
| nearSimples | 19383 | 12 | — | 0260-volume.js |
| nearSimple | 19395 | 1 | — | 0260-volume.js |
| shiftSq | 19397 | 1 | — | 0260-volume.js |
| encValues | 19399 | 1 | — | 0260-volume.js |
| encRound | 19401 | 39 | — | 0260-volume.js |
| encRect | 19442 | 33 | — | 0260-volume.js |
| encSum | 19477 | 28 | — | 0260-volume.js |
| encNumeric | 19507 | 6 | — | 0260-volume.js |
| encText | 19514 | 12 | — | 0260-volume.js |
| encExpr | 19528 | 13 | — | 0260-volume.js |
| encIntegral | 19543 | 20 | — | 0260-volume.js |
| encRegion | 19566 | 34 | — | 0260-volume.js |
| computeEnclosed | 19601 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19691 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19692 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19705 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19717 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19738 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19740 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19840 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19913 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19930 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19930 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19932 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19940 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19955 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19963 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19969 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20004 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20014 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20026 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20110 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20116 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20125 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20204 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20206 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20215 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20240 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20271 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20337 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20357 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20370 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20381 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20382 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20388 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20446 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20447 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20447 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20448 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20449 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20450 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20451 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20488 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20502 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20503 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20509 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20533 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20542 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20577 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20584 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20587 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20594 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20612 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20619 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20647 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20654 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20659 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20660 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20850 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20863 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20913 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20921 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20937 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20971 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20989 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20990 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20997 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21003 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21015 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21020 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21035 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21054 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21075 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21125 | 10 | — | 0290-3d-plot-1.js |
| labText | 21136 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21139 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21140 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21151 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21166 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21171 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21190 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21205 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21234 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21236 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21238 | 1 | — | 0290-3d-plot-1.js |
| digits | 21240 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21250 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21254 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21261 | 29 | — | 0290-3d-plot-1.js |
| digText | 21291 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21300 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21302 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21304 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21308 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21320 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21400 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21409 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21425 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21432 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21605 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21632 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21661 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21682 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21694 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21707 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21720 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21778 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21781 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21810 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21888 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21919 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21960 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22005 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22012 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22018 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22027 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22032 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22038 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22039 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22040 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22044 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22045 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22046 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22054 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22106 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22130 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22187 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22217 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22250 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22274 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22281 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22340 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22347 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22558 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22577 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22620 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22623 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22624 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22626 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22630 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22636 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22751 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22800 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22820 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22955 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22968 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23025 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23146 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23311 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23354 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23555 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23576 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23578 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23589 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23608 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23639 | 1 | — | 0310-3d-plot-3.js |
| pp | 23641 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23644 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23651 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23661 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23668 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23706 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23746 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23754 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23761 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23791 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23793 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23800 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23817 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23831 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23906 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24021 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24091 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24120 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24173 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24198 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24257 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24269 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24521 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24525 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25312 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25325 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25346 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25377 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25597 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25598 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25600 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25609 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25610 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25612 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25615 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25616 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25622 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25633 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25634 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25647 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25680 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25694 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25714 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25737 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25761 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25781 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25798 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25803 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25809 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25823 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25824 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25841 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25867 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25878 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25902 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25915 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25942 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26485 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26491 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26493 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26512 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26570 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26574 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26580 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26588 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26601 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26806 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26868 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26871 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26874 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26875 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26876 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26902 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26909 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26921 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26930 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26950 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26973 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26979 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26983 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27002 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27040 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27084 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27118 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27120 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27121 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27127 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27129 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27141 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27154 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27166 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27177 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27196 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27209 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27231 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27238 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27250 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27255 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27300 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27328 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27343 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27391 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27614 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27639 | 14 | — | 0380-user-definitions.js |
| noteNames | 27654 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27673 | 8 | — | 0380-user-definitions.js |
| noArgument | 27682 | 1 | — | 0380-user-definitions.js |
| savedForm | 27684 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27689 | 30 | — | 0380-user-definitions.js |
| renameDef | 27723 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27734 | 5 | — | 0380-user-definitions.js |
| defsNow | 27740 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27746 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27762 | 1 | — | 0380-user-definitions.js |
| openDefs | 27763 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27918 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27926 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27945 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27973 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27983 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27984 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27993 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28004 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28014 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28058 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28079 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28091 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28104 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28117 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28118 | 28 | — | 0400-history-search-selection.js |
| selKey | 28151 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28152 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28176 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28201 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28209 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28238 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28246 | 12 | — | 0400-history-search-selection.js |
| selMore | 28258 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28331 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28336 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28348 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28349 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28365 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28374 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28404 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28418 | 7 | — | 0410-memory-keys.js |
| showMemory | 28425 | 10 | — | 0410-memory-keys.js |
| memOp | 28441 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28460 | 1 | — | 0410-memory-keys.js |
| memRecall | 28469 | 3 | — | 0410-memory-keys.js |
| memAdd | 28474 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28544 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28550 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28567 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28572 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28589 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28599 | 5 | — | 0420-what-is-new.js |
| CARDS | 28606 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28614 | 5 | — | 0420-what-is-new.js |
| closeNews | 28621 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28622 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28666 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28689 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28690 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28693 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28704 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28706 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28735 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28745 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28750 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28759 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28809 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28811 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28827 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28837 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28847 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28855 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28857 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28878 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28900 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28918 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28927 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28944 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28947 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28953 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28962 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28972 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28983 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29008 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29012 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29019 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29040 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29041 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29055 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29061 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29067 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29082 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29186 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29193 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29221 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29227 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29236 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29243 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29250 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29252 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29258 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29263 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29268 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29269 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29270 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29279 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29284 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29295 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29302 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29326 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29329 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29346 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29377 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29384 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29387 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29390 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29394 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29405 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29424 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29646 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29664 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29666 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29674 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29678 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29685 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29694 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29701 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29708 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29736 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29737 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29741 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29753 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29767 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29829 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29862 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29949 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29962 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29999 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30001 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30003 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30006 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30013 | 1 | — | 0440-everyday-calculations.js |
| grown | 30016 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30018 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30097 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30099 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30138 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30145 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30147 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30148 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30150 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30152 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30154 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30157 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30161 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30161 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30163 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30164 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30165 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30167 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30169 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30182 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30186 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30187 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30191 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30250 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30260 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30270 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30368 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30442 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30491 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30568 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30612 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30622 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30682 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30689 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30691 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30711 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30712 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30713 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30715 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30718 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30719 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30765 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30780 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30784 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30790 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30796 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30843 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30859 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30861 | 5 | — | 0460-statistics-1.js |
| statNum | 30867 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30882 | 5 | — | 0460-statistics-1.js |
| statVal | 30891 | 4 | — | 0460-statistics-1.js |
| statPlain | 30903 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30914 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30926 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30938 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30951 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30958 | 4 | — | 0460-statistics-1.js |
| statMedian | 30968 | 1 | — | 0460-statistics-1.js |
| statSum | 30972 | 5 | — | 0460-statistics-1.js |
| statOne | 30978 | 17 | — | 0460-statistics-1.js |
| allSame | 30998 | 1 | — | 0460-statistics-1.js |
| statLine | 31001 | 17 | — | 0460-statistics-1.js |
| statR2 | 31020 | 10 | — | 0460-statistics-1.js |
| statModels | 31031 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31151 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31165 | 1 | — | 0460-statistics-1.js |
| notePut | 31166 | 1 | — | 0460-statistics-1.js |
| noteSum | 31167 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31168 | 21 | — | 0460-statistics-1.js |
| slipKey | 31217 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31219 | 155 | — | 0460-statistics-1.js |
| importDecode | 31389 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31407 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31428 | 7 | — | 0460-statistics-1.js |
| importParse | 31436 | 33 | — | 0460-statistics-1.js |
| importFailText | 31469 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31480 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31495 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31571 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31595 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31601 | 2 | — | 0460-statistics-1.js |
| noteWord | 31605 | 1 | — | 0460-statistics-1.js |
| noteUses | 31607 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31621 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32315 | 9 | — | 0470-statistics-2.js |
| DISTS | 32325 | 7 | — | 0470-statistics-2.js |
| distCheck | 32334 | 7 | — | 0470-statistics-2.js |
| distPdf | 32342 | 14 | — | 0470-statistics-2.js |
| distMoments | 32377 | 7 | — | 0470-statistics-2.js |
| distRange | 32384 | 8 | — | 0470-statistics-2.js |
| distExpr | 32398 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32415 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32458 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32486 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32502 | 8 | — | 0470-statistics-2.js |
| tickNum | 32510 | 1 | — | 0470-statistics-2.js |
| binStep | 32514 | 10 | — | 0470-statistics-2.js |
| statPoly | 32525 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32546 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32548 | 1 | — | 0470-statistics-2.js |
| statsNow | 32554 | 1 | — | 0470-statistics-2.js |
| statsWith | 32561 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32573 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32596 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32610 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33360 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33364 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33365 | 1 | — | 0470-statistics-2.js |
| unitKind | 33376 | 1 | — | 0470-statistics-2.js |
| convUnits | 33379 | 1 | — | 0470-statistics-2.js |
| unitShort | 33381 | 1 | — | 0470-statistics-2.js |
| unitName | 33383 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33385 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33386 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33388 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33390 | 4 | — | 0470-statistics-2.js |
| plainText | 33400 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33402 | 6 | — | 0470-statistics-2.js |
| currencySign | 33409 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33414 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33416 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33419 | 1 | — | 0470-statistics-2.js |
| unitParts | 33421 | 12 | — | 0470-statistics-2.js |
| unitFind | 33434 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33448 | 33 | — | 0470-statistics-2.js |
| openConverter | 33483 | 5 | — | 0470-statistics-2.js |
| convertPane | 33495 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33502 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33956 | 1 | — | 0480-tools-1.js |
| toolMatches | 33957 | 6 | — | 0480-tools-1.js |
| toolTexts | 33968 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33981 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33990 | 4 | — | 0480-tools-1.js |
| toolMoment | 33999 | 1 | — | 0480-tools-1.js |
| toolCopy | 34000 | 1 | — | 0480-tools-1.js |
| toolKeep | 34001 | 1 | — | 0480-tools-1.js |
| toolMemo | 34003 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34004 | 1 | — | 0480-tools-1.js |
| itApi | 34005 | 8 | — | 0480-tools-1.js |
| loadCAD | 34014 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34020 | 4 | — | 0480-tools-1.js |
| cadApi | 34024 | 12 | — | 0480-tools-1.js |
| openCAD | 34036 | 4 | — | 0480-tools-1.js |
| pickCad | 34042 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34067 | 8 | — | 0480-tools-1.js |
| cadArrived | 34075 | 26 | — | 0480-tools-1.js |
| loadAR | 34102 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34105 | 4 | — | 0480-tools-1.js |
| arApi | 34111 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34118 | 3 | — | 0480-tools-1.js |
| loadTech | 34124 | 4 | — | 0480-tools-1.js |
| jsonOf | 34128 | 1 | — | 0480-tools-1.js |
| techApi | 34129 | 23 | — | 0480-tools-1.js |
| openTech | 34152 | 3 | — | 0480-tools-1.js |
| openToolLine | 34156 | 1 | — | 0480-tools-1.js |
| itKindOf | 34161 | 17 | — | 0480-tools-1.js |
| itWork | 34178 | 4 | — | 0480-tools-1.js |
| itPreview | 34183 | 8 | — | 0480-tools-1.js |
| itCommit | 34192 | 13 | — | 0480-tools-1.js |
| updateItBand | 34208 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34224 | 3 | — | 0480-tools-1.js |
| useTool | 34227 | 11 | — | 0480-tools-1.js |
| toolRow | 34238 | 5 | — | 0480-tools-1.js |
| openTools | 34243 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34309 | 2 | — | 0480-tools-1.js |
| PV | 34312 | 23 | — | 0480-tools-1.js |
| PHYS | 34337 | 146 | — | 0480-tools-1.js |
| sigDigits | 34484 | 8 | — | 0480-tools-1.js |
| sigRound | 34496 | 16 | — | 0480-tools-1.js |
| unitShow | 34513 | 1 | — | 0480-tools-1.js |
| supNum | 34514 | 1 | — | 0480-tools-1.js |
| unitDim | 34517 | 8 | — | 0480-tools-1.js |
| closedExpr | 34528 | 1 | — | 0480-tools-1.js |
| physValue | 34529 | 16 | — | 0480-tools-1.js |
| physParse | 34546 | 6 | — | 0480-tools-1.js |
| physAsk | 34565 | 1 | — | 0480-tools-1.js |
| physGate | 34567 | 21 | — | 0480-tools-1.js |
| physSolve | 34588 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34640 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34837 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34838 | 1 | — | 0480-tools-1.js |
| prRng | 34841 | 5 | — | 0480-tools-1.js |
| prGcd | 34846 | 1 | — | 0480-tools-1.js |
| prQ | 34847 | 1 | — | 0480-tools-1.js |
| prQtext | 34848 | 1 | — | 0480-tools-1.js |
| prPoly | 34851 | 9 | — | 0480-tools-1.js |
| prMake | 34861 | 75 | — | 0480-tools-1.js |
| prSteps | 34937 | 1 | — | 0480-tools-1.js |
| prAsk | 34938 | 6 | — | 0480-tools-1.js |
| prAnswer | 34945 | 8 | — | 0480-tools-1.js |
| prParts | 34954 | 7 | — | 0480-tools-1.js |
| prJudge | 34962 | 23 | — | 0480-tools-1.js |
| prHint | 34986 | 11 | — | 0480-tools-1.js |
| prRedo | 34997 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34998 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34999 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35003 | 2 | — | 0480-tools-1.js |
| prIsIT | 35005 | 1 | — | 0480-tools-1.js |
| prSub | 35006 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35007 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35008 | 76 | — | 0480-tools-1.js |
| prAskIT | 35084 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35110 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35122 | 18 | — | 0480-tools-1.js |
| prHintIT | 35141 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35169 | 32 | — | 0480-tools-1.js |
| itGoName | 35317 | 6 | — | 0490-tools-2.js |
| itGo | 35323 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35328 | 23 | — | 0490-tools-2.js |
| openITIndex | 35351 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35365 | 13 | — | 0490-tools-2.js |
| prPrint | 35378 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35388 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35498 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35582 | 1 | — | 0490-tools-2.js |
| cardOf | 35591 | 1 | — | 0490-tools-2.js |
| levelName | 35592 | 1 | — | 0490-tools-2.js |
| openLearn | 35593 | 30 | — | 0490-tools-2.js |
| cardGraph | 35624 | 37 | — | 0490-tools-2.js |
| cardExample | 35665 | 18 | — | 0490-tools-2.js |
| cardSection | 35683 | 1 | — | 0490-tools-2.js |
| symLearned | 35700 | 1 | — | 0490-tools-2.js |
| symDictInto | 35701 | 25 | — | 0490-tools-2.js |
| symExample | 35730 | 7 | — | 0490-tools-2.js |
| symSlider | 35738 | 28 | — | 0490-tools-2.js |
| openSymCard | 35767 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35794 | 33 | — | 0490-tools-2.js |
| openCard | 35828 | 34 | — | 0490-tools-2.js |
| autoArgs | 35863 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35864 | 27 | — | 0490-tools-2.js |
| keyWhere | 35895 | 8 | — | 0490-tools-2.js |
| howShown | 35903 | 1 | — | 0490-tools-2.js |
| howGo | 35904 | 1 | — | 0490-tools-2.js |
| howRow | 35905 | 9 | — | 0490-tools-2.js |
| cardForLine | 35915 | 24 | — | 0490-tools-2.js |
| cardKeys | 35940 | 1 | — | 0490-tools-2.js |
| cardHow | 35945 | 7 | — | 0490-tools-2.js |
| lsE | 35953 | 1 | — | 0490-tools-2.js |
| lsS | 35954 | 1 | — | 0490-tools-2.js |
| ownText | 35956 | 1 | — | 0490-tools-2.js |
| lessonFill | 35967 | 10 | — | 0490-tools-2.js |
| prHow | 35979 | 1 | — | 0490-tools-2.js |
| unitSheet | 35982 | 10 | — | 0490-tools-2.js |
| newestLine | 35995 | 1 | — | 0490-tools-2.js |
| openToolId | 35996 | 1 | — | 0490-tools-2.js |
| open3dTry | 35997 | 7 | — | 0490-tools-2.js |
| needLine | 36004 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36005 | 36 | — | 0490-tools-2.js |
| openAppCard | 36041 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36060 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36065 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36073 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36085 | 8 | — | 0500-lists.js |
| openLists | 36093 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36117 | 2 | — | 0510-result-actions.js |
| copyActs | 36119 | 1 | — | 0510-result-actions.js |
| valueSheet | 36120 | 6 | — | 0510-result-actions.js |
| resultSheet | 36134 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36147 | 7 | — | 0510-result-actions.js |
| keepResult | 36162 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36172 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36345 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36553 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36596 | 1 | — | 0520-settings.js |
| updateChips | 36597 | 12 | — | 0520-settings.js |
| fitBar | 36617 | 6 | — | 0520-settings.js |
| fitEntry | 36642 | 27 | — | 0520-settings.js |
| fieldInSight | 36671 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36681 | 10 | — | 0520-settings.js |
| precisionOther | 36692 | 6 | — | 0520-settings.js |
| cycle | 36698 | 7 | — | 0520-settings.js |
| quickNow | 36709 | 1 | — | 0520-settings.js |
| quickSheet | 36710 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36732 | 6 | — | 0520-settings.js |
| saveSettings | 36743 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36761 | 5 | — | 0530-about.js |
| shareApp | 36767 | 6 | — | 0530-about.js |
| sendFeedback | 36775 | 9 | — | 0530-about.js |
| openAbout | 36784 | 51 | — | 0530-about.js |
| loadLicenses | 36836 | 10 | — | 0530-about.js |
| openLicenses | 36846 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36875 | 1 | — | 0540-pro.js |
| proPrompt | 36881 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36918 | 5 | — | 0540-pro.js |
| openTerms | 36926 | 1 | — | 0540-pro.js |
| cautionLine | 36932 | 4 | — | 0540-pro.js |
| joinSentences | 36937 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36942 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36954 | 1 | — | 0540-pro.js |
| PRO_LINE | 36956 | 24 | — | 0540-pro.js |
| PRO_INFO | 36981 | 32 | — | 0540-pro.js |
| proFeatures | 37017 | 7 | — | 0540-pro.js |
| proIco | 37047 | 6 | — | 0540-pro.js |
| freeFeatures | 37054 | 6 | — | 0540-pro.js |
| openPro | 37060 | 7 | — | 0540-pro.js |
| proStrip | 37071 | 18 | — | 0540-pro.js |
| fillPro | 37089 | 78 | — | 0540-pro.js |
| buyPro | 37167 | 4 | — | 0540-pro.js |
| restorePro | 37171 | 5 | — | 0540-pro.js |
| proChanged | 37177 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37193 | 30 | — | 0550-export.js |
| plainNumber | 37228 | 4 | — | 0550-export.js |
| clearHistImport | 37240 | 4 | histImport | 0550-export.js |
| importHistory | 37244 | 6 | histImport | 0550-export.js |
| csvContext | 37265 | 6 | — | 0550-export.js |
| readContext | 37271 | 13 | — | 0550-export.js |
| mapSnapshot | 37284 | 1 | — | 0550-export.js |
| fitFormOk | 37289 | 1 | — | 0550-export.js |
| histArith | 37290 | 1 | — | 0550-export.js |
| histValueOk | 37291 | 1 | — | 0550-export.js |
| saysExact | 37294 | 1 | — | 0550-export.js |
| keptValueOk | 37295 | 1 | — | 0550-export.js |
| histDec | 37303 | 1 | — | 0550-export.js |
| histKindCell | 37311 | 1 | — | 0550-export.js |
| histValueCell | 37319 | 1 | — | 0550-export.js |
| histSolFits | 37322 | 9 | — | 0550-export.js |
| histValueFits | 37334 | 21 | — | 0550-export.js |
| histToolFromFile | 37359 | 15 | — | 0550-export.js |
| exprForm | 37378 | 1 | — | 0550-export.js |
| histKeyExpr | 37379 | 1 | — | 0550-export.js |
| histFromComma | 37381 | 7 | — | 0550-export.js |
| histFromFile | 37392 | 6 | — | 0550-export.js |
| histExprFromFile | 37401 | 4 | — | 0550-export.js |
| histMinute | 37407 | 1 | — | 0550-export.js |
| histFileSame | 37420 | 23 | — | 0550-export.js |
| histAnswerKey | 37446 | 6 | — | 0550-export.js |
| histSameLine | 37455 | 2 | — | 0550-export.js |
| renumberRead | 37461 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37476 | 6 | — | 0550-export.js |
| parseHistoryFile | 37483 | 94 | — | 0550-export.js |
| histCsvKey | 37602 | 1 | — | 0550-export.js |
| readHistoryFile | 37611 | 85 | histPinned | 0550-export.js |
| historyFileText | 37700 | 1 | — | 0550-export.js |
| exportHistory | 37703 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37734 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37739 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37747 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37757 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37763 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37772 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37790 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37820 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37843 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37850 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37887 | 7 | — | 0570-back-pause.js |
| resetKeys | 37898 | 5 | — | 0570-back-pause.js |
| resetSheet | 37903 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37928 | 12 | — | 0570-back-pause.js |
| undoReady | 37942 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37946 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37948 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37951 | 7 | — | 0570-back-pause.js |
| resetAll | 37958 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37988 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37997 | 23 | — | 0570-back-pause.js |
| defsOf | 38020 | 1 | — | 0570-back-pause.js |
| namesGone | 38022 | 10 | — | 0570-back-pause.js |
| putBackLater | 38035 | 7 | — | 0570-back-pause.js |
| lostSheet | 38044 | 10 | — | 0570-back-pause.js |
| resetUndo | 38054 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38115 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38124 | 4 | — | 0570-back-pause.js |
| plainObj | 38128 | 1 | — | 0570-back-pause.js |
| keptInner | 38130 | 1 | — | 0570-back-pause.js |
| nameOk | 38132 | 1 | — | 0570-back-pause.js |
| textOk | 38133 | 1 | — | 0570-back-pause.js |
| defVarOk | 38134 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38135 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38138 | 2 | — | 0570-back-pause.js |
| backupValue | 38141 | 57 | — | 0570-back-pause.js |
| backupCheck | 38201 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38250 | 4 | — | 0570-back-pause.js |
| utf8Size | 38275 | 10 | — | 0570-back-pause.js |
| megabytes | 38285 | 1 | — | 0570-back-pause.js |
| groupedInt | 38286 | 1 | — | 0570-back-pause.js |
| backupOver | 38288 | 35 | — | 0570-back-pause.js |
| backupData | 38324 | 24 | — | 0570-back-pause.js |
| backupExport | 38348 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38385 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38399 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38417 | 13 | — | 0570-back-pause.js |
| backupArrived | 38431 | 7 | — | 0570-back-pause.js |
| backupSheet | 38439 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38469 | 1 | — | 0570-back-pause.js |
| defineEach | 38471 | 13 | — | 0570-back-pause.js |
| backupApply | 38484 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38535 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38536 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38569 | 3 | — | 0580-boot.js |
| activeSkin | 38572 | 1 | — | 0580-boot.js |
| skinFace | 38574 | 6 | — | 0580-boot.js |
| openSettingAt | 38581 | 8 | — | 0580-boot.js |
| openThemes | 38590 | 5 | — | 0580-boot.js |
| closeSkinTip | 38600 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38601 | 21 | skinTip | 0580-boot.js |
| tellBars | 38625 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38635 | 7 | — | 0580-boot.js |
| addKeyHint | 38643 | 4 | — | 0580-boot.js |
| syncKeyHints | 38647 | 6 | — | 0580-boot.js |
| fitKeyHints | 38655 | 13 | — | 0580-boot.js |
| applyTheme | 38669 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38700 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38725 | 19 | — | 0580-boot.js |
| chooseLanguage | 38747 | 5 | — | 0580-boot.js |
| langAutoLabel | 38753 | 5 | — | 0580-boot.js |
| langAutoNote | 38758 | 1 | — | 0580-boot.js |
| setLanguage | 38759 | 25 | — | 0580-boot.js |
| boot | 38808 | 29 | — | 0580-boot.js |
| startupMark | 38842 | 8 | — | 0580-boot.js |
| startEngine | 38850 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
