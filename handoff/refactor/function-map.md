# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,447、ページの関数の一番上の関数 1,673、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23405 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31334 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30365 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24797 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5381 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 23149 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26235 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| buildConverter | 32090 | 218 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 28233 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13945 | 211 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34897 | 208 | settings | 0520-settings.js |
| curveSolidShape | 16872 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25449 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22234 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9232 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 33142 | 187 | tools | 0480-tools-1.js |
| build3d | 19543 | 186 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21227 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20312 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17095 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22026 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11644 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29965 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26588 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32891 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16615 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17658 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4839 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16367 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14647 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11812 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1820 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2817 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28467 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1642 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10973 | 38 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1827 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2320 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 26760 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8349 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2782 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26889 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 30238 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1824 | 53 | 2 | keepLine, releaseKept |
| histSel | 1802 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1829 | 8 | 2 | liveCell, liveCellOff |
| page | 2111 | 7 | 2 | setPage, settingsChanged |
| sugData | 12758 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1804 | 5 | 2 | memAdd, memOp |
| backupTip | 37075 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1802 | 4 | 2 | closeNews, showNews |
| fromBand | 1830 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5330 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5330 | 3 | 2 | commit, commitWork |
| skinTip | 37140 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1802 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1829 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1900 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1828 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5330 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12197 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12758 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35779 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27671 | 4 | 1 | digitsMark |
| histReveal | 1833 | 3 | 1 | revealHistLine |
| pinch | 1960 | 3 | 1 | bindPinch |
| engineName | 35293 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1828 | 2 | 1 | showPreview |
| progEl | 2492 | 2 | 1 | progBand |
| rpnEl | 2692 | 2 | 1 | rpnPaint |
| previewTimer | 3495 | 2 | 1 | exprChanged |
| busyTimer | 5330 | 2 | 1 | commitWork |
| flashTimer | 5672 | 2 | 1 | flashRecorded |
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
| commit | 5358 | 17 | committing, stopping | 0100-giac-1.js |
| exactCame | 5378 | 3 | — | 0100-giac-1.js |
| commitWork | 5381 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5666 | 1 | — | 0100-giac-1.js |
| keptStale | 5667 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5669 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5673 | 7 | flashTimer | 0100-giac-1.js |
| keptShow | 5682 | 12 | — | 0100-giac-1.js |
| keepLine | 5694 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5735 | 20 | — | 0100-giac-1.js |
| releaseKept | 5757 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5789 | 1 | — | 0100-giac-1.js |
| keptCut | 5796 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5847 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5872 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5882 | 16 | — | 0100-giac-1.js |
| definitionMade | 5898 | 24 | — | 0100-giac-1.js |
| setInput | 5922 | 12 | — | 0100-giac-1.js |
| hasAns | 5940 | 1 | — | 0110-giac-2.js |
| ansResolved | 5941 | 14 | — | 0110-giac-2.js |
| nativeFailed | 5962 | 7 | — | 0110-giac-2.js |
| announce | 5994 | 7 | — | 0110-giac-2.js |
| formBoxes | 6027 | 1 | — | 0110-giac-2.js |
| cfRow | 6029 | 1 | — | 0110-giac-2.js |
| cfCol | 6030 | 1 | — | 0110-giac-2.js |
| cfOp | 6031 | 1 | — | 0110-giac-2.js |
| cfBig | 6032 | 1 | — | 0110-giac-2.js |
| cfT | 6033 | 1 | — | 0110-giac-2.js |
| cfLbl | 6034 | 1 | — | 0110-giac-2.js |
| textWidth | 6134 | 1 | — | 0110-giac-2.js |
| cfTeX | 6136 | 1 | — | 0110-giac-2.js |
| renderTeX | 6137 | 4 | — | 0110-giac-2.js |
| scanBox | 6145 | 11 | — | 0110-giac-2.js |
| boxText | 6157 | 5 | — | 0110-giac-2.js |
| asUnknown | 6165 | 5 | — | 0110-giac-2.js |
| formUnknown | 6173 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6175 | 9 | — | 0110-giac-2.js |
| formVar | 6185 | 5 | — | 0110-giac-2.js |
| formValue | 6190 | 10 | — | 0110-giac-2.js |
| eqNames | 6201 | 4 | — | 0110-giac-2.js |
| countEq | 6205 | 1 | — | 0110-giac-2.js |
| formProblems | 6207 | 36 | — | 0110-giac-2.js |
| formMissing | 6244 | 9 | — | 0110-giac-2.js |
| openForm | 6254 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6377 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6439 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6463 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6513 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6517 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6552 | 7 | — | 0110-giac-2.js |
| showCellPos | 6559 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6564 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6593 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6603 | 1 | — | 0110-giac-2.js |
| buildEquations | 6604 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6638 | 2 | — | 0110-giac-2.js |
| removeEquation | 6640 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6651 | 6 | — | 0110-giac-2.js |
| eqSide | 6658 | 5 | — | 0110-giac-2.js |
| solveExpr | 6663 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6677 | 4 | — | 0110-giac-2.js |
| closeForm | 6681 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6693 | 4 | — | 0110-giac-2.js |
| focusBox | 6700 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6709 | 11 | — | 0110-giac-2.js |
| formEnter | 6723 | 17 | — | 0110-giac-2.js |
| formChanged | 6740 | 68 | — | 0110-giac-2.js |
| revealResult | 6812 | 14 | — | 0110-giac-2.js |
| formInsert | 6827 | 17 | — | 0110-giac-2.js |
| formCalculate | 6844 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6877 | 8 | — | 0110-giac-2.js |
| formRestore | 6885 | 8 | — | 0110-giac-2.js |
| formRemember | 6894 | 19 | — | 0110-giac-2.js |
| keepDraft | 6916 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6921 | 5 | — | 0110-giac-2.js |
| formStep | 6927 | 14 | — | 0110-giac-2.js |
| formClear | 6941 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6952 | 23 | — | 0110-giac-2.js |
| matrixCells | 6976 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6986 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6999 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7016 | 11 | — | 0110-giac-2.js |
| pasteValue | 7029 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7037 | 10 | — | 0110-giac-2.js |
| pastedValues | 7048 | 12 | — | 0110-giac-2.js |
| pasteText | 7062 | 6 | — | 0110-giac-2.js |
| clipApi | 7071 | 1 | — | 0110-giac-2.js |
| clipShow | 7074 | 4 | — | 0110-giac-2.js |
| clipLook | 7078 | 8 | — | 0110-giac-2.js |
| clipPaste | 7086 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7099 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7166 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7175 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7204 | 27 | — | 0110-giac-2.js |
| parseBlock | 7231 | 17 | — | 0110-giac-2.js |
| formPaste | 7248 | 42 | — | 0110-giac-2.js |
| splitTop | 7292 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7303 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7346 | 9 | — | 0110-giac-2.js |
| hasX | 7361 | 1 | — | 0110-giac-2.js |
| r6 | 7362 | 1 | — | 0110-giac-2.js |
| eqVars | 7363 | 4 | — | 0110-giac-2.js |
| formGraphable | 7367 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7387 | 12 | — | 0110-giac-2.js |
| around | 7399 | 1 | — | 0110-giac-2.js |
| pairText | 7400 | 1 | — | 0110-giac-2.js |
| formGraph | 7401 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7485 | 11 | — | 0120-giac-3.js |
| plotSystem | 7497 | 15 | — | 0120-giac-3.js |
| matrixRows | 7523 | 15 | — | 0120-giac-3.js |
| graphRoute | 7538 | 39 | — | 0120-giac-3.js |
| graphOf | 7577 | 23 | — | 0120-giac-3.js |
| graphLabel | 7601 | 2 | — | 0120-giac-3.js |
| plottable | 7608 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7617 | 1 | — | 0120-giac-3.js |
| beforeClose | 7619 | 4 | — | 0120-giac-3.js |
| selectBox | 7625 | 17 | — | 0120-giac-3.js |
| firstPart | 7644 | 1 | — | 0120-giac-3.js |
| referenceParts | 7658 | 1 | — | 0120-giac-3.js |
| referenceText | 7659 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7660 | 1 | — | 0120-giac-3.js |
| lineRefs | 7662 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7663 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7690 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7711 | 22 | — | 0120-giac-3.js |
| putAns | 7737 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7748 | 1 | — | 0120-giac-3.js |
| isOwnName | 7759 | 1 | — | 0120-giac-3.js |
| ansApart | 7760 | 1 | — | 0120-giac-3.js |
| ansFixed | 7761 | 12 | — | 0120-giac-3.js |
| ansNot | 7773 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7787 | 1 | — | 0120-giac-3.js |
| hasConstant | 7818 | 4 | — | 0120-giac-3.js |
| rowValue | 7823 | 9 | — | 0120-giac-3.js |
| insertText | 7835 | 1 | — | 0120-giac-3.js |
| wrapValue | 7836 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7839 | 7 | — | 0120-giac-3.js |
| roundHowText | 7847 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7853 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7859 | 1 | — | 0120-giac-3.js |
| sureZeros | 7864 | 5 | — | 0120-giac-3.js |
| farFrom | 7870 | 8 | — | 0120-giac-3.js |
| halfUlp | 7879 | 1 | — | 0120-giac-3.js |
| keptValue | 7887 | 8 | — | 0120-giac-3.js |
| applyUnc | 7897 | 1 | — | 0120-giac-3.js |
| settlePM | 7902 | 1 | — | 0120-giac-3.js |
| settleUnc | 7907 | 23 | — | 0120-giac-3.js |
| pmRight | 7947 | 1 | — | 0120-giac-3.js |
| lossKind | 7948 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7963 | 1 | — | 0120-giac-3.js |
| lossFound | 7967 | 18 | — | 0120-giac-3.js |
| settleLoss | 7987 | 35 | — | 0120-giac-3.js |
| lossPreview | 8024 | 6 | — | 0120-giac-3.js |
| decParts | 8032 | 1 | — | 0120-giac-3.js |
| sigDigits | 8034 | 1 | — | 0120-giac-3.js |
| roundSig | 8036 | 1 | — | 0120-giac-3.js |
| decAgree | 8038 | 1 | — | 0120-giac-3.js |
| curPrecision | 8040 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8044 | 1 | — | 0120-giac-3.js |
| ansBack | 8060 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8078 | 1 | — | 0120-giac-3.js |
| bigGet | 8084 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8087 | 1 | — | 0120-giac-3.js |
| bigTried | 8088 | 1 | — | 0120-giac-3.js |
| hpGet | 8089 | 1 | — | 0120-giac-3.js |
| selUnc | 8093 | 5 | — | 0120-giac-3.js |
| lineUsable | 8099 | 1 | — | 0120-giac-3.js |
| refApprox | 8101 | 7 | — | 0120-giac-3.js |
| refineRefs | 8112 | 36 | — | 0120-giac-3.js |
| askExact | 8154 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8162 | 10 | — | 0120-giac-3.js |
| knowSure | 8174 | 26 | — | 0120-giac-3.js |
| sureRefs | 8201 | 6 | — | 0120-giac-3.js |
| lineAgain | 8212 | 1 | — | 0120-giac-3.js |
| ungrouped | 8213 | 1 | — | 0120-giac-3.js |
| bigExact | 8214 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8255 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8267 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8273 | 4 | — | 0120-giac-3.js |
| insertResult | 8278 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8316 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8325 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8327 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8333 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8334 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8342 | 1 | — | 0120-giac-3.js |
| renderHistory | 8350 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8389 | 4 | — | 0120-giac-3.js |
| drawOlder | 8393 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8408 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8412 | 12 | — | 0120-giac-3.js |
| historyItem | 8425 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8488 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8514 | 16 | — | 0120-giac-3.js |
| oneItems | 8537 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8538 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8539 | 11 | — | 0120-giac-3.js |
| oneLines | 8550 | 14 | — | 0120-giac-3.js |
| edgeFade | 8566 | 6 | — | 0120-giac-3.js |
| fadeSel | 8576 | 1 | — | 0120-giac-3.js |
| fadesIn | 8577 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8590 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8602 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8633 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8685 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8686 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8694 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8729 | 1 | — | 0120-giac-3.js |
| historyMenu | 8730 | 93 | — | 0120-giac-3.js |
| functionOfX | 8826 | 8 | — | 0120-giac-3.js |
| outerParens | 8835 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8854 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8913 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8923 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8933 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8946 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8950 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8962 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8964 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8977 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8980 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9000 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9006 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9007 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9014 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9044 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9045 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9049 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9067 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9185 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9232 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9423 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9485 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9520 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9541 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10655 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10669 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10672 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10678 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10679 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10696 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10700 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10701 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10713 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10723 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10785 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10825 | 131 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10957 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10999 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11006 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11007 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11019 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11020 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11021 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11022 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11028 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11054 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11065 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11079 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11147 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11189 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11198 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11207 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11216 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11226 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11242 | 8 | — | 0150-a-line-of-the.js |
| revealCaret | 11251 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11267 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11272 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11284 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11285 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11287 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11290 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11296 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11309 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11310 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11312 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11319 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11337 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11348 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11353 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11367 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11383 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11390 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11398 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11399 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11448 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11450 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11494 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11512 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11520 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11541 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11542 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11555 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11571 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11605 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11619 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11626 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11627 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11639 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11644 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11804 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11814 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11832 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11841 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11862 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11868 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11889 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11895 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11905 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11920 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11952 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11957 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11996 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12026 | 4 | — | 0150-a-line-of-the.js |
| layers | 12030 | 17 | — | 0150-a-line-of-the.js |
| panel | 12049 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12094 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12169 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12177 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12198 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12203 | 14 | — | 0160-examples.js |
| runStarter | 12217 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12227 | 1 | — | 0160-examples.js |
| useExample | 12369 | 5 | — | 0160-examples.js |
| openExamples | 12374 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12408 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12448 | 7 | — | 0170-catalogs.js |
| catName | 12492 | 1 | — | 0170-catalogs.js |
| openCatalog | 12611 | 68 | — | 0170-catalogs.js |
| localName | 12684 | 6 | — | 0170-catalogs.js |
| catalogRow | 12690 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12731 | 11 | — | 0170-catalogs.js |
| useItem | 12742 | 5 | — | 0170-catalogs.js |
| unitText | 12784 | 5 | — | 0170-catalogs.js |
| loadSugData | 12789 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12796 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12824 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12840 | 15 | — | 0170-catalogs.js |
| unitsIn | 12857 | 14 | — | 0170-catalogs.js |
| unitNote | 12871 | 1 | — | 0170-catalogs.js |
| conversionChips | 12906 | 13 | — | 0170-catalogs.js |
| nameChips | 12921 | 40 | — | 0170-catalogs.js |
| unitCategory | 12962 | 4 | — | 0170-catalogs.js |
| showSuggest | 12966 | 11 | — | 0170-catalogs.js |
| applySuggest | 12978 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13005 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13047 | 62 | — | 0170-catalogs.js |
| argContext | 13115 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13133 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13170 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13202 | 1 | — | 0180-plot.js |
| topParts | 13204 | 12 | — | 0180-plot.js |
| topEquals | 13217 | 9 | — | 0180-plot.js |
| polarText | 13227 | 1 | — | 0180-plot.js |
| lineItems | 13229 | 28 | — | 0180-plot.js |
| equal2dKey | 13261 | 1 | — | 0180-plot.js |
| equal2dFor | 13262 | 9 | — | 0180-plot.js |
| plotItems | 13271 | 7 | — | 0180-plot.js |
| itemDefines | 13281 | 1 | — | 0180-plot.js |
| boxKind | 13296 | 1 | — | 0180-plot.js |
| tRange | 13298 | 1 | — | 0180-plot.js |
| sampleCurve | 13300 | 27 | — | 0180-plot.js |
| marchCells | 13329 | 48 | — | 0180-plot.js |
| gridAxis | 13377 | 1 | — | 0180-plot.js |
| computeImplicit | 13379 | 50 | — | 0180-plot.js |
| implicitWindow | 13430 | 8 | — | 0180-plot.js |
| shownExpr | 13441 | 1 | — | 0180-plot.js |
| setItems | 13442 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13482 | 1 | — | 0190-sliders.js |
| sliderLetters | 13484 | 10 | — | 0190-sliders.js |
| withSliders | 13495 | 4 | — | 0190-sliders.js |
| sliderOf | 13502 | 9 | — | 0190-sliders.js |
| sliderSet | 13511 | 5 | — | 0190-sliders.js |
| sliderValues | 13516 | 5 | — | 0190-sliders.js |
| sliderShown | 13521 | 1 | — | 0190-sliders.js |
| sliderBox | 13524 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13652 | 22 | — | 0190-sliders.js |
| sliderGif | 13676 | 39 | — | 0190-sliders.js |
| frameWithBand | 13716 | 12 | — | 0190-sliders.js |
| closedCurve | 13730 | 6 | — | 0190-sliders.js |
| selfCrossings | 13742 | 35 | — | 0190-sliders.js |
| crossesItself | 13777 | 38 | — | 0190-sliders.js |
| overlapShare | 13818 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13854 | 1 | — | 0190-sliders.js |
| curveValue | 13855 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13871 | 23 | — | 0190-sliders.js |
| computeCurves | 13894 | 12 | — | 0190-sliders.js |
| curvesBox | 13907 | 8 | — | 0190-sliders.js |
| drawCurves | 13915 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13935 | 10 | — | 0190-sliders.js |
| openPlot | 13945 | 211 | — | 0190-sliders.js |
| openPlotWith | 14164 | 30 | — | 0190-sliders.js |
| askEngine | 14199 | 4 | — | 0190-sliders.js |
| askNumber | 14208 | 4 | — | 0190-sliders.js |
| askText | 14214 | 1 | — | 0190-sliders.js |
| withoutC | 14218 | 8 | — | 0190-sliders.js |
| applyPending | 14227 | 45 | — | 0190-sliders.js |
| compute | 14272 | 98 | — | 0190-sliders.js |
| autoView | 14370 | 50 | — | 0190-sliders.js |
| ctlRoom | 14421 | 4 | — | 0190-sliders.js |
| withoutRoom | 14426 | 5 | — | 0190-sliders.js |
| gifRoom | 14432 | 5 | — | 0190-sliders.js |
| niceStep | 14437 | 6 | — | 0190-sliders.js |
| fmt | 14444 | 7 | — | 0190-sliders.js |
| gridValues | 14453 | 8 | — | 0190-sliders.js |
| viewOk | 14462 | 4 | — | 0190-sliders.js |
| draw | 14466 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14577 | 27 | — | 0190-sliders.js |
| shortValue | 14606 | 10 | — | 0190-sliders.js |
| zoom | 14616 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14647 | 134 | — | 0190-sliders.js |
| showPoint | 14781 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14807 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14855 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14856 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14861 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14877 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14881 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14882 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14897 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14926 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14936 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14957 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15009 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15013 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15014 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15016 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15020 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15031 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15042 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15052 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15078 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15094 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15115 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15122 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15129 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15148 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15168 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15181 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15208 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15210 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15215 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15228 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15236 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15238 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15258 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15281 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15287 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15294 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15313 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15344 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15356 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15369 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15371 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15376 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15382 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15383 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15385 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15386 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15393 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15404 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15432 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15500 | 62 | — | 0230-area.js |
| syncAreaBox | 15563 | 8 | — | 0230-area.js |
| setAreaOpen | 15573 | 11 | — | 0230-area.js |
| revToggled | 15586 | 11 | — | 0230-area.js |
| revFailed | 15605 | 6 | — | 0230-area.js |
| revLit | 15611 | 1 | — | 0230-area.js |
| revTo3d | 15612 | 25 | — | 0230-area.js |
| revHint | 15639 | 13 | — | 0230-area.js |
| revReady | 15654 | 7 | — | 0230-area.js |
| buildShapes | 15665 | 27 | — | 0230-area.js |
| buildShapes2d | 15692 | 1 | — | 0230-area.js |
| drawShape2d | 15695 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15707 | 23 | — | 0230-area.js |
| areaG | 15730 | 1 | — | 0230-area.js |
| areaTyped | 15734 | 1 | — | 0230-area.js |
| areaPairChanged | 15735 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15807 | 16 | — | 0230-area.js |
| findCrossings | 15827 | 35 | — | 0230-area.js |
| crossingsOver | 15865 | 12 | — | 0230-area.js |
| niceNumber | 15879 | 14 | — | 0230-area.js |
| short | 15893 | 1 | — | 0230-area.js |
| splitRoots | 15895 | 8 | — | 0230-area.js |
| computeArea | 15906 | 11 | — | 0230-area.js |
| areaNotDrawn | 15918 | 10 | — | 0230-area.js |
| areaKey | 15929 | 4 | — | 0230-area.js |
| showAreaMode | 15933 | 7 | — | 0230-area.js |
| setAreaMode | 15940 | 11 | — | 0230-area.js |
| revealArea | 15952 | 9 | — | 0230-area.js |
| computeAreaOnly | 15962 | 75 | — | 0230-area.js |
| seriesY | 16039 | 11 | — | 0230-area.js |
| drawArea | 16050 | 88 | — | 0230-area.js |
| fmtK | 16139 | 5 | — | 0230-area.js |
| revState | 16145 | 4 | — | 0230-area.js |
| revUndoable | 16149 | 12 | — | 0230-area.js |
| revRestore | 16161 | 7 | — | 0230-area.js |
| revOpen | 16169 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16188 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16189 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16191 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16196 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16208 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 16211 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16226 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16260 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16267 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16275 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16296 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16306 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16310 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16365 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16367 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16505 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16532 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16615 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16761 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16793 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16806 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16822 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16823 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16825 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16837 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16850 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16857 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16861 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16872 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17078 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17095 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17260 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17278 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17281 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17305 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17325 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17332 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17357 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17370 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17436 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17549 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17584 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17597 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17627 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17649 | 1 | — | 0260-volume.js |
| shapeTo3d | 17651 | 7 | — | 0260-volume.js |
| buildVolume3d | 17658 | 143 | — | 0260-volume.js |
| volumeAuto | 17803 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17815 | 6 | — | 0260-volume.js |
| drawSphere | 17823 | 26 | — | 0260-volume.js |
| clearVolume | 17850 | 8 | — | 0260-volume.js |
| setVolumeShade | 17860 | 15 | — | 0260-volume.js |
| solidNow | 17883 | 7 | — | 0260-volume.js |
| showSolidValues | 17890 | 17 | — | 0260-volume.js |
| solidRefresh | 17908 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17913 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17920 | 30 | — | 0260-volume.js |
| volumeSetup | 17951 | 10 | — | 0260-volume.js |
| realRegion | 17971 | 10 | — | 0260-volume.js |
| findRealRegion | 17981 | 58 | — | 0260-volume.js |
| signChanges | 18040 | 9 | — | 0260-volume.js |
| polar | 18049 | 1 | — | 0260-volume.js |
| regionExpr | 18052 | 6 | — | 0260-volume.js |
| regionNumeric | 18060 | 10 | — | 0260-volume.js |
| regionDigits | 18071 | 1 | — | 0260-volume.js |
| regionExact | 18077 | 1 | — | 0260-volume.js |
| regionIntegral | 18080 | 9 | — | 0260-volume.js |
| aboutValue | 18090 | 1 | — | 0260-volume.js |
| computeVolume | 18093 | 32 | — | 0260-volume.js |
| encOffer | 18128 | 9 | — | 0260-volume.js |
| computeSurface | 18139 | 64 | — | 0260-volume.js |
| encD | 18226 | 1 | — | 0260-volume.js |
| encGrid | 18228 | 5 | — | 0260-volume.js |
| encParts | 18234 | 22 | — | 0260-volume.js |
| encEdge | 18258 | 14 | — | 0260-volume.js |
| nearSimples | 18273 | 12 | — | 0260-volume.js |
| nearSimple | 18285 | 1 | — | 0260-volume.js |
| shiftSq | 18287 | 1 | — | 0260-volume.js |
| encValues | 18289 | 1 | — | 0260-volume.js |
| encRound | 18291 | 39 | — | 0260-volume.js |
| encRect | 18332 | 33 | — | 0260-volume.js |
| encSum | 18367 | 28 | — | 0260-volume.js |
| encNumeric | 18397 | 6 | — | 0260-volume.js |
| encText | 18404 | 12 | — | 0260-volume.js |
| encExpr | 18418 | 13 | — | 0260-volume.js |
| encIntegral | 18433 | 20 | — | 0260-volume.js |
| encRegion | 18456 | 34 | — | 0260-volume.js |
| computeEnclosed | 18491 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18581 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18582 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18595 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18607 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18628 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18630 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18730 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18803 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18820 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18820 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18822 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18829 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18844 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18852 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18858 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18892 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18902 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18914 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18998 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19004 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19013 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19092 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19094 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19103 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19128 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 19159 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19225 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19245 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19258 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19269 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19270 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19276 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19334 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19335 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19335 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19336 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19337 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19338 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19339 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19376 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19390 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19391 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19397 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19421 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19430 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19465 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19472 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19475 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19482 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19500 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19504 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19530 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19537 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19542 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19543 | 186 | — | 0290-3d-plot-1.js |
| zRange3d | 19730 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19743 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19793 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19801 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19817 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19851 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19869 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19870 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19877 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19883 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19895 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19900 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19915 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19934 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19955 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20005 | 10 | — | 0290-3d-plot-1.js |
| labText | 20016 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20019 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20020 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20031 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20046 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20051 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20070 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20085 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20114 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20116 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20118 | 1 | — | 0290-3d-plot-1.js |
| digits | 20120 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 20130 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 20134 | 5 | — | 0290-3d-plot-1.js |
| digRound | 20141 | 29 | — | 0290-3d-plot-1.js |
| digText | 20171 | 8 | — | 0290-3d-plot-1.js |
| digPic | 20180 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 20182 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 20184 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 20188 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 20200 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20280 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20289 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20305 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20312 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20485 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20512 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20541 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20562 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20574 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20587 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20600 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20658 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20661 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20690 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20768 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20799 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20840 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20885 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20892 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20898 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20907 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20912 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20918 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20919 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20920 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20924 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20925 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20926 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20934 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20986 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21010 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21067 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21097 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 21130 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 21154 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 21161 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21220 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21227 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21438 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21457 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21500 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21503 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21504 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21506 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21510 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21516 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21631 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21680 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21700 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21835 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21848 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21905 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22026 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 22191 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22234 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22435 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22456 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22458 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22469 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22488 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22519 | 1 | — | 0310-3d-plot-3.js |
| pp | 22521 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22524 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22531 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22541 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22548 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22586 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22626 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22634 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22641 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22671 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22673 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22680 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22697 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22711 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22786 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22901 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22971 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23000 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23053 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23078 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 23137 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 23149 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23401 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23405 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 24192 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 24205 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24226 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24257 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24477 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24478 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24480 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24489 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24490 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24492 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24495 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24496 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24502 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24513 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24514 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24527 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24560 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24574 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24594 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24617 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24641 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24662 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24677 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24697 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24723 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24734 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24758 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24771 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24797 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25334 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25340 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25342 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25361 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25419 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25423 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25429 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25437 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25449 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25655 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25658 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25661 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25662 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25663 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25689 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25696 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25708 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25717 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25737 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25760 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25766 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25770 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25789 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25827 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25871 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25905 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25907 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25908 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25914 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25916 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25928 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25941 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25953 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25964 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25983 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25996 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26018 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26025 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26037 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26042 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 26087 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 26115 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 26130 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 26167 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26235 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26455 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26480 | 14 | — | 0380-user-definitions.js |
| noteNames | 26495 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26514 | 8 | — | 0380-user-definitions.js |
| noArgument | 26523 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26524 | 27 | — | 0380-user-definitions.js |
| renameDef | 26555 | 9 | — | 0380-user-definitions.js |
| defsNow | 26565 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26571 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26587 | 1 | — | 0380-user-definitions.js |
| openDefs | 26588 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26734 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26742 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26761 | 9 | — | 0390-exchange-rates.js |
| openRates | 26770 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26805 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26815 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26816 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26825 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26836 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26846 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26890 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26911 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26923 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26936 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26949 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26950 | 28 | — | 0400-history-search-selection.js |
| selKey | 26983 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26984 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27008 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27033 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27041 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27070 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27078 | 12 | — | 0400-history-search-selection.js |
| selMore | 27090 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 27163 | 5 | — | 0400-history-search-selection.js |
| copySelected | 27168 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 27180 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 27181 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 27197 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 27206 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27232 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27258 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27272 | 7 | — | 0410-memory-keys.js |
| showMemory | 27279 | 10 | — | 0410-memory-keys.js |
| memOp | 27295 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27313 | 3 | — | 0410-memory-keys.js |
| memAdd | 27318 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27386 | 14 | — | 0420-what-is-new.js |
| NEWS_221 | 27400 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27405 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27422 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27432 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27438 | 5 | — | 0420-what-is-new.js |
| closeNews | 27445 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27446 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27502 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27525 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27526 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27529 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27540 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27542 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27571 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27581 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27586 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27595 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27645 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27647 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27663 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27672 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27681 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27699 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27721 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27739 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27748 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27765 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27768 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27774 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27783 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27793 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27804 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27828 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27849 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27850 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27864 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27870 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27876 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27891 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27995 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28002 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28030 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28036 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28045 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28052 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28059 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28061 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28067 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28072 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28077 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28078 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28079 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28088 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 28093 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 28104 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 28111 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 28135 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 28138 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 28155 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 28186 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 28193 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 28196 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 28199 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 28203 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 28214 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 28233 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28452 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28470 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28472 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28480 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28483 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28492 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28499 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28506 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28534 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28535 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28539 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28551 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28565 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28627 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28660 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28748 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28761 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28794 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28858 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28860 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28898 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28905 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28907 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28908 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28910 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28910 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28912 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28914 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28917 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28921 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28921 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28923 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28924 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28925 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28927 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28929 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28942 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28946 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28947 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28951 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29010 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29020 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29030 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 29128 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 29202 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29251 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29325 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29365 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29371 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29429 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29436 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29438 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29458 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29459 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29460 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29462 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29465 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29466 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29512 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29527 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29531 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29537 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29543 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29589 | 1 | — | 0450-conversion.js |
| fuelFrom | 29590 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29593 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29612 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29614 | 5 | — | 0460-statistics-1.js |
| statNum | 29620 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29635 | 5 | — | 0460-statistics-1.js |
| statVal | 29644 | 4 | — | 0460-statistics-1.js |
| statPlain | 29656 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29667 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29679 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29691 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29704 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29711 | 4 | — | 0460-statistics-1.js |
| statMedian | 29721 | 1 | — | 0460-statistics-1.js |
| statSum | 29725 | 5 | — | 0460-statistics-1.js |
| statOne | 29731 | 17 | — | 0460-statistics-1.js |
| allSame | 29751 | 1 | — | 0460-statistics-1.js |
| statLine | 29754 | 17 | — | 0460-statistics-1.js |
| statR2 | 29773 | 10 | — | 0460-statistics-1.js |
| statModels | 29784 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29901 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29914 | 21 | — | 0460-statistics-1.js |
| slipKey | 29963 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29965 | 155 | — | 0460-statistics-1.js |
| importDecode | 30135 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 30152 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 30173 | 7 | — | 0460-statistics-1.js |
| importParse | 30181 | 33 | — | 0460-statistics-1.js |
| importFailText | 30214 | 9 | — | 0460-statistics-1.js |
| messageSheet | 30225 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30240 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30315 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30339 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30345 | 2 | — | 0460-statistics-1.js |
| noteWord | 30349 | 1 | — | 0460-statistics-1.js |
| noteUses | 30351 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30365 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 31039 | 9 | — | 0460-statistics-1.js |
| DISTS | 31049 | 7 | — | 0460-statistics-1.js |
| distCheck | 31058 | 7 | — | 0460-statistics-1.js |
| distPdf | 31066 | 14 | — | 0460-statistics-1.js |
| distMoments | 31101 | 7 | — | 0470-statistics-2.js |
| distRange | 31108 | 8 | — | 0470-statistics-2.js |
| distExpr | 31122 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 31139 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 31182 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 31210 | 15 | — | 0470-statistics-2.js |
| niceTicks | 31226 | 8 | — | 0470-statistics-2.js |
| tickNum | 31234 | 1 | — | 0470-statistics-2.js |
| binStep | 31238 | 10 | — | 0470-statistics-2.js |
| statPoly | 31249 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31270 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31272 | 1 | — | 0470-statistics-2.js |
| statsNow | 31278 | 1 | — | 0470-statistics-2.js |
| statsWith | 31285 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31297 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31320 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31334 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 32076 | 5 | — | 0470-statistics-2.js |
| convertPane | 32083 | 6 | — | 0470-statistics-2.js |
| buildConverter | 32090 | 218 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32514 | 1 | — | 0480-tools-1.js |
| toolMatches | 32515 | 6 | — | 0480-tools-1.js |
| toolTexts | 32526 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32539 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32548 | 4 | — | 0480-tools-1.js |
| toolMoment | 32557 | 1 | — | 0480-tools-1.js |
| toolCopy | 32558 | 1 | — | 0480-tools-1.js |
| toolKeep | 32559 | 1 | — | 0480-tools-1.js |
| toolMemo | 32561 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32562 | 1 | — | 0480-tools-1.js |
| itApi | 32563 | 8 | — | 0480-tools-1.js |
| loadCAD | 32572 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32578 | 4 | — | 0480-tools-1.js |
| cadApi | 32582 | 12 | — | 0480-tools-1.js |
| openCAD | 32594 | 4 | — | 0480-tools-1.js |
| pickCad | 32600 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32625 | 8 | — | 0480-tools-1.js |
| cadArrived | 32633 | 26 | — | 0480-tools-1.js |
| loadAR | 32660 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32663 | 4 | — | 0480-tools-1.js |
| arApi | 32669 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32676 | 3 | — | 0480-tools-1.js |
| loadTech | 32682 | 4 | — | 0480-tools-1.js |
| jsonOf | 32686 | 1 | — | 0480-tools-1.js |
| techApi | 32687 | 23 | — | 0480-tools-1.js |
| openTech | 32710 | 3 | — | 0480-tools-1.js |
| openToolLine | 32714 | 1 | — | 0480-tools-1.js |
| itKindOf | 32719 | 15 | — | 0480-tools-1.js |
| itWork | 32734 | 4 | — | 0480-tools-1.js |
| itPreview | 32739 | 8 | — | 0480-tools-1.js |
| itCommit | 32748 | 11 | — | 0480-tools-1.js |
| updateItBand | 32762 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32778 | 3 | — | 0480-tools-1.js |
| useTool | 32781 | 11 | — | 0480-tools-1.js |
| toolRow | 32792 | 5 | — | 0480-tools-1.js |
| openTools | 32797 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32863 | 2 | — | 0480-tools-1.js |
| PV | 32866 | 23 | — | 0480-tools-1.js |
| PHYS | 32891 | 144 | — | 0480-tools-1.js |
| sigDigits | 33036 | 8 | — | 0480-tools-1.js |
| sigRound | 33046 | 13 | — | 0480-tools-1.js |
| unitShow | 33060 | 1 | — | 0480-tools-1.js |
| supNum | 33061 | 1 | — | 0480-tools-1.js |
| unitDim | 33064 | 8 | — | 0480-tools-1.js |
| closedExpr | 33075 | 1 | — | 0480-tools-1.js |
| physValue | 33076 | 16 | — | 0480-tools-1.js |
| physParse | 33093 | 6 | — | 0480-tools-1.js |
| physSolve | 33100 | 42 | — | 0480-tools-1.js |
| openPhysicsTool | 33142 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33337 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33338 | 1 | — | 0480-tools-1.js |
| prRng | 33341 | 5 | — | 0480-tools-1.js |
| prGcd | 33346 | 1 | — | 0480-tools-1.js |
| prQ | 33347 | 1 | — | 0480-tools-1.js |
| prQtext | 33348 | 1 | — | 0480-tools-1.js |
| prPoly | 33351 | 9 | — | 0480-tools-1.js |
| prMake | 33361 | 75 | — | 0480-tools-1.js |
| prSteps | 33437 | 1 | — | 0480-tools-1.js |
| prAsk | 33438 | 6 | — | 0480-tools-1.js |
| prAnswer | 33445 | 8 | — | 0480-tools-1.js |
| prParts | 33454 | 7 | — | 0480-tools-1.js |
| prJudge | 33462 | 23 | — | 0480-tools-1.js |
| prHint | 33486 | 11 | — | 0480-tools-1.js |
| prRedo | 33497 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33498 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33499 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33503 | 2 | — | 0480-tools-1.js |
| prIsIT | 33505 | 1 | — | 0480-tools-1.js |
| prSub | 33506 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33507 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33508 | 76 | — | 0480-tools-1.js |
| prAskIT | 33584 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33610 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33622 | 18 | — | 0480-tools-1.js |
| prHintIT | 33641 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33669 | 32 | — | 0480-tools-1.js |
| itGoName | 33817 | 6 | — | 0490-tools-2.js |
| itGo | 33823 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33828 | 23 | — | 0490-tools-2.js |
| openITIndex | 33851 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33865 | 13 | — | 0490-tools-2.js |
| prPrint | 33878 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33888 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33998 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 34082 | 1 | — | 0490-tools-2.js |
| cardOf | 34091 | 1 | — | 0490-tools-2.js |
| levelName | 34092 | 1 | — | 0490-tools-2.js |
| openLearn | 34093 | 30 | — | 0490-tools-2.js |
| cardGraph | 34124 | 37 | — | 0490-tools-2.js |
| cardExample | 34165 | 18 | — | 0490-tools-2.js |
| cardSection | 34183 | 1 | — | 0490-tools-2.js |
| symLearned | 34200 | 1 | — | 0490-tools-2.js |
| symDictInto | 34201 | 25 | — | 0490-tools-2.js |
| symExample | 34230 | 7 | — | 0490-tools-2.js |
| symSlider | 34238 | 28 | — | 0490-tools-2.js |
| openSymCard | 34267 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34294 | 33 | — | 0490-tools-2.js |
| openCard | 34328 | 34 | — | 0490-tools-2.js |
| autoArgs | 34363 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34373 | 27 | — | 0490-tools-2.js |
| keyWhere | 34404 | 8 | — | 0490-tools-2.js |
| howShown | 34412 | 1 | — | 0490-tools-2.js |
| howGo | 34413 | 1 | — | 0490-tools-2.js |
| howRow | 34414 | 9 | — | 0490-tools-2.js |
| cardForLine | 34424 | 24 | — | 0490-tools-2.js |
| cardKeys | 34449 | 1 | — | 0490-tools-2.js |
| cardHow | 34454 | 7 | — | 0490-tools-2.js |
| lsE | 34462 | 1 | — | 0490-tools-2.js |
| lsS | 34463 | 1 | — | 0490-tools-2.js |
| ownText | 34465 | 1 | — | 0490-tools-2.js |
| lessonFill | 34476 | 10 | — | 0490-tools-2.js |
| prHow | 34488 | 1 | — | 0490-tools-2.js |
| unitSheet | 34491 | 10 | — | 0490-tools-2.js |
| newestLine | 34504 | 1 | — | 0490-tools-2.js |
| openToolId | 34505 | 1 | — | 0490-tools-2.js |
| open3dTry | 34506 | 7 | — | 0490-tools-2.js |
| needLine | 34513 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34514 | 36 | — | 0490-tools-2.js |
| openAppCard | 34550 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34569 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34574 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34582 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34594 | 8 | — | 0500-lists.js |
| openLists | 34602 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34612 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34679 | 2 | — | 0510-result-actions.js |
| copyActs | 34681 | 1 | — | 0510-result-actions.js |
| valueSheet | 34682 | 6 | — | 0510-result-actions.js |
| resultSheet | 34696 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34709 | 7 | — | 0510-result-actions.js |
| keepResult | 34723 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34897 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 35105 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 35147 | 1 | — | 0520-settings.js |
| updateChips | 35148 | 12 | — | 0520-settings.js |
| fitBar | 35168 | 6 | — | 0520-settings.js |
| fitEntry | 35193 | 25 | — | 0520-settings.js |
| fieldInSight | 35220 | 6 | — | 0520-settings.js |
| setPrecisionNow | 35230 | 10 | — | 0520-settings.js |
| precisionOther | 35241 | 6 | — | 0520-settings.js |
| cycle | 35247 | 7 | — | 0520-settings.js |
| quickNow | 35258 | 1 | — | 0520-settings.js |
| quickSheet | 35259 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35281 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35303 | 5 | — | 0530-about.js |
| shareApp | 35309 | 6 | — | 0530-about.js |
| sendFeedback | 35317 | 9 | — | 0530-about.js |
| openAbout | 35326 | 51 | — | 0530-about.js |
| loadLicenses | 35378 | 10 | — | 0530-about.js |
| openLicenses | 35388 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35417 | 1 | — | 0540-pro.js |
| proPrompt | 35423 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35460 | 5 | — | 0540-pro.js |
| openTerms | 35468 | 1 | — | 0540-pro.js |
| cautionLine | 35474 | 4 | — | 0540-pro.js |
| joinSentences | 35479 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35484 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35496 | 1 | — | 0540-pro.js |
| PRO_LINE | 35498 | 24 | — | 0540-pro.js |
| PRO_INFO | 35523 | 32 | — | 0540-pro.js |
| proFeatures | 35559 | 7 | — | 0540-pro.js |
| proIco | 35589 | 6 | — | 0540-pro.js |
| freeFeatures | 35596 | 6 | — | 0540-pro.js |
| openPro | 35602 | 7 | — | 0540-pro.js |
| proStrip | 35613 | 18 | — | 0540-pro.js |
| fillPro | 35631 | 78 | — | 0540-pro.js |
| buyPro | 35709 | 4 | — | 0540-pro.js |
| restorePro | 35713 | 5 | — | 0540-pro.js |
| proChanged | 35719 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35735 | 30 | — | 0550-export.js |
| plainNumber | 35770 | 4 | — | 0550-export.js |
| clearHistImport | 35782 | 4 | histImport | 0550-export.js |
| importHistory | 35786 | 6 | histImport | 0550-export.js |
| csvContext | 35807 | 6 | — | 0550-export.js |
| readContext | 35813 | 13 | — | 0550-export.js |
| mapSnapshot | 35826 | 1 | — | 0550-export.js |
| fitFormOk | 35831 | 1 | — | 0550-export.js |
| histArith | 35832 | 1 | — | 0550-export.js |
| histValueOk | 35833 | 1 | — | 0550-export.js |
| saysExact | 35836 | 1 | — | 0550-export.js |
| keptValueOk | 35837 | 1 | — | 0550-export.js |
| histDec | 35845 | 1 | — | 0550-export.js |
| histKindCell | 35853 | 1 | — | 0550-export.js |
| histValueCell | 35861 | 1 | — | 0550-export.js |
| histSolFits | 35864 | 9 | — | 0550-export.js |
| histValueFits | 35876 | 21 | — | 0550-export.js |
| histToolFromFile | 35901 | 15 | — | 0550-export.js |
| exprForm | 35920 | 1 | — | 0550-export.js |
| histKeyExpr | 35921 | 1 | — | 0550-export.js |
| histFromComma | 35923 | 7 | — | 0550-export.js |
| histFromFile | 35934 | 6 | — | 0550-export.js |
| histExprFromFile | 35943 | 4 | — | 0550-export.js |
| histMinute | 35949 | 1 | — | 0550-export.js |
| histFileSame | 35962 | 23 | — | 0550-export.js |
| histAnswerKey | 35988 | 6 | — | 0550-export.js |
| histSameLine | 35997 | 2 | — | 0550-export.js |
| renumberRead | 36003 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 36018 | 6 | — | 0550-export.js |
| parseHistoryFile | 36025 | 94 | — | 0550-export.js |
| histCsvKey | 36144 | 1 | — | 0550-export.js |
| readHistoryFile | 36153 | 85 | histPinned | 0550-export.js |
| historyFileText | 36242 | 1 | — | 0550-export.js |
| exportHistory | 36245 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36276 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36281 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36289 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36299 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36305 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36314 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36332 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36362 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36385 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36392 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36428 | 7 | — | 0570-back-pause.js |
| resetKeys | 36439 | 5 | — | 0570-back-pause.js |
| resetSheet | 36444 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36469 | 12 | — | 0570-back-pause.js |
| undoReady | 36483 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36487 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36489 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36492 | 7 | — | 0570-back-pause.js |
| resetAll | 36499 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36529 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36538 | 23 | — | 0570-back-pause.js |
| defsOf | 36561 | 1 | — | 0570-back-pause.js |
| namesGone | 36563 | 10 | — | 0570-back-pause.js |
| putBackLater | 36576 | 7 | — | 0570-back-pause.js |
| lostSheet | 36585 | 10 | — | 0570-back-pause.js |
| resetUndo | 36595 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36656 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36665 | 4 | — | 0570-back-pause.js |
| plainObj | 36669 | 1 | — | 0570-back-pause.js |
| keptInner | 36671 | 1 | — | 0570-back-pause.js |
| nameOk | 36673 | 1 | — | 0570-back-pause.js |
| textOk | 36674 | 1 | — | 0570-back-pause.js |
| defVarOk | 36675 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36676 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36679 | 2 | — | 0570-back-pause.js |
| backupValue | 36682 | 57 | — | 0570-back-pause.js |
| backupCheck | 36742 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36791 | 4 | — | 0570-back-pause.js |
| utf8Size | 36816 | 10 | — | 0570-back-pause.js |
| megabytes | 36826 | 1 | — | 0570-back-pause.js |
| groupedInt | 36827 | 1 | — | 0570-back-pause.js |
| backupOver | 36829 | 35 | — | 0570-back-pause.js |
| backupData | 36865 | 24 | — | 0570-back-pause.js |
| backupExport | 36889 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36926 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36940 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36958 | 13 | — | 0570-back-pause.js |
| backupArrived | 36972 | 7 | — | 0570-back-pause.js |
| backupSheet | 36980 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 37010 | 1 | — | 0570-back-pause.js |
| defineEach | 37012 | 13 | — | 0570-back-pause.js |
| backupApply | 37025 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 37076 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 37077 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 37110 | 3 | — | 0580-boot.js |
| activeSkin | 37113 | 1 | — | 0580-boot.js |
| skinFace | 37115 | 6 | — | 0580-boot.js |
| openSettingAt | 37122 | 8 | — | 0580-boot.js |
| openThemes | 37131 | 5 | — | 0580-boot.js |
| closeSkinTip | 37141 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 37142 | 21 | skinTip | 0580-boot.js |
| tellBars | 37166 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 37176 | 7 | — | 0580-boot.js |
| addKeyHint | 37184 | 4 | — | 0580-boot.js |
| syncKeyHints | 37188 | 6 | — | 0580-boot.js |
| fitKeyHints | 37196 | 13 | — | 0580-boot.js |
| applyTheme | 37210 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 37241 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37265 | 19 | — | 0580-boot.js |
| chooseLanguage | 37287 | 5 | — | 0580-boot.js |
| langAutoLabel | 37293 | 5 | — | 0580-boot.js |
| langAutoNote | 37298 | 1 | — | 0580-boot.js |
| setLanguage | 37299 | 25 | — | 0580-boot.js |
| boot | 37348 | 29 | — | 0580-boot.js |
| startupMark | 37382 | 8 | — | 0580-boot.js |
| startEngine | 37390 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
