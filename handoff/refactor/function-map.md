# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,455、ページの関数の一番上の関数 1,675、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23412 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31341 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30372 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24804 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5382 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23156 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26242 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32097 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28240 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13952 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34904 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16879 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25456 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22241 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9233 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33149 | 187 | tools | 0480-tools-1.js |
| build3d | 19550 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21234 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20319 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17102 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22033 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11650 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29972 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26595 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32898 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16622 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17665 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4839 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16374 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14654 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11819 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2817 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28474 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10974 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2320 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 26767 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8350 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2782 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26896 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30245 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 8 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12765 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37083 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5330 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5330 | 3 | 2 | commit, commitWork |
| skinTip | 37148 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5330 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12204 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12765 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35787 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3495 | 11 | 1 | startEngine |
| ansNos | 1660 | 10 | 1 | setAnsNos |
| PRO | 1206 | 6 | 1 | proChanged |
| keysFolded | 2364 | 6 | 1 | foldKeys |
| dualKeys | 2320 | 5 | 1 | applyDualKeys |
| histTouching | 1843 | 4 | 1 | histTouchEnd |
| rpnKeys | 2275 | 4 | 1 | buildKeypad |
| digitsSeen | 27678 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35301 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2492 | 2 | 1 | progBand |
| rpnEl | 2692 | 2 | 1 | rpnPaint |
| previewTimer | 3495 | 2 | 1 | exprChanged |
| busyTimer | 5330 | 2 | 1 | commitWork |
| flashTimer | 5673 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |
| fitScales | 809 | 1 | 1 | applyTextSize |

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
| makeKey | 2136 | 46 | — | 0080-elements-1.js |
| bindPress | 2185 | 25 | — | 0080-elements-1.js |
| openVarPop | 2213 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2225 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2231 | 1 | — | 0080-elements-1.js |
| symPage | 2235 | 23 | — | 0080-elements-1.js |
| symFields | 2259 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2276 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2322 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2345 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2346 | 12 | — | 0080-elements-1.js |
| foldKeys | 2365 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2381 | 35 | — | 0080-elements-1.js |
| setPage | 2416 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2429 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2442 | 9 | — | 0080-elements-1.js |
| progOn | 2462 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2463 | 4 | — | 0080-elements-1.js |
| progType | 2468 | 7 | — | 0080-elements-1.js |
| progInt | 2476 | 5 | — | 0080-elements-1.js |
| progParts | 2481 | 11 | — | 0080-elements-1.js |
| progBand | 2493 | 10 | progEl | 0080-elements-1.js |
| progSave | 2503 | 1 | — | 0080-elements-1.js |
| rpnClean | 2519 | 10 | — | 0080-elements-1.js |
| rpnItem | 2530 | 8 | — | 0080-elements-1.js |
| rpnLine | 2539 | 1 | — | 0080-elements-1.js |
| rpnFill | 2541 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2548 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2555 | 1 | — | 0080-elements-1.js |
| rpnSave | 2557 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2558 | 1 | — | 0080-elements-1.js |
| rpnKey | 2562 | 7 | — | 0080-elements-1.js |
| rpnArg | 2572 | 14 | — | 0080-elements-1.js |
| rpnWork | 2589 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2599 | 1 | — | 0080-elements-1.js |
| rpnTake | 2600 | 16 | — | 0080-elements-1.js |
| rpnOp | 2616 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2641 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2652 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2663 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2669 | 7 | — | 0080-elements-1.js |
| rpnShown | 2680 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2693 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2722 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2725 | 6 | — | 0080-elements-1.js |
| progRefresh | 2732 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2737 | 37 | — | 0080-elements-1.js |
| offerUndo | 2783 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2788 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2806 | 8 | — | 0080-elements-1.js |
| nfOpts | 2818 | 1 | — | 0080-elements-1.js |
| tgt | 2822 | 1 | — | 0080-elements-1.js |
| boxed | 2822 | 1 | — | 0080-elements-1.js |
| targetChanged | 2823 | 1 | — | 0080-elements-1.js |
| boxSelected | 2825 | 1 | — | 0080-elements-1.js |
| insert | 2828 | 34 | — | 0080-elements-1.js |
| naturalKey | 2867 | 17 | — | 0080-elements-1.js |
| naturalMove | 2886 | 11 | — | 0080-elements-1.js |
| mlOn | 2905 | 1 | — | 0080-elements-1.js |
| mlSetup | 2916 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2947 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2949 | 1 | — | 0080-elements-1.js |
| mlFromField | 2953 | 22 | — | 0080-elements-1.js |
| mlPlain | 2975 | 5 | — | 0080-elements-1.js |
| mlChanged | 2982 | 9 | — | 0080-elements-1.js |
| mlText | 2991 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2992 | 2 | — | 0080-elements-1.js |
| mlWords | 2995 | 5 | — | 0080-elements-1.js |
| mlInsert | 3001 | 14 | — | 0080-elements-1.js |
| mlAction | 3016 | 8 | — | 0080-elements-1.js |
| action | 3024 | 89 | — | 0080-elements-1.js |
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
| updateMathView | 3573 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3606 | 9 | — | 0090-elements-2.js |
| mathMarks | 3618 | 9 | — | 0090-elements-2.js |
| naturalSource | 3631 | 8 | — | 0090-elements-2.js |
| revealAt | 3639 | 10 | — | 0090-elements-2.js |
| revealIn | 3650 | 5 | — | 0090-elements-2.js |
| inputNotes | 3687 | 75 | — | 0090-elements-2.js |
| withNotes | 3764 | 10 | — | 0090-elements-2.js |
| previewFor | 3776 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3801 | 9 | — | 0090-elements-2.js |
| previewRefs | 3813 | 9 | — | 0090-elements-2.js |
| runPreview | 3822 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3859 | 16 | — | 0090-elements-2.js |
| shownText | 3876 | 6 | — | 0090-elements-2.js |
| displayResult | 3882 | 6 | — | 0090-elements-2.js |
| copyResultText | 3890 | 5 | — | 0090-elements-2.js |
| latexOf | 3898 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3932 | 20 | — | 0090-elements-2.js |
| ungroupText | 3954 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3960 | 4 | — | 0090-elements-2.js |
| resultText | 3964 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3975 | 40 | — | 0090-elements-2.js |
| supText | 4028 | 1 | — | 0090-elements-2.js |
| topApprox | 4030 | 13 | — | 0090-elements-2.js |
| resultLines | 4044 | 7 | — | 0090-elements-2.js |
| hasUnits | 4052 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4058 | 7 | — | 0090-elements-2.js |
| numberNodes | 4068 | 41 | — | 0090-elements-2.js |
| plainInto | 4110 | 14 | — | 0090-elements-2.js |
| groupText | 4130 | 14 | — | 0090-elements-2.js |
| mathWords | 4148 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4212 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4243 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4280 | 7 | — | 0090-elements-2.js |
| showResult | 4287 | 20 | — | 0090-elements-2.js |
| showReply | 4307 | 1 | — | 0090-elements-2.js |
| fitLines | 4310 | 33 | — | 0090-elements-2.js |
| isMathWord | 4346 | 1 | — | 0090-elements-2.js |
| mathResult | 4349 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4560 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4561 | 6 | — | 0090-elements-2.js |
| kindText | 4599 | 7 | — | 0090-elements-2.js |
| localMessage | 4608 | 15 | — | 0090-elements-2.js |
| sayable | 4631 | 1 | — | 0090-elements-2.js |
| POLE | 4632 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4633 | 1 | — | 0090-elements-2.js |
| typedCall | 4635 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4639 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4650 | 1 | — | 0100-giac-1.js |
| casKind | 4654 | 4 | — | 0100-giac-1.js |
| lateReply | 4658 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4660 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4671 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4672 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4682 | 7 | — | 0100-giac-1.js |
| casHint | 4690 | 13 | — | 0100-giac-1.js |
| casLoad | 4706 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4710 | 9 | — | 0100-giac-1.js |
| casFailText | 4721 | 1 | — | 0100-giac-1.js |
| casPlain | 4728 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4729 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4734 | 6 | — | 0100-giac-1.js |
| casChecks | 4743 | 1 | — | 0100-giac-1.js |
| casSame | 4744 | 1 | — | 0100-giac-1.js |
| casClose | 4744 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4745 | 1 | — | 0100-giac-1.js |
| casCheck | 4745 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4752 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4782 | 21 | — | 0100-giac-1.js |
| casAngled | 4808 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4814 | 12 | — | 0100-giac-1.js |
| casSigned | 4829 | 9 | — | 0100-giac-1.js |
| casTry | 4839 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4985 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5008 | 64 | — | 0100-giac-1.js |
| whyNone | 5073 | 6 | — | 0100-giac-1.js |
| topArgs | 5080 | 10 | — | 0100-giac-1.js |
| orderNote | 5092 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5095 | 1 | — | 0100-giac-1.js |
| engineForm | 5096 | 1 | — | 0100-giac-1.js |
| exactAgain | 5107 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5118 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5156 | 15 | — | 0100-giac-1.js |
| quantityName | 5171 | 1 | — | 0100-giac-1.js |
| dimText | 5173 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5185 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5190 | 25 | — | 0100-giac-1.js |
| showPreview | 5223 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5235 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5236 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5237 | 36 | — | 0100-giac-1.js |
| inchHint | 5276 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5287 | 1 | — | 0100-giac-1.js |
| symbolNote | 5290 | 21 | — | 0100-giac-1.js |
| inchNote | 5311 | 11 | — | 0100-giac-1.js |
| cutMessage | 5323 | 6 | — | 0100-giac-1.js |
| later | 5343 | 1 | — | 0100-giac-1.js |
| typedIn | 5344 | 1 | — | 0100-giac-1.js |
| commit | 5359 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5379 | 3 | — | 0100-giac-1.js |
| commitWork | 5382 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5667 | 1 | — | 0100-giac-1.js |
| keptStale | 5668 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5670 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5674 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5683 | 12 | — | 0100-giac-1.js |
| keepLine | 5695 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5736 | 20 | — | 0100-giac-1.js |
| releaseKept | 5758 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5790 | 1 | — | 0100-giac-1.js |
| keptCut | 5797 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5848 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5873 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5883 | 16 | — | 0100-giac-1.js |
| definitionMade | 5899 | 24 | — | 0100-giac-1.js |
| setInput | 5923 | 12 | — | 0100-giac-1.js |
| hasAns | 5941 | 1 | — | 0110-giac-2.js |
| ansResolved | 5942 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5963 | 7 | — | 0110-giac-2.js |
| announce | 5995 | 7 | — | 0110-giac-2.js |
| formBoxes | 6028 | 1 | — | 0110-giac-2.js |
| cfRow | 6030 | 1 | — | 0110-giac-2.js |
| cfCol | 6031 | 1 | — | 0110-giac-2.js |
| cfOp | 6032 | 1 | — | 0110-giac-2.js |
| cfBig | 6033 | 1 | — | 0110-giac-2.js |
| cfT | 6034 | 1 | — | 0110-giac-2.js |
| cfLbl | 6035 | 1 | — | 0110-giac-2.js |
| textWidth | 6135 | 1 | — | 0110-giac-2.js |
| cfTeX | 6137 | 1 | — | 0110-giac-2.js |
| renderTeX | 6138 | 4 | — | 0110-giac-2.js |
| scanBox | 6146 | 11 | — | 0110-giac-2.js |
| boxText | 6158 | 5 | — | 0110-giac-2.js |
| asUnknown | 6166 | 5 | — | 0110-giac-2.js |
| formUnknown | 6174 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6176 | 9 | — | 0110-giac-2.js |
| formVar | 6186 | 5 | — | 0110-giac-2.js |
| formValue | 6191 | 10 | — | 0110-giac-2.js |
| eqNames | 6202 | 4 | — | 0110-giac-2.js |
| countEq | 6206 | 1 | — | 0110-giac-2.js |
| formProblems | 6208 | 36 | — | 0110-giac-2.js |
| formMissing | 6245 | 9 | — | 0110-giac-2.js |
| openForm | 6255 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6378 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6440 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6464 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6514 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6518 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6553 | 7 | — | 0110-giac-2.js |
| showCellPos | 6560 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6565 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6594 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6604 | 1 | — | 0110-giac-2.js |
| buildEquations | 6605 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6639 | 2 | — | 0110-giac-2.js |
| removeEquation | 6641 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6652 | 6 | — | 0110-giac-2.js |
| eqSide | 6659 | 5 | — | 0110-giac-2.js |
| solveExpr | 6664 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6678 | 4 | — | 0110-giac-2.js |
| closeForm | 6682 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6694 | 4 | — | 0110-giac-2.js |
| focusBox | 6701 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6710 | 11 | — | 0110-giac-2.js |
| formEnter | 6724 | 17 | — | 0110-giac-2.js |
| formChanged | 6741 | 68 | — | 0110-giac-2.js |
| revealResult | 6813 | 14 | — | 0110-giac-2.js |
| formInsert | 6828 | 17 | — | 0110-giac-2.js |
| formCalculate | 6845 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6878 | 8 | — | 0110-giac-2.js |
| formRestore | 6886 | 8 | — | 0110-giac-2.js |
| formRemember | 6895 | 19 | — | 0110-giac-2.js |
| keepDraft | 6917 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6922 | 5 | — | 0110-giac-2.js |
| formStep | 6928 | 14 | — | 0110-giac-2.js |
| formClear | 6942 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6953 | 23 | — | 0110-giac-2.js |
| matrixCells | 6977 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6987 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7000 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7017 | 11 | — | 0110-giac-2.js |
| pasteValue | 7030 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7038 | 10 | — | 0110-giac-2.js |
| pastedValues | 7049 | 12 | — | 0110-giac-2.js |
| pasteText | 7063 | 6 | — | 0110-giac-2.js |
| clipApi | 7072 | 1 | — | 0110-giac-2.js |
| clipShow | 7075 | 4 | — | 0110-giac-2.js |
| clipLook | 7079 | 8 | — | 0110-giac-2.js |
| clipPaste | 7087 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7100 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7167 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7176 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7205 | 27 | — | 0110-giac-2.js |
| parseBlock | 7232 | 17 | — | 0110-giac-2.js |
| formPaste | 7249 | 42 | — | 0110-giac-2.js |
| splitTop | 7293 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7304 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7347 | 9 | — | 0110-giac-2.js |
| hasX | 7362 | 1 | — | 0110-giac-2.js |
| r6 | 7363 | 1 | — | 0110-giac-2.js |
| eqVars | 7364 | 4 | — | 0110-giac-2.js |
| formGraphable | 7368 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7388 | 12 | — | 0110-giac-2.js |
| around | 7400 | 1 | — | 0110-giac-2.js |
| pairText | 7401 | 1 | — | 0110-giac-2.js |
| formGraph | 7402 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7486 | 11 | — | 0120-giac-3.js |
| plotSystem | 7498 | 15 | — | 0120-giac-3.js |
| matrixRows | 7524 | 15 | — | 0120-giac-3.js |
| graphRoute | 7539 | 39 | — | 0120-giac-3.js |
| graphOf | 7578 | 23 | — | 0120-giac-3.js |
| graphLabel | 7602 | 2 | — | 0120-giac-3.js |
| plottable | 7609 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7618 | 1 | — | 0120-giac-3.js |
| beforeClose | 7620 | 4 | — | 0120-giac-3.js |
| selectBox | 7626 | 17 | — | 0120-giac-3.js |
| firstPart | 7645 | 1 | — | 0120-giac-3.js |
| referenceParts | 7659 | 1 | — | 0120-giac-3.js |
| referenceText | 7660 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7661 | 1 | — | 0120-giac-3.js |
| lineRefs | 7663 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7664 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7691 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7712 | 22 | — | 0120-giac-3.js |
| putAns | 7738 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7749 | 1 | — | 0120-giac-3.js |
| isOwnName | 7760 | 1 | — | 0120-giac-3.js |
| ansApart | 7761 | 1 | — | 0120-giac-3.js |
| ansFixed | 7762 | 12 | — | 0120-giac-3.js |
| ansNot | 7774 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7788 | 1 | — | 0120-giac-3.js |
| hasConstant | 7819 | 4 | — | 0120-giac-3.js |
| rowValue | 7824 | 9 | — | 0120-giac-3.js |
| insertText | 7836 | 1 | — | 0120-giac-3.js |
| wrapValue | 7837 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7840 | 7 | — | 0120-giac-3.js |
| roundHowText | 7848 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7854 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7860 | 1 | — | 0120-giac-3.js |
| sureZeros | 7865 | 5 | — | 0120-giac-3.js |
| farFrom | 7871 | 8 | — | 0120-giac-3.js |
| halfUlp | 7880 | 1 | — | 0120-giac-3.js |
| keptValue | 7888 | 8 | — | 0120-giac-3.js |
| applyUnc | 7898 | 1 | — | 0120-giac-3.js |
| settlePM | 7903 | 1 | — | 0120-giac-3.js |
| settleUnc | 7908 | 23 | — | 0120-giac-3.js |
| pmRight | 7948 | 1 | — | 0120-giac-3.js |
| lossKind | 7949 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7964 | 1 | — | 0120-giac-3.js |
| lossFound | 7968 | 18 | — | 0120-giac-3.js |
| settleLoss | 7988 | 35 | — | 0120-giac-3.js |
| lossPreview | 8025 | 6 | — | 0120-giac-3.js |
| decParts | 8033 | 1 | — | 0120-giac-3.js |
| sigDigits | 8035 | 1 | — | 0120-giac-3.js |
| roundSig | 8037 | 1 | — | 0120-giac-3.js |
| decAgree | 8039 | 1 | — | 0120-giac-3.js |
| curPrecision | 8041 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8045 | 1 | — | 0120-giac-3.js |
| ansBack | 8061 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8079 | 1 | — | 0120-giac-3.js |
| bigGet | 8085 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8088 | 1 | — | 0120-giac-3.js |
| bigTried | 8089 | 1 | — | 0120-giac-3.js |
| hpGet | 8090 | 1 | — | 0120-giac-3.js |
| selUnc | 8094 | 5 | — | 0120-giac-3.js |
| lineUsable | 8100 | 1 | — | 0120-giac-3.js |
| refApprox | 8102 | 7 | — | 0120-giac-3.js |
| refineRefs | 8113 | 36 | — | 0120-giac-3.js |
| askExact | 8155 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8163 | 10 | — | 0120-giac-3.js |
| knowSure | 8175 | 26 | — | 0120-giac-3.js |
| sureRefs | 8202 | 6 | — | 0120-giac-3.js |
| lineAgain | 8213 | 1 | — | 0120-giac-3.js |
| ungrouped | 8214 | 1 | — | 0120-giac-3.js |
| bigExact | 8215 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8256 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8268 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8274 | 4 | — | 0120-giac-3.js |
| insertResult | 8279 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8317 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8326 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8328 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8334 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8335 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8343 | 1 | — | 0120-giac-3.js |
| renderHistory | 8351 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8390 | 4 | — | 0120-giac-3.js |
| drawOlder | 8394 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8409 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8413 | 12 | — | 0120-giac-3.js |
| historyItem | 8426 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8489 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8515 | 16 | — | 0120-giac-3.js |
| oneItems | 8538 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8539 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8540 | 11 | — | 0120-giac-3.js |
| oneLines | 8551 | 14 | — | 0120-giac-3.js |
| edgeFade | 8567 | 6 | — | 0120-giac-3.js |
| fadeSel | 8577 | 1 | — | 0120-giac-3.js |
| fadesIn | 8578 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8591 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8603 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8634 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8686 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8687 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8695 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8730 | 1 | — | 0120-giac-3.js |
| historyMenu | 8731 | 93 | — | 0120-giac-3.js |
| functionOfX | 8827 | 8 | — | 0120-giac-3.js |
| outerParens | 8836 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8855 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8914 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8924 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8934 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8947 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8951 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8963 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8965 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8978 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8981 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9001 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9007 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9008 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9015 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9045 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9046 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9050 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9068 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9186 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9233 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9424 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9486 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9521 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9542 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10656 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10670 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10673 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10679 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10680 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10697 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10701 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10702 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10714 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10724 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10786 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10826 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10958 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11000 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11007 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11008 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11020 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11021 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11022 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11023 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11029 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11055 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11066 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11080 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11148 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11190 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11199 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11208 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11217 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11227 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11243 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11251 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11257 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11273 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11278 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11290 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11291 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11293 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11296 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11302 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11315 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11316 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11318 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11325 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11343 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11354 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11359 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11373 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11389 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11396 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11404 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11405 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11454 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11456 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11500 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11518 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11526 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11547 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11548 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11561 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11577 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11611 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11625 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11632 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11633 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11645 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11650 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11811 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11821 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11839 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11848 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11869 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11875 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11896 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11902 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11912 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11927 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11959 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11964 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12003 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12033 | 4 | — | 0150-a-line-of-the.js |
| layers | 12037 | 17 | — | 0150-a-line-of-the.js |
| panel | 12056 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12101 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12176 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12184 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12205 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12210 | 14 | — | 0160-examples.js |
| runStarter | 12224 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12234 | 1 | — | 0160-examples.js |
| useExample | 12376 | 5 | — | 0160-examples.js |
| openExamples | 12381 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12415 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12455 | 7 | — | 0170-catalogs.js |
| catName | 12499 | 1 | — | 0170-catalogs.js |
| openCatalog | 12618 | 68 | — | 0170-catalogs.js |
| localName | 12691 | 6 | — | 0170-catalogs.js |
| catalogRow | 12697 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12738 | 11 | — | 0170-catalogs.js |
| useItem | 12749 | 5 | — | 0170-catalogs.js |
| unitText | 12791 | 5 | — | 0170-catalogs.js |
| loadSugData | 12796 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12803 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12831 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12847 | 15 | — | 0170-catalogs.js |
| unitsIn | 12864 | 14 | — | 0170-catalogs.js |
| unitNote | 12878 | 1 | — | 0170-catalogs.js |
| conversionChips | 12913 | 13 | — | 0170-catalogs.js |
| nameChips | 12928 | 40 | — | 0170-catalogs.js |
| unitCategory | 12969 | 4 | — | 0170-catalogs.js |
| showSuggest | 12973 | 11 | — | 0170-catalogs.js |
| applySuggest | 12985 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13012 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13054 | 62 | — | 0170-catalogs.js |
| argContext | 13122 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13140 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13177 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13209 | 1 | — | 0180-plot.js |
| topParts | 13211 | 12 | — | 0180-plot.js |
| topEquals | 13224 | 9 | — | 0180-plot.js |
| polarText | 13234 | 1 | — | 0180-plot.js |
| lineItems | 13236 | 28 | — | 0180-plot.js |
| equal2dKey | 13268 | 1 | — | 0180-plot.js |
| equal2dFor | 13269 | 9 | — | 0180-plot.js |
| plotItems | 13278 | 7 | — | 0180-plot.js |
| itemDefines | 13288 | 1 | — | 0180-plot.js |
| boxKind | 13303 | 1 | — | 0180-plot.js |
| tRange | 13305 | 1 | — | 0180-plot.js |
| sampleCurve | 13307 | 27 | — | 0180-plot.js |
| marchCells | 13336 | 48 | — | 0180-plot.js |
| gridAxis | 13384 | 1 | — | 0180-plot.js |
| computeImplicit | 13386 | 50 | — | 0180-plot.js |
| implicitWindow | 13437 | 8 | — | 0180-plot.js |
| shownExpr | 13448 | 1 | — | 0180-plot.js |
| setItems | 13449 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13489 | 1 | — | 0190-sliders.js |
| sliderLetters | 13491 | 10 | — | 0190-sliders.js |
| withSliders | 13502 | 4 | — | 0190-sliders.js |
| sliderOf | 13509 | 9 | — | 0190-sliders.js |
| sliderSet | 13518 | 5 | — | 0190-sliders.js |
| sliderValues | 13523 | 5 | — | 0190-sliders.js |
| sliderShown | 13528 | 1 | — | 0190-sliders.js |
| sliderBox | 13531 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13659 | 22 | — | 0190-sliders.js |
| sliderGif | 13683 | 39 | — | 0190-sliders.js |
| frameWithBand | 13723 | 12 | — | 0190-sliders.js |
| closedCurve | 13737 | 6 | — | 0190-sliders.js |
| selfCrossings | 13749 | 35 | — | 0190-sliders.js |
| crossesItself | 13784 | 38 | — | 0190-sliders.js |
| overlapShare | 13825 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13861 | 1 | — | 0190-sliders.js |
| curveValue | 13862 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13878 | 23 | — | 0190-sliders.js |
| computeCurves | 13901 | 12 | — | 0190-sliders.js |
| curvesBox | 13914 | 8 | — | 0190-sliders.js |
| drawCurves | 13922 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13942 | 10 | — | 0190-sliders.js |
| openPlot | 13952 | 211 | — | 0190-sliders.js |
| openPlotWith | 14171 | 30 | — | 0190-sliders.js |
| askEngine | 14206 | 4 | — | 0190-sliders.js |
| askNumber | 14215 | 4 | — | 0190-sliders.js |
| askText | 14221 | 1 | — | 0190-sliders.js |
| withoutC | 14225 | 8 | — | 0190-sliders.js |
| applyPending | 14234 | 45 | — | 0190-sliders.js |
| compute | 14279 | 98 | — | 0190-sliders.js |
| autoView | 14377 | 50 | — | 0190-sliders.js |
| ctlRoom | 14428 | 4 | — | 0190-sliders.js |
| withoutRoom | 14433 | 5 | — | 0190-sliders.js |
| gifRoom | 14439 | 5 | — | 0190-sliders.js |
| niceStep | 14444 | 6 | — | 0190-sliders.js |
| fmt | 14451 | 7 | — | 0190-sliders.js |
| gridValues | 14460 | 8 | — | 0190-sliders.js |
| viewOk | 14469 | 4 | — | 0190-sliders.js |
| draw | 14473 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14584 | 27 | — | 0190-sliders.js |
| shortValue | 14613 | 10 | — | 0190-sliders.js |
| zoom | 14623 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14654 | 134 | — | 0190-sliders.js |
| showPoint | 14788 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14814 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14862 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14863 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14868 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14884 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14888 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14889 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14904 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14933 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14943 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14964 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15016 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15020 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15021 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15023 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15027 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15038 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15049 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15059 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15085 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15101 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15122 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15129 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15136 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15155 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15173 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15175 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15188 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15215 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15217 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15222 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15243 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15245 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15265 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15288 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15294 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15301 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15320 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15351 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15363 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15376 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15378 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15383 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15389 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15390 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15392 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15393 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15400 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15411 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15439 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15507 | 62 | — | 0230-area.js |
| syncAreaBox | 15570 | 8 | — | 0230-area.js |
| setAreaOpen | 15580 | 11 | — | 0230-area.js |
| revToggled | 15593 | 11 | — | 0230-area.js |
| revFailed | 15612 | 6 | — | 0230-area.js |
| revLit | 15618 | 1 | — | 0230-area.js |
| revTo3d | 15619 | 25 | — | 0230-area.js |
| revHint | 15646 | 13 | — | 0230-area.js |
| revReady | 15661 | 7 | — | 0230-area.js |
| buildShapes | 15672 | 27 | — | 0230-area.js |
| buildShapes2d | 15699 | 1 | — | 0230-area.js |
| drawShape2d | 15702 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15714 | 23 | — | 0230-area.js |
| areaG | 15737 | 1 | — | 0230-area.js |
| areaTyped | 15741 | 1 | — | 0230-area.js |
| areaPairChanged | 15742 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15814 | 16 | — | 0230-area.js |
| findCrossings | 15834 | 35 | — | 0230-area.js |
| crossingsOver | 15872 | 12 | — | 0230-area.js |
| niceNumber | 15886 | 14 | — | 0230-area.js |
| short | 15900 | 1 | — | 0230-area.js |
| splitRoots | 15902 | 8 | — | 0230-area.js |
| computeArea | 15913 | 11 | — | 0230-area.js |
| areaNotDrawn | 15925 | 10 | — | 0230-area.js |
| areaKey | 15936 | 4 | — | 0230-area.js |
| showAreaMode | 15940 | 7 | — | 0230-area.js |
| setAreaMode | 15947 | 11 | — | 0230-area.js |
| revealArea | 15959 | 9 | — | 0230-area.js |
| computeAreaOnly | 15969 | 75 | — | 0230-area.js |
| seriesY | 16046 | 11 | — | 0230-area.js |
| drawArea | 16057 | 88 | — | 0230-area.js |
| fmtK | 16146 | 5 | — | 0230-area.js |
| revState | 16152 | 4 | — | 0230-area.js |
| revUndoable | 16156 | 12 | — | 0230-area.js |
| revRestore | 16168 | 7 | — | 0230-area.js |
| revOpen | 16176 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16195 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16196 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16198 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16203 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16215 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16218 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16233 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16267 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16274 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16282 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16303 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16313 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16317 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16372 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16374 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16512 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16539 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16622 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16768 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16800 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16813 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16829 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16830 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16832 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16844 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16857 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16864 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16868 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16879 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17085 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17102 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17267 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17285 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17288 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17312 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17332 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17339 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17364 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17377 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17443 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17556 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17591 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17604 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17634 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17656 | 1 | — | 0260-volume.js |
| shapeTo3d | 17658 | 7 | — | 0260-volume.js |
| buildVolume3d | 17665 | 143 | — | 0260-volume.js |
| volumeAuto | 17810 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17822 | 6 | — | 0260-volume.js |
| drawSphere | 17830 | 26 | — | 0260-volume.js |
| clearVolume | 17857 | 8 | — | 0260-volume.js |
| setVolumeShade | 17867 | 15 | — | 0260-volume.js |
| solidNow | 17890 | 7 | — | 0260-volume.js |
| showSolidValues | 17897 | 17 | — | 0260-volume.js |
| solidRefresh | 17915 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17920 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17927 | 30 | — | 0260-volume.js |
| volumeSetup | 17958 | 10 | — | 0260-volume.js |
| realRegion | 17978 | 10 | — | 0260-volume.js |
| findRealRegion | 17988 | 58 | — | 0260-volume.js |
| signChanges | 18047 | 9 | — | 0260-volume.js |
| polar | 18056 | 1 | — | 0260-volume.js |
| regionExpr | 18059 | 6 | — | 0260-volume.js |
| regionNumeric | 18067 | 10 | — | 0260-volume.js |
| regionDigits | 18078 | 1 | — | 0260-volume.js |
| regionExact | 18084 | 1 | — | 0260-volume.js |
| regionIntegral | 18087 | 9 | — | 0260-volume.js |
| aboutValue | 18097 | 1 | — | 0260-volume.js |
| computeVolume | 18100 | 32 | — | 0260-volume.js |
| encOffer | 18135 | 9 | — | 0260-volume.js |
| computeSurface | 18146 | 64 | — | 0260-volume.js |
| encD | 18233 | 1 | — | 0260-volume.js |
| encGrid | 18235 | 5 | — | 0260-volume.js |
| encParts | 18241 | 22 | — | 0260-volume.js |
| encEdge | 18265 | 14 | — | 0260-volume.js |
| nearSimples | 18280 | 12 | — | 0260-volume.js |
| nearSimple | 18292 | 1 | — | 0260-volume.js |
| shiftSq | 18294 | 1 | — | 0260-volume.js |
| encValues | 18296 | 1 | — | 0260-volume.js |
| encRound | 18298 | 39 | — | 0260-volume.js |
| encRect | 18339 | 33 | — | 0260-volume.js |
| encSum | 18374 | 28 | — | 0260-volume.js |
| encNumeric | 18404 | 6 | — | 0260-volume.js |
| encText | 18411 | 12 | — | 0260-volume.js |
| encExpr | 18425 | 13 | — | 0260-volume.js |
| encIntegral | 18440 | 20 | — | 0260-volume.js |
| encRegion | 18463 | 34 | — | 0260-volume.js |
| computeEnclosed | 18498 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18588 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18589 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18602 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18614 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18635 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18637 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18737 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18810 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18827 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18827 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18829 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18836 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18851 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18859 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18865 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18899 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18909 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18921 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19005 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19011 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19020 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19099 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19101 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19110 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19135 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19166 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19232 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19252 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19265 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19276 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19277 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19283 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19341 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19342 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19342 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19343 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19344 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19345 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19346 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19383 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19397 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19398 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19404 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19428 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19437 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19472 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19479 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19482 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19489 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19507 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19511 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19537 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19544 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19549 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19550 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19737 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19750 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19800 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19808 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19824 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19858 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19876 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19877 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19884 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19890 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19902 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19907 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19922 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19941 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19962 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20012 | 10 | — | 0290-3d-plot-1.js |
| labText | 20023 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20026 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20027 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20038 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20053 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20058 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20077 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20092 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20121 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20123 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20125 | 1 | — | 0290-3d-plot-1.js |
| digits | 20127 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20137 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20141 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20148 | 29 | — | 0290-3d-plot-1.js |
| digText | 20178 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20187 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20189 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20191 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20195 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20207 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20287 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20296 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20312 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20319 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20492 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20519 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20548 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20569 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20581 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20594 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20607 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20665 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20668 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20697 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20775 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20806 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20847 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20892 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20899 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20905 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20914 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20919 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20925 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20926 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20927 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20931 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20932 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20933 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20941 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20993 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21017 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21074 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21104 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21137 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21161 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21168 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21227 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21234 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21445 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21464 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21507 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21510 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21511 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21513 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21517 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21523 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21638 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21687 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21707 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21842 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21855 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21912 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22033 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22198 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22241 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22442 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22463 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22465 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22476 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22495 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22526 | 1 | — | 0310-3d-plot-3.js |
| pp | 22528 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22531 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22538 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22548 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22555 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22593 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22633 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22641 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22648 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22678 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22680 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22687 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22704 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22718 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22793 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22908 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22978 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23007 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23060 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23085 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23144 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23156 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23408 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23412 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24199 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24212 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24233 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24264 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24484 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24485 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24487 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24496 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24497 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24499 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24502 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24503 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24509 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24520 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24521 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24534 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24567 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24581 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24601 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24624 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24648 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24669 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24684 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24704 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24730 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24741 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24765 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24778 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24804 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25341 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25347 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25349 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25368 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25426 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25430 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25436 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25444 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25456 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25662 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25665 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25668 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25669 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25670 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25696 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25703 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25715 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25724 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25744 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25767 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25773 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25777 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25796 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25834 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25878 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25912 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25914 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25915 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25921 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25923 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25935 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25948 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25960 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25971 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25990 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26003 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26025 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26032 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26044 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26049 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26094 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26122 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26137 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26174 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26242 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26462 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26487 | 14 | — | 0380-user-definitions.js |
| noteNames | 26502 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26521 | 8 | — | 0380-user-definitions.js |
| noArgument | 26530 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26531 | 27 | — | 0380-user-definitions.js |
| renameDef | 26562 | 9 | — | 0380-user-definitions.js |
| defsNow | 26572 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26578 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26594 | 1 | — | 0380-user-definitions.js |
| openDefs | 26595 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26741 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26749 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26768 | 9 | — | 0390-exchange-rates.js |
| openRates | 26777 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26812 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26822 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26823 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26832 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26843 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26853 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26897 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26918 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26930 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26943 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26956 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26957 | 28 | — | 0400-history-search-selection.js |
| selKey | 26990 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26991 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27015 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27040 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27048 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27077 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27085 | 12 | — | 0400-history-search-selection.js |
| selMore | 27097 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27170 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27175 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27187 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27188 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27204 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27213 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27239 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27265 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27279 | 7 | — | 0410-memory-keys.js |
| showMemory | 27286 | 10 | — | 0410-memory-keys.js |
| memOp | 27302 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27320 | 3 | — | 0410-memory-keys.js |
| memAdd | 27325 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27393 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27407 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27412 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27429 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27439 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27445 | 5 | — | 0420-what-is-new.js |
| closeNews | 27452 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27453 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27509 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27532 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27533 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27536 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27547 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27549 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27578 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27588 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27593 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27602 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27652 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27654 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27670 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27679 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27688 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27706 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27728 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27746 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27755 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27772 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27775 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27781 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27790 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27800 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27811 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27835 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27856 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27857 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27871 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27877 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27883 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27898 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28002 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28009 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28037 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28043 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28052 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28059 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28066 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28068 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28074 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28079 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28084 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28085 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28086 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28095 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28100 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28111 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28118 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28142 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28145 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28162 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28193 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28200 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28203 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28206 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28210 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28221 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28240 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28459 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28477 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28479 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28487 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28490 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28499 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28506 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28513 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28541 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28542 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28546 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28558 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28572 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28634 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28667 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28755 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28768 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28801 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28865 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28867 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28905 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28912 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28914 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28915 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28917 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28917 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28919 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28921 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28924 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28928 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28928 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28930 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28931 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28932 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28934 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28936 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28949 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28953 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28954 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28958 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29017 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29027 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29037 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29135 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29209 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29258 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29332 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29372 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29378 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29436 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29443 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29445 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29465 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29466 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29467 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29469 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29472 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29473 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29519 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29534 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29538 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29544 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29550 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29596 | 1 | — | 0450-conversion.js |
| fuelFrom | 29597 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29600 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29619 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29621 | 5 | — | 0460-statistics-1.js |
| statNum | 29627 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29642 | 5 | — | 0460-statistics-1.js |
| statVal | 29651 | 4 | — | 0460-statistics-1.js |
| statPlain | 29663 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29674 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29686 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29698 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29711 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29718 | 4 | — | 0460-statistics-1.js |
| statMedian | 29728 | 1 | — | 0460-statistics-1.js |
| statSum | 29732 | 5 | — | 0460-statistics-1.js |
| statOne | 29738 | 17 | — | 0460-statistics-1.js |
| allSame | 29758 | 1 | — | 0460-statistics-1.js |
| statLine | 29761 | 17 | — | 0460-statistics-1.js |
| statR2 | 29780 | 10 | — | 0460-statistics-1.js |
| statModels | 29791 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29908 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29921 | 21 | — | 0460-statistics-1.js |
| slipKey | 29970 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29972 | 155 | — | 0460-statistics-1.js |
| importDecode | 30142 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30159 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30180 | 7 | — | 0460-statistics-1.js |
| importParse | 30188 | 33 | — | 0460-statistics-1.js |
| importFailText | 30221 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30232 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30247 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30322 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30346 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30352 | 2 | — | 0460-statistics-1.js |
| noteWord | 30356 | 1 | — | 0460-statistics-1.js |
| noteUses | 30358 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30372 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31046 | 9 | — | 0460-statistics-1.js |
| DISTS | 31056 | 7 | — | 0460-statistics-1.js |
| distCheck | 31065 | 7 | — | 0460-statistics-1.js |
| distPdf | 31073 | 14 | — | 0460-statistics-1.js |
| distMoments | 31108 | 7 | — | 0470-statistics-2.js |
| distRange | 31115 | 8 | — | 0470-statistics-2.js |
| distExpr | 31129 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31146 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31189 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31217 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31233 | 8 | — | 0470-statistics-2.js |
| tickNum | 31241 | 1 | — | 0470-statistics-2.js |
| binStep | 31245 | 10 | — | 0470-statistics-2.js |
| statPoly | 31256 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31277 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31279 | 1 | — | 0470-statistics-2.js |
| statsNow | 31285 | 1 | — | 0470-statistics-2.js |
| statsWith | 31292 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31304 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31327 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31341 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32083 | 5 | — | 0470-statistics-2.js |
| convertPane | 32090 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32097 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32521 | 1 | — | 0480-tools-1.js |
| toolMatches | 32522 | 6 | — | 0480-tools-1.js |
| toolTexts | 32533 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32546 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32555 | 4 | — | 0480-tools-1.js |
| toolMoment | 32564 | 1 | — | 0480-tools-1.js |
| toolCopy | 32565 | 1 | — | 0480-tools-1.js |
| toolKeep | 32566 | 1 | — | 0480-tools-1.js |
| toolMemo | 32568 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32569 | 1 | — | 0480-tools-1.js |
| itApi | 32570 | 8 | — | 0480-tools-1.js |
| loadCAD | 32579 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32585 | 4 | — | 0480-tools-1.js |
| cadApi | 32589 | 12 | — | 0480-tools-1.js |
| openCAD | 32601 | 4 | — | 0480-tools-1.js |
| pickCad | 32607 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32632 | 8 | — | 0480-tools-1.js |
| cadArrived | 32640 | 26 | — | 0480-tools-1.js |
| loadAR | 32667 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32670 | 4 | — | 0480-tools-1.js |
| arApi | 32676 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32683 | 3 | — | 0480-tools-1.js |
| loadTech | 32689 | 4 | — | 0480-tools-1.js |
| jsonOf | 32693 | 1 | — | 0480-tools-1.js |
| techApi | 32694 | 23 | — | 0480-tools-1.js |
| openTech | 32717 | 3 | — | 0480-tools-1.js |
| openToolLine | 32721 | 1 | — | 0480-tools-1.js |
| itKindOf | 32726 | 15 | — | 0480-tools-1.js |
| itWork | 32741 | 4 | — | 0480-tools-1.js |
| itPreview | 32746 | 8 | — | 0480-tools-1.js |
| itCommit | 32755 | 11 | — | 0480-tools-1.js |
| updateItBand | 32769 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32785 | 3 | — | 0480-tools-1.js |
| useTool | 32788 | 11 | — | 0480-tools-1.js |
| toolRow | 32799 | 5 | — | 0480-tools-1.js |
| openTools | 32804 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32870 | 2 | — | 0480-tools-1.js |
| PV | 32873 | 23 | — | 0480-tools-1.js |
| PHYS | 32898 | 144 | — | 0480-tools-1.js |
| sigDigits | 33043 | 8 | — | 0480-tools-1.js |
| sigRound | 33053 | 13 | — | 0480-tools-1.js |
| unitShow | 33067 | 1 | — | 0480-tools-1.js |
| supNum | 33068 | 1 | — | 0480-tools-1.js |
| unitDim | 33071 | 8 | — | 0480-tools-1.js |
| closedExpr | 33082 | 1 | — | 0480-tools-1.js |
| physValue | 33083 | 16 | — | 0480-tools-1.js |
| physParse | 33100 | 6 | — | 0480-tools-1.js |
| physSolve | 33107 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33149 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33344 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33345 | 1 | — | 0480-tools-1.js |
| prRng | 33348 | 5 | — | 0480-tools-1.js |
| prGcd | 33353 | 1 | — | 0480-tools-1.js |
| prQ | 33354 | 1 | — | 0480-tools-1.js |
| prQtext | 33355 | 1 | — | 0480-tools-1.js |
| prPoly | 33358 | 9 | — | 0480-tools-1.js |
| prMake | 33368 | 75 | — | 0480-tools-1.js |
| prSteps | 33444 | 1 | — | 0480-tools-1.js |
| prAsk | 33445 | 6 | — | 0480-tools-1.js |
| prAnswer | 33452 | 8 | — | 0480-tools-1.js |
| prParts | 33461 | 7 | — | 0480-tools-1.js |
| prJudge | 33469 | 23 | — | 0480-tools-1.js |
| prHint | 33493 | 11 | — | 0480-tools-1.js |
| prRedo | 33504 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33505 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33506 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33510 | 2 | — | 0480-tools-1.js |
| prIsIT | 33512 | 1 | — | 0480-tools-1.js |
| prSub | 33513 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33514 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33515 | 76 | — | 0480-tools-1.js |
| prAskIT | 33591 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33617 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33629 | 18 | — | 0480-tools-1.js |
| prHintIT | 33648 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33676 | 32 | — | 0480-tools-1.js |
| itGoName | 33824 | 6 | — | 0490-tools-2.js |
| itGo | 33830 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33835 | 23 | — | 0490-tools-2.js |
| openITIndex | 33858 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33872 | 13 | — | 0490-tools-2.js |
| prPrint | 33885 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33895 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 34005 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34089 | 1 | — | 0490-tools-2.js |
| cardOf | 34098 | 1 | — | 0490-tools-2.js |
| levelName | 34099 | 1 | — | 0490-tools-2.js |
| openLearn | 34100 | 30 | — | 0490-tools-2.js |
| cardGraph | 34131 | 37 | — | 0490-tools-2.js |
| cardExample | 34172 | 18 | — | 0490-tools-2.js |
| cardSection | 34190 | 1 | — | 0490-tools-2.js |
| symLearned | 34207 | 1 | — | 0490-tools-2.js |
| symDictInto | 34208 | 25 | — | 0490-tools-2.js |
| symExample | 34237 | 7 | — | 0490-tools-2.js |
| symSlider | 34245 | 28 | — | 0490-tools-2.js |
| openSymCard | 34274 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34301 | 33 | — | 0490-tools-2.js |
| openCard | 34335 | 34 | — | 0490-tools-2.js |
| autoArgs | 34370 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34380 | 27 | — | 0490-tools-2.js |
| keyWhere | 34411 | 8 | — | 0490-tools-2.js |
| howShown | 34419 | 1 | — | 0490-tools-2.js |
| howGo | 34420 | 1 | — | 0490-tools-2.js |
| howRow | 34421 | 9 | — | 0490-tools-2.js |
| cardForLine | 34431 | 24 | — | 0490-tools-2.js |
| cardKeys | 34456 | 1 | — | 0490-tools-2.js |
| cardHow | 34461 | 7 | — | 0490-tools-2.js |
| lsE | 34469 | 1 | — | 0490-tools-2.js |
| lsS | 34470 | 1 | — | 0490-tools-2.js |
| ownText | 34472 | 1 | — | 0490-tools-2.js |
| lessonFill | 34483 | 10 | — | 0490-tools-2.js |
| prHow | 34495 | 1 | — | 0490-tools-2.js |
| unitSheet | 34498 | 10 | — | 0490-tools-2.js |
| newestLine | 34511 | 1 | — | 0490-tools-2.js |
| openToolId | 34512 | 1 | — | 0490-tools-2.js |
| open3dTry | 34513 | 7 | — | 0490-tools-2.js |
| needLine | 34520 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34521 | 36 | — | 0490-tools-2.js |
| openAppCard | 34557 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34576 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34581 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34589 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34601 | 8 | — | 0500-lists.js |
| openLists | 34609 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34619 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34686 | 2 | — | 0510-result-actions.js |
| copyActs | 34688 | 1 | — | 0510-result-actions.js |
| valueSheet | 34689 | 6 | — | 0510-result-actions.js |
| resultSheet | 34703 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34716 | 7 | — | 0510-result-actions.js |
| keepResult | 34730 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34904 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35112 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35154 | 1 | — | 0520-settings.js |
| updateChips | 35155 | 12 | — | 0520-settings.js |
| fitBar | 35175 | 6 | — | 0520-settings.js |
| fitEntry | 35200 | 26 | — | 0520-settings.js |
| fieldInSight | 35228 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35238 | 10 | — | 0520-settings.js |
| precisionOther | 35249 | 6 | — | 0520-settings.js |
| cycle | 35255 | 7 | — | 0520-settings.js |
| quickNow | 35266 | 1 | — | 0520-settings.js |
| quickSheet | 35267 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35289 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35311 | 5 | — | 0530-about.js |
| shareApp | 35317 | 6 | — | 0530-about.js |
| sendFeedback | 35325 | 9 | — | 0530-about.js |
| openAbout | 35334 | 51 | — | 0530-about.js |
| loadLicenses | 35386 | 10 | — | 0530-about.js |
| openLicenses | 35396 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35425 | 1 | — | 0540-pro.js |
| proPrompt | 35431 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35468 | 5 | — | 0540-pro.js |
| openTerms | 35476 | 1 | — | 0540-pro.js |
| cautionLine | 35482 | 4 | — | 0540-pro.js |
| joinSentences | 35487 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35492 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35504 | 1 | — | 0540-pro.js |
| PRO_LINE | 35506 | 24 | — | 0540-pro.js |
| PRO_INFO | 35531 | 32 | — | 0540-pro.js |
| proFeatures | 35567 | 7 | — | 0540-pro.js |
| proIco | 35597 | 6 | — | 0540-pro.js |
| freeFeatures | 35604 | 6 | — | 0540-pro.js |
| openPro | 35610 | 7 | — | 0540-pro.js |
| proStrip | 35621 | 18 | — | 0540-pro.js |
| fillPro | 35639 | 78 | — | 0540-pro.js |
| buyPro | 35717 | 4 | — | 0540-pro.js |
| restorePro | 35721 | 5 | — | 0540-pro.js |
| proChanged | 35727 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35743 | 30 | — | 0550-export.js |
| plainNumber | 35778 | 4 | — | 0550-export.js |
| clearHistImport | 35790 | 4 | histImport | 0550-export.js |
| importHistory | 35794 | 6 | histImport | 0550-export.js |
| csvContext | 35815 | 6 | — | 0550-export.js |
| readContext | 35821 | 13 | — | 0550-export.js |
| mapSnapshot | 35834 | 1 | — | 0550-export.js |
| fitFormOk | 35839 | 1 | — | 0550-export.js |
| histArith | 35840 | 1 | — | 0550-export.js |
| histValueOk | 35841 | 1 | — | 0550-export.js |
| saysExact | 35844 | 1 | — | 0550-export.js |
| keptValueOk | 35845 | 1 | — | 0550-export.js |
| histDec | 35853 | 1 | — | 0550-export.js |
| histKindCell | 35861 | 1 | — | 0550-export.js |
| histValueCell | 35869 | 1 | — | 0550-export.js |
| histSolFits | 35872 | 9 | — | 0550-export.js |
| histValueFits | 35884 | 21 | — | 0550-export.js |
| histToolFromFile | 35909 | 15 | — | 0550-export.js |
| exprForm | 35928 | 1 | — | 0550-export.js |
| histKeyExpr | 35929 | 1 | — | 0550-export.js |
| histFromComma | 35931 | 7 | — | 0550-export.js |
| histFromFile | 35942 | 6 | — | 0550-export.js |
| histExprFromFile | 35951 | 4 | — | 0550-export.js |
| histMinute | 35957 | 1 | — | 0550-export.js |
| histFileSame | 35970 | 23 | — | 0550-export.js |
| histAnswerKey | 35996 | 6 | — | 0550-export.js |
| histSameLine | 36005 | 2 | — | 0550-export.js |
| renumberRead | 36011 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36026 | 6 | — | 0550-export.js |
| parseHistoryFile | 36033 | 94 | — | 0550-export.js |
| histCsvKey | 36152 | 1 | — | 0550-export.js |
| readHistoryFile | 36161 | 85 | histPinned | 0550-export.js |
| historyFileText | 36250 | 1 | — | 0550-export.js |
| exportHistory | 36253 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36284 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36289 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36297 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36307 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36313 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36322 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36340 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36370 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36393 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36400 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36436 | 7 | — | 0570-back-pause.js |
| resetKeys | 36447 | 5 | — | 0570-back-pause.js |
| resetSheet | 36452 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36477 | 12 | — | 0570-back-pause.js |
| undoReady | 36491 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36495 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36497 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36500 | 7 | — | 0570-back-pause.js |
| resetAll | 36507 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36537 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36546 | 23 | — | 0570-back-pause.js |
| defsOf | 36569 | 1 | — | 0570-back-pause.js |
| namesGone | 36571 | 10 | — | 0570-back-pause.js |
| putBackLater | 36584 | 7 | — | 0570-back-pause.js |
| lostSheet | 36593 | 10 | — | 0570-back-pause.js |
| resetUndo | 36603 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36664 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36673 | 4 | — | 0570-back-pause.js |
| plainObj | 36677 | 1 | — | 0570-back-pause.js |
| keptInner | 36679 | 1 | — | 0570-back-pause.js |
| nameOk | 36681 | 1 | — | 0570-back-pause.js |
| textOk | 36682 | 1 | — | 0570-back-pause.js |
| defVarOk | 36683 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36684 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36687 | 2 | — | 0570-back-pause.js |
| backupValue | 36690 | 57 | — | 0570-back-pause.js |
| backupCheck | 36750 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36799 | 4 | — | 0570-back-pause.js |
| utf8Size | 36824 | 10 | — | 0570-back-pause.js |
| megabytes | 36834 | 1 | — | 0570-back-pause.js |
| groupedInt | 36835 | 1 | — | 0570-back-pause.js |
| backupOver | 36837 | 35 | — | 0570-back-pause.js |
| backupData | 36873 | 24 | — | 0570-back-pause.js |
| backupExport | 36897 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36934 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36948 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36966 | 13 | — | 0570-back-pause.js |
| backupArrived | 36980 | 7 | — | 0570-back-pause.js |
| backupSheet | 36988 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37018 | 1 | — | 0570-back-pause.js |
| defineEach | 37020 | 13 | — | 0570-back-pause.js |
| backupApply | 37033 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37084 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37085 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37118 | 3 | — | 0580-boot.js |
| activeSkin | 37121 | 1 | — | 0580-boot.js |
| skinFace | 37123 | 6 | — | 0580-boot.js |
| openSettingAt | 37130 | 8 | — | 0580-boot.js |
| openThemes | 37139 | 5 | — | 0580-boot.js |
| closeSkinTip | 37149 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37150 | 21 | skinTip | 0580-boot.js |
| tellBars | 37174 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37184 | 7 | — | 0580-boot.js |
| addKeyHint | 37192 | 4 | — | 0580-boot.js |
| syncKeyHints | 37196 | 6 | — | 0580-boot.js |
| fitKeyHints | 37204 | 13 | — | 0580-boot.js |
| applyTheme | 37218 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37249 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37273 | 19 | — | 0580-boot.js |
| chooseLanguage | 37295 | 5 | — | 0580-boot.js |
| langAutoLabel | 37301 | 5 | — | 0580-boot.js |
| langAutoNote | 37306 | 1 | — | 0580-boot.js |
| setLanguage | 37307 | 25 | — | 0580-boot.js |
| boot | 37356 | 29 | — | 0580-boot.js |
| startupMark | 37390 | 8 | — | 0580-boot.js |
| startEngine | 37398 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
