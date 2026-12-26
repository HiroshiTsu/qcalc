# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,935、ページの関数の一番上の関数 1,779、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24547 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32632 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31643 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25964 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5692 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24291 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33524 | 248 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27413 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29446 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14630 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36367 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17993 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26623 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23376 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9638 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20682 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34662 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22369 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21454 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18216 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23168 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 12071 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31241 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27785 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18780 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34359 | 146 | tools | 0480-tools-1.js |
| revShells | 17472 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17736 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5005 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15334 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12240 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1858 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2853 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29683 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1680 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11380 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1865 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2358 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27966 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8754 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2820 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28079 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31515 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1862 | 57 | 2 | keepLine, releaseKept |
| histSel | 1840 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1867 | 8 | 2 | liveCell, liveCellOff |
| page | 2149 | 7 | 2 | setPage, settingsChanged |
| sugData | 13382 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1842 | 5 | 2 | memAdd, memOp |
| backupTip | 38556 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1840 | 4 | 2 | closeNews, showNews |
| fromBand | 1868 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5621 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5621 | 3 | 2 | commit, commitWork |
| skinTip | 38621 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1840 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1867 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1938 | 2 | 2 | autoFold, foldKeys |
| refitT | 849 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 930 | 1 | 2 | openSettings, saveSettings |
| livePending | 1866 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5621 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12729 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13382 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37259 | 1 | 2 | clearHistImport, importHistory |
| S | 898 | 81 | 1 | openSettings |
| NF | 962 | 46 | 1 | applyNumFmt |
| commaMode | 962 | 30 | 1 | applyNumFmt |
| engineReady | 3566 | 11 | 1 | startEngine |
| ansNos | 1698 | 10 | 1 | setAnsNos |
| PRO | 1241 | 6 | 1 | proChanged |
| keysFolded | 2402 | 6 | 1 | foldKeys |
| rpnKeys | 2313 | 5 | 1 | buildKeypad |
| dualKeys | 2358 | 5 | 1 | applyDualKeys |
| histTouching | 1881 | 4 | 1 | histTouchEnd |
| digitsSeen | 28868 | 4 | 1 | digitsMark |
| histReveal | 1871 | 3 | 1 | revealHistLine |
| pinch | 1998 | 3 | 1 | bindPinch |
| engineName | 36773 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1866 | 2 | 1 | showPreview |
| progEl | 2530 | 2 | 1 | progBand |
| rpnEl | 2730 | 2 | 1 | rpnPaint |
| previewTimer | 3566 | 2 | 1 | exprChanged |
| busyTimer | 5621 | 2 | 1 | commitWork |
| flashTimer | 5986 | 2 | 1 | flashRecorded |
| iRad | 15740 | 2 | 1 | computeCurveSolid |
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
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 827 | 1 | — | 0040-settings.js |
| clampText | 828 | 1 | — | 0040-settings.js |
| textFactor | 829 | 1 | — | 0040-settings.js |
| textScale | 830 | 1 | — | 0040-settings.js |
| histScale | 831 | 1 | — | 0040-settings.js |
| wrapMode | 839 | 1 | — | 0040-settings.js |
| wrapChars | 840 | 1 | — | 0040-settings.js |
| applyWrap | 841 | 5 | — | 0040-settings.js |
| applyTextSize | 850 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 866 | 5 | refitT | 0040-settings.js |
| setTextFactor | 873 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 944 | 4 | — | 0050-number-format.js |
| localeFormat | 951 | 11 | — | 0050-number-format.js |
| groupLike | 969 | 14 | — | 0050-number-format.js |
| applyNumFmt | 984 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1016 | 14 | — | 0050-number-format.js |
| isDigit | 1030 | 1 | — | 0050-number-format.js |
| ungroupDots | 1036 | 5 | — | 0050-number-format.js |
| unApart | 1044 | 1 | — | 0050-number-format.js |
| toInternal | 1045 | 12 | — | 0050-number-format.js |
| basedPoint | 1058 | 1 | — | 0050-number-format.js |
| toDisplay | 1063 | 1 | — | 0050-number-format.js |
| answerDisplay | 1065 | 1 | — | 0050-number-format.js |
| withSigns | 1066 | 7 | — | 0050-number-format.js |
| displayed | 1073 | 8 | — | 0050-number-format.js |
| mathSource | 1098 | 13 | — | 0050-number-format.js |
| commaMath | 1112 | 17 | — | 0050-number-format.js |
| decSign | 1130 | 1 | — | 0050-number-format.js |
| digitSpaces | 1142 | 27 | — | 0050-number-format.js |
| groupedRun | 1172 | 11 | — | 0050-number-format.js |
| barsProblem | 1186 | 5 | — | 0050-number-format.js |
| formatProblem | 1192 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1242 | 8 | — | 0060-pro.js |
| proOffered | 1250 | 1 | — | 0060-pro.js |
| hasPro | 1251 | 1 | — | 0060-pro.js |
| proGate | 1322 | 6 | — | 0060-pro.js |
| maxPrecision | 1328 | 1 | — | 0060-pro.js |
| try3dLeft | 1338 | 4 | — | 0060-pro.js |
| can3d | 1342 | 1 | — | 0060-pro.js |
| may3d | 1344 | 1 | — | 0060-pro.js |
| open3dOk | 1346 | 6 | — | 0060-pro.js |
| startTry3d | 1352 | 6 | — | 0060-pro.js |
| endTry3d | 1359 | 7 | — | 0060-pro.js |
| showTry3d | 1366 | 1 | — | 0060-pro.js |
| trycadLeft | 1371 | 1 | — | 0060-pro.js |
| trycadMark | 1375 | 1 | — | 0060-pro.js |
| trycadWasOn | 1376 | 1 | — | 0060-pro.js |
| cadOk | 1377 | 12 | — | 0060-pro.js |
| endTrycad | 1389 | 6 | — | 0060-pro.js |
| left3d | 1397 | 6 | — | 0060-pro.js |
| reviewApi | 1427 | 4 | — | 0060-pro.js |
| reviewRec | 1431 | 1 | — | 0060-pro.js |
| installTime | 1439 | 6 | — | 0060-pro.js |
| reviewWhy | 1446 | 22 | — | 0060-pro.js |
| reviewMoment | 1469 | 6 | — | 0060-pro.js |
| askReview | 1475 | 6 | — | 0060-pro.js |
| reviewNote | 1481 | 1 | — | 0060-pro.js |
| noteUse | 1487 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1492 | 9 | — | 0060-pro.js |
| reviewDone | 1502 | 7 | — | 0060-pro.js |
| decimalsOnly | 1516 | 1 | — | 0060-pro.js |
| withFraction | 1518 | 1 | — | 0060-pro.js |
| optsFor | 1519 | 4 | — | 0060-pro.js |
| addNotes | 1526 | 4 | — | 0060-pro.js |
| exactBeside | 1533 | 4 | — | 0060-pro.js |
| plainerForms | 1537 | 18 | — | 0060-pro.js |
| engineOpts | 1555 | 7 | — | 0060-pro.js |
| timeLimit | 1585 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1603 | 14 | — | 0070-history.js |
| histLineCheck | 1645 | 16 | — | 0070-history.js |
| validAnsNo | 1661 | 1 | — | 0070-history.js |
| histNoOf | 1679 | 1 | — | 0070-history.js |
| numberLines | 1682 | 6 | histNo | 0070-history.js |
| ansSkip | 1697 | 1 | — | 0070-history.js |
| setAnsNos | 1706 | 4 | ansNos | 0070-history.js |
| ansOf | 1712 | 13 | — | 0070-history.js |
| ansFollowHistory | 1727 | 9 | — | 0070-history.js |
| ansOfNow | 1737 | 7 | — | 0070-history.js |
| keepAsAns | 1746 | 15 | — | 0070-history.js |
| ansAgain | 1761 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1784 | 6 | — | 0070-history.js |
| ansNowAt | 1791 | 6 | — | 0070-history.js |
| toAsk | 1812 | 1 | — | 0070-history.js |
| askUses | 1813 | 16 | — | 0070-history.js |
| saveHistoryNow | 1830 | 1 | — | 0070-history.js |
| trimHistory | 1833 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1892 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1898 | 1 | — | 0080-elements-1.js |
| histUser | 1899 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1900 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1926 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1941 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1952 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1974 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1980 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1999 | 1 | — | 0080-elements-1.js |
| pinchApply | 2002 | 9 | — | 0080-elements-1.js |
| freezeLong | 2015 | 9 | — | 0080-elements-1.js |
| thawLong | 2024 | 1 | — | 0080-elements-1.js |
| bindPinch | 2025 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2135 | 1 | — | 0080-elements-1.js |
| makeKey | 2174 | 46 | — | 0080-elements-1.js |
| bindPress | 2223 | 25 | — | 0080-elements-1.js |
| openVarPop | 2251 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2263 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2269 | 1 | — | 0080-elements-1.js |
| symPage | 2273 | 23 | — | 0080-elements-1.js |
| symFields | 2297 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2314 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2360 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2383 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2384 | 12 | — | 0080-elements-1.js |
| foldKeys | 2403 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2419 | 35 | — | 0080-elements-1.js |
| setPage | 2454 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2467 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2480 | 9 | — | 0080-elements-1.js |
| progOn | 2500 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2501 | 4 | — | 0080-elements-1.js |
| progType | 2506 | 7 | — | 0080-elements-1.js |
| progInt | 2514 | 5 | — | 0080-elements-1.js |
| progParts | 2519 | 11 | — | 0080-elements-1.js |
| progBand | 2531 | 10 | progEl | 0080-elements-1.js |
| progSave | 2541 | 1 | — | 0080-elements-1.js |
| rpnClean | 2557 | 10 | — | 0080-elements-1.js |
| rpnItem | 2568 | 8 | — | 0080-elements-1.js |
| rpnLine | 2577 | 1 | — | 0080-elements-1.js |
| rpnFill | 2579 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2586 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2593 | 1 | — | 0080-elements-1.js |
| rpnSave | 2595 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2596 | 1 | — | 0080-elements-1.js |
| rpnKey | 2600 | 7 | — | 0080-elements-1.js |
| rpnArg | 2610 | 14 | — | 0080-elements-1.js |
| rpnWork | 2627 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2637 | 1 | — | 0080-elements-1.js |
| rpnTake | 2638 | 16 | — | 0080-elements-1.js |
| rpnOp | 2654 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2679 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2690 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2701 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2707 | 7 | — | 0080-elements-1.js |
| rpnShown | 2718 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2731 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2760 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2763 | 6 | — | 0080-elements-1.js |
| progRefresh | 2770 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2775 | 37 | — | 0080-elements-1.js |
| offerUndo | 2821 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2826 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2844 | 6 | — | 0080-elements-1.js |
| nfOpts | 2854 | 1 | — | 0080-elements-1.js |
| tgt | 2858 | 1 | — | 0080-elements-1.js |
| boxed | 2858 | 1 | — | 0080-elements-1.js |
| targetChanged | 2861 | 1 | — | 0080-elements-1.js |
| boxSelected | 2863 | 1 | — | 0080-elements-1.js |
| stepOver | 2865 | 1 | — | 0080-elements-1.js |
| insert | 2866 | 34 | — | 0080-elements-1.js |
| naturalKey | 2905 | 17 | — | 0080-elements-1.js |
| naturalMove | 2924 | 11 | — | 0080-elements-1.js |
| mlOn | 2943 | 1 | — | 0080-elements-1.js |
| mlSetup | 2954 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2985 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2987 | 1 | — | 0080-elements-1.js |
| mlFromField | 2991 | 22 | — | 0080-elements-1.js |
| mlPlain | 3013 | 5 | — | 0080-elements-1.js |
| mlChanged | 3020 | 9 | — | 0080-elements-1.js |
| mlText | 3029 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3030 | 2 | — | 0080-elements-1.js |
| mlWords | 3033 | 5 | — | 0080-elements-1.js |
| mlInsert | 3039 | 14 | — | 0080-elements-1.js |
| mlAction | 3054 | 8 | — | 0080-elements-1.js |
| action | 3062 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3152 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3271 | 14 | — | 0080-elements-1.js |
| autosize | 3285 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3307 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3314 | 15 | — | 0080-elements-1.js |
| revealX | 3329 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3352 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3387 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3388 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3424 | 1 | — | 0086-key-modes.js |
| kmParen | 3426 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3432 | 5 | — | 0086-key-modes.js |
| kmBuild | 3437 | 12 | — | 0086-key-modes.js |
| kmTitle | 3449 | 1 | — | 0086-key-modes.js |
| kmChoose | 3450 | 5 | — | 0086-key-modes.js |
| kmSet | 3455 | 4 | — | 0086-key-modes.js |
| kmSync | 3460 | 22 | — | 0086-key-modes.js |
| kmLeave | 3483 | 1 | — | 0086-key-modes.js |
| focusExpr | 3484 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3498 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3517 | 9 | — | 0090-elements-2.js |
| givenExpr | 3533 | 23 | — | 0090-elements-2.js |
| normalizeField | 3556 | 7 | — | 0090-elements-2.js |
| noteField | 3573 | 9 | — | 0090-elements-2.js |
| stepField | 3582 | 13 | — | 0090-elements-2.js |
| syncTyping | 3597 | 1 | — | 0090-elements-2.js |
| exprChanged | 3598 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3619 | 1 | — | 0090-elements-2.js |
| asRead | 3620 | 1 | — | 0090-elements-2.js |
| treeProblem | 3622 | 23 | — | 0090-elements-2.js |
| isOpen | 3646 | 1 | — | 0090-elements-2.js |
| updateMathView | 3650 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3683 | 9 | — | 0090-elements-2.js |
| mathMarks | 3695 | 9 | — | 0090-elements-2.js |
| naturalSource | 3708 | 8 | — | 0090-elements-2.js |
| revealAt | 3716 | 10 | — | 0090-elements-2.js |
| revealIn | 3727 | 5 | — | 0090-elements-2.js |
| inputNotes | 3777 | 72 | — | 0090-elements-2.js |
| withNotes | 3851 | 10 | — | 0090-elements-2.js |
| previewFor | 3863 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3888 | 9 | — | 0090-elements-2.js |
| previewRefs | 3900 | 9 | — | 0090-elements-2.js |
| runPreview | 3909 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3948 | 17 | — | 0090-elements-2.js |
| resultOf | 3967 | 1 | — | 0090-elements-2.js |
| shownText | 3968 | 6 | — | 0090-elements-2.js |
| displayResult | 3974 | 7 | — | 0090-elements-2.js |
| copyResultText | 3983 | 5 | — | 0090-elements-2.js |
| latexOf | 3991 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4025 | 20 | — | 0090-elements-2.js |
| ungroupText | 4047 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4053 | 4 | — | 0090-elements-2.js |
| resultText | 4057 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4068 | 40 | — | 0090-elements-2.js |
| supText | 4121 | 1 | — | 0090-elements-2.js |
| topApprox | 4123 | 13 | — | 0090-elements-2.js |
| answerWords | 4139 | 6 | — | 0090-elements-2.js |
| resultLines | 4146 | 7 | — | 0090-elements-2.js |
| hasUnits | 4154 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4160 | 7 | — | 0090-elements-2.js |
| numberNodes | 4170 | 41 | — | 0090-elements-2.js |
| plainInto | 4212 | 14 | — | 0090-elements-2.js |
| groupText | 4232 | 14 | — | 0090-elements-2.js |
| mathWords | 4250 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4314 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4345 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4382 | 7 | — | 0090-elements-2.js |
| showResult | 4389 | 20 | — | 0090-elements-2.js |
| showReply | 4409 | 1 | — | 0090-elements-2.js |
| fitLines | 4412 | 33 | — | 0090-elements-2.js |
| isMathWord | 4448 | 1 | — | 0090-elements-2.js |
| mathResult | 4451 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4662 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4663 | 6 | — | 0090-elements-2.js |
| argName | 4749 | 8 | — | 0090-elements-2.js |
| argNames | 4757 | 1 | — | 0090-elements-2.js |
| kindText | 4758 | 7 | — | 0090-elements-2.js |
| localMessage | 4767 | 16 | — | 0090-elements-2.js |
| sayable | 4791 | 1 | — | 0090-elements-2.js |
| POLE | 4792 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4793 | 1 | — | 0090-elements-2.js |
| typedCall | 4795 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4799 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4810 | 1 | — | 0100-giac-1.js |
| casKind | 4814 | 4 | — | 0100-giac-1.js |
| lateReply | 4818 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4820 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4833 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4834 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4844 | 7 | — | 0100-giac-1.js |
| casHint | 4852 | 13 | — | 0100-giac-1.js |
| casLoad | 4868 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4872 | 9 | — | 0100-giac-1.js |
| casFailText | 4883 | 1 | — | 0100-giac-1.js |
| casPlain | 4890 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4891 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4896 | 6 | — | 0100-giac-1.js |
| casChecks | 4905 | 1 | — | 0100-giac-1.js |
| casSame | 4906 | 1 | — | 0100-giac-1.js |
| casClose | 4906 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4907 | 1 | — | 0100-giac-1.js |
| casCheck | 4907 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4914 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4944 | 21 | — | 0100-giac-1.js |
| casAngled | 4970 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4976 | 16 | — | 0100-giac-1.js |
| casSigned | 4995 | 9 | — | 0100-giac-1.js |
| casTry | 5005 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5153 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5176 | 64 | — | 0100-giac-1.js |
| whyNone | 5241 | 6 | — | 0100-giac-1.js |
| topArgs | 5248 | 10 | — | 0100-giac-1.js |
| orderNote | 5260 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5263 | 1 | — | 0100-giac-1.js |
| engineForm | 5264 | 1 | — | 0100-giac-1.js |
| exactAgain | 5275 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5286 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5324 | 15 | — | 0100-giac-1.js |
| quantityName | 5339 | 1 | — | 0100-giac-1.js |
| dimText | 5341 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5353 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5363 | 11 | — | 0100-giac-1.js |
| targetOf | 5374 | 19 | — | 0100-giac-1.js |
| dimSum | 5394 | 1 | — | 0100-giac-1.js |
| powersOf | 5395 | 1 | — | 0100-giac-1.js |
| sourceOf | 5397 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5416 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5417 | 1 | — | 0100-giac-1.js |
| otherKind | 5418 | 1 | — | 0100-giac-1.js |
| nearKind | 5421 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5471 | 25 | — | 0100-giac-1.js |
| showPreview | 5504 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5516 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5517 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5518 | 39 | — | 0100-giac-1.js |
| inchHint | 5560 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5574 | 1 | — | 0100-giac-1.js |
| symbolNote | 5577 | 21 | — | 0100-giac-1.js |
| inNote | 5599 | 4 | — | 0100-giac-1.js |
| inchNote | 5603 | 10 | — | 0100-giac-1.js |
| cutMessage | 5614 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5636 | 1 | — | 0100-giac-1.js |
| fieldStep | 5637 | 1 | — | 0100-giac-1.js |
| later | 5638 | 1 | — | 0100-giac-1.js |
| waits | 5639 | 1 | — | 0100-giac-1.js |
| commit | 5660 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5679 | 7 | — | 0100-giac-1.js |
| exactCame | 5689 | 3 | — | 0100-giac-1.js |
| commitWork | 5692 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5978 | 1 | — | 0100-giac-1.js |
| keptStale | 5979 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5983 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5987 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5997 | 12 | — | 0100-giac-1.js |
| keepLine | 6009 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6050 | 20 | — | 0100-giac-1.js |
| releaseKept | 6072 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6104 | 1 | — | 0100-giac-1.js |
| keptCut | 6111 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6162 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6187 | 14 | defCount | 0100-giac-1.js |
| saveArgs | 6219 | 16 | — | 0100-giac-1.js |
| definitionMade | 6235 | 27 | — | 0100-giac-1.js |
| setInput | 6262 | 12 | — | 0100-giac-1.js |
| hasAns | 6280 | 1 | — | 0110-giac-2.js |
| ansResolved | 6281 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6302 | 7 | — | 0110-giac-2.js |
| announce | 6334 | 7 | — | 0110-giac-2.js |
| formBoxes | 6367 | 1 | — | 0110-giac-2.js |
| cfRow | 6369 | 1 | — | 0110-giac-2.js |
| cfCol | 6370 | 1 | — | 0110-giac-2.js |
| cfOp | 6371 | 1 | — | 0110-giac-2.js |
| cfBig | 6372 | 1 | — | 0110-giac-2.js |
| cfT | 6373 | 1 | — | 0110-giac-2.js |
| cfLbl | 6374 | 1 | — | 0110-giac-2.js |
| textWidth | 6474 | 1 | — | 0110-giac-2.js |
| cfTeX | 6476 | 1 | — | 0110-giac-2.js |
| renderTeX | 6477 | 4 | — | 0110-giac-2.js |
| scanBox | 6485 | 11 | — | 0110-giac-2.js |
| boxText | 6497 | 5 | — | 0110-giac-2.js |
| asUnknown | 6505 | 5 | — | 0110-giac-2.js |
| formUnknown | 6513 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6515 | 9 | — | 0110-giac-2.js |
| formVar | 6525 | 5 | — | 0110-giac-2.js |
| formValue | 6530 | 10 | — | 0110-giac-2.js |
| eqNames | 6541 | 4 | — | 0110-giac-2.js |
| countEq | 6545 | 1 | — | 0110-giac-2.js |
| formProblems | 6547 | 36 | — | 0110-giac-2.js |
| formMissing | 6584 | 9 | — | 0110-giac-2.js |
| openForm | 6594 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6717 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6779 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6803 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6853 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6857 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6892 | 7 | — | 0110-giac-2.js |
| showCellPos | 6899 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6904 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6933 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6943 | 1 | — | 0110-giac-2.js |
| buildEquations | 6944 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6978 | 2 | — | 0110-giac-2.js |
| removeEquation | 6980 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6991 | 6 | — | 0110-giac-2.js |
| eqSide | 6998 | 5 | — | 0110-giac-2.js |
| solveExpr | 7003 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7017 | 4 | — | 0110-giac-2.js |
| closeForm | 7021 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7033 | 4 | — | 0110-giac-2.js |
| focusBox | 7040 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7049 | 11 | — | 0110-giac-2.js |
| formEnter | 7063 | 17 | — | 0110-giac-2.js |
| formChanged | 7080 | 68 | — | 0110-giac-2.js |
| revealResult | 7152 | 14 | — | 0110-giac-2.js |
| formInsert | 7167 | 17 | — | 0110-giac-2.js |
| formCalculate | 7184 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7217 | 8 | — | 0110-giac-2.js |
| formRestore | 7225 | 8 | — | 0110-giac-2.js |
| formRemember | 7234 | 19 | — | 0110-giac-2.js |
| keepDraft | 7256 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7261 | 5 | — | 0110-giac-2.js |
| formStep | 7267 | 14 | — | 0110-giac-2.js |
| formClear | 7281 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7292 | 23 | — | 0110-giac-2.js |
| matrixCells | 7316 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7326 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7339 | 8 | — | 0110-giac-2.js |
| tableIn | 7356 | 18 | — | 0110-giac-2.js |
| splitRow | 7374 | 1 | — | 0110-giac-2.js |
| pasteValue | 7381 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7389 | 10 | — | 0110-giac-2.js |
| pastedValues | 7400 | 7 | — | 0110-giac-2.js |
| pastedCells | 7408 | 8 | — | 0110-giac-2.js |
| pasteText | 7418 | 6 | — | 0110-giac-2.js |
| clipApi | 7427 | 1 | — | 0110-giac-2.js |
| clipShow | 7430 | 4 | — | 0110-giac-2.js |
| clipLook | 7434 | 8 | — | 0110-giac-2.js |
| clipPaste | 7442 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7455 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7524 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7533 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7562 | 27 | — | 0110-giac-2.js |
| parseBlock | 7590 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7604 | 21 | — | 0110-giac-2.js |
| formPaste | 7625 | 28 | — | 0110-giac-2.js |
| splitTop | 7655 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7666 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7709 | 9 | — | 0110-giac-2.js |
| hasX | 7724 | 1 | — | 0110-giac-2.js |
| r6 | 7725 | 1 | — | 0110-giac-2.js |
| eqVars | 7726 | 4 | — | 0110-giac-2.js |
| formGraphable | 7730 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7750 | 12 | — | 0110-giac-2.js |
| around | 7762 | 1 | — | 0110-giac-2.js |
| pairText | 7763 | 1 | — | 0110-giac-2.js |
| formGraph | 7764 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7848 | 11 | — | 0120-giac-3.js |
| plotSystem | 7860 | 15 | — | 0120-giac-3.js |
| matrixRows | 7886 | 15 | — | 0120-giac-3.js |
| graphRoute | 7901 | 39 | — | 0120-giac-3.js |
| graphOf | 7940 | 23 | — | 0120-giac-3.js |
| graphLabel | 7964 | 2 | — | 0120-giac-3.js |
| plottable | 7971 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7980 | 1 | — | 0120-giac-3.js |
| beforeClose | 7982 | 4 | — | 0120-giac-3.js |
| selectBox | 7988 | 17 | — | 0120-giac-3.js |
| firstPart | 8007 | 1 | — | 0120-giac-3.js |
| referenceParts | 8021 | 1 | — | 0120-giac-3.js |
| referenceText | 8022 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8023 | 1 | — | 0120-giac-3.js |
| lineRefs | 8025 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8026 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8053 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8075 | 1 | — | 0120-giac-3.js |
| asValue | 8078 | 1 | — | 0120-giac-3.js |
| refsPut | 8080 | 23 | — | 0120-giac-3.js |
| putAns | 8109 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8120 | 1 | — | 0120-giac-3.js |
| isOwnName | 8131 | 1 | — | 0120-giac-3.js |
| ansApart | 8132 | 1 | — | 0120-giac-3.js |
| ansFixed | 8133 | 12 | — | 0120-giac-3.js |
| ansNot | 8145 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8159 | 1 | — | 0120-giac-3.js |
| hasConstant | 8192 | 4 | — | 0120-giac-3.js |
| rowValue | 8197 | 9 | — | 0120-giac-3.js |
| insertText | 8210 | 1 | — | 0120-giac-3.js |
| wrapValue | 8211 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8214 | 7 | — | 0120-giac-3.js |
| roundHowText | 8222 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8228 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8234 | 1 | — | 0120-giac-3.js |
| sureZeros | 8239 | 5 | — | 0120-giac-3.js |
| farFrom | 8245 | 8 | — | 0120-giac-3.js |
| halfUlp | 8254 | 1 | — | 0120-giac-3.js |
| keptValue | 8262 | 10 | — | 0120-giac-3.js |
| applyUnc | 8274 | 1 | — | 0120-giac-3.js |
| settlePM | 8279 | 1 | — | 0120-giac-3.js |
| settleUnc | 8284 | 23 | — | 0120-giac-3.js |
| pmRight | 8324 | 1 | — | 0120-giac-3.js |
| lossKind | 8325 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8340 | 1 | — | 0120-giac-3.js |
| lossFound | 8344 | 18 | — | 0120-giac-3.js |
| settleLoss | 8364 | 35 | — | 0120-giac-3.js |
| lossPreview | 8401 | 6 | — | 0120-giac-3.js |
| decParts | 8409 | 1 | — | 0120-giac-3.js |
| sigDigits | 8411 | 1 | — | 0120-giac-3.js |
| roundSig | 8413 | 1 | — | 0120-giac-3.js |
| decAgree | 8415 | 1 | — | 0120-giac-3.js |
| curPrecision | 8417 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8421 | 1 | — | 0120-giac-3.js |
| ansBack | 8437 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8455 | 1 | — | 0120-giac-3.js |
| bigGet | 8461 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8464 | 1 | — | 0120-giac-3.js |
| bigTried | 8465 | 1 | — | 0120-giac-3.js |
| hpGet | 8466 | 1 | — | 0120-giac-3.js |
| selUnc | 8470 | 5 | — | 0120-giac-3.js |
| lineUsable | 8476 | 1 | — | 0120-giac-3.js |
| refApprox | 8478 | 7 | — | 0120-giac-3.js |
| refineRefs | 8489 | 36 | — | 0120-giac-3.js |
| askExact | 8535 | 8 | — | 0120-giac-3.js |
| askValue | 8543 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8553 | 23 | — | 0120-giac-3.js |
| knowSure | 8578 | 26 | — | 0120-giac-3.js |
| sureRefs | 8605 | 6 | — | 0120-giac-3.js |
| lineAgain | 8616 | 1 | — | 0120-giac-3.js |
| ungrouped | 8617 | 1 | — | 0120-giac-3.js |
| bigExact | 8618 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8659 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8671 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8677 | 4 | — | 0120-giac-3.js |
| insertResult | 8682 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8721 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8730 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8732 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8738 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8739 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8747 | 1 | — | 0120-giac-3.js |
| renderHistory | 8755 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8794 | 4 | — | 0120-giac-3.js |
| drawOlder | 8798 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8813 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8817 | 12 | — | 0120-giac-3.js |
| historyItem | 8830 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8893 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8919 | 16 | — | 0120-giac-3.js |
| oneItems | 8942 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8943 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8944 | 11 | — | 0120-giac-3.js |
| oneLines | 8955 | 14 | — | 0120-giac-3.js |
| edgeFade | 8971 | 6 | — | 0120-giac-3.js |
| fadeSel | 8981 | 1 | — | 0120-giac-3.js |
| fadesIn | 8982 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8995 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9007 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9038 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9090 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9091 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9099 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9134 | 1 | — | 0120-giac-3.js |
| historyMenu | 9135 | 93 | — | 0120-giac-3.js |
| functionOfX | 9231 | 8 | — | 0120-giac-3.js |
| outerParens | 9240 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9259 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9318 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9328 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9338 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9351 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9356 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9368 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9370 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9383 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9386 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9406 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9412 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9413 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9420 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9450 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9451 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9455 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9473 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9591 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9638 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9829 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9891 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9926 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9947 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11061 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11075 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11078 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11084 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11085 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11102 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11106 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11107 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11119 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11129 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11191 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11231 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11364 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11406 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11413 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11414 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11426 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11427 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11428 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11429 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11435 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11461 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11475 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11482 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11498 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11566 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11608 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11617 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11626 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11635 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11645 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11661 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11669 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11675 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11691 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11696 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11708 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11709 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11711 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11714 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11720 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11733 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11734 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11736 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11743 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11761 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11772 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11777 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11791 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11807 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11814 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11822 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11823 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11872 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11874 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11921 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11939 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11947 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11968 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11969 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11982 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11998 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12032 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12046 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12053 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12054 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12066 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12071 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12232 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12242 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12260 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12269 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12290 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12296 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12317 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12323 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12333 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12348 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12380 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12385 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12424 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12454 | 4 | — | 0150-a-line-of-the.js |
| layers | 12458 | 17 | — | 0150-a-line-of-the.js |
| panel | 12477 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12522 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12597 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12605 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12622 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12673 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12703 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12730 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12735 | 14 | — | 0160-examples.js |
| runStarter | 12749 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12759 | 1 | — | 0160-examples.js |
| useExample | 12901 | 4 | — | 0160-examples.js |
| openExamples | 12905 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12941 | 8 | — | 0170-catalogs.js |
| readCatalog | 12949 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13003 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13011 | 7 | — | 0170-catalogs.js |
| catName | 13059 | 1 | — | 0170-catalogs.js |
| openCatalog | 13221 | 68 | — | 0170-catalogs.js |
| localName | 13294 | 8 | — | 0170-catalogs.js |
| catalogRow | 13302 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13342 | 6 | — | 0170-catalogs.js |
| argSep | 13350 | 1 | — | 0170-catalogs.js |
| syntaxText | 13351 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13362 | 4 | — | 0170-catalogs.js |
| useItem | 13366 | 5 | — | 0170-catalogs.js |
| unitText | 13409 | 5 | — | 0170-catalogs.js |
| loadSugData | 13414 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13421 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13449 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13465 | 15 | — | 0170-catalogs.js |
| unitsIn | 13482 | 14 | — | 0170-catalogs.js |
| unitNote | 13496 | 1 | — | 0170-catalogs.js |
| conversionChips | 13524 | 13 | — | 0170-catalogs.js |
| nameChips | 13539 | 40 | — | 0170-catalogs.js |
| unitCategory | 13580 | 4 | — | 0170-catalogs.js |
| showSuggest | 13584 | 11 | — | 0170-catalogs.js |
| applySuggest | 13596 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13623 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13665 | 62 | — | 0170-catalogs.js |
| argContext | 13733 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13751 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13788 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13820 | 1 | — | 0180-plot.js |
| topParts | 13822 | 12 | — | 0180-plot.js |
| topEquals | 13835 | 9 | — | 0180-plot.js |
| polarText | 13845 | 1 | — | 0180-plot.js |
| lineItems | 13847 | 28 | — | 0180-plot.js |
| equal2dKey | 13879 | 1 | — | 0180-plot.js |
| equal2dFor | 13880 | 9 | — | 0180-plot.js |
| plotItems | 13889 | 7 | — | 0180-plot.js |
| itemDefines | 13899 | 1 | — | 0180-plot.js |
| boxKind | 13914 | 1 | — | 0180-plot.js |
| tRange | 13916 | 1 | — | 0180-plot.js |
| sampleCurve | 13918 | 28 | — | 0180-plot.js |
| marchCells | 13948 | 48 | — | 0180-plot.js |
| gridAxis | 13996 | 1 | — | 0180-plot.js |
| computeImplicit | 13998 | 50 | — | 0180-plot.js |
| implicitWindow | 14049 | 8 | — | 0180-plot.js |
| shownExpr | 14060 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14072 | 1 | — | 0190-sliders.js |
| fkLetters | 14075 | 4 | — | 0190-sliders.js |
| sliderLetters | 14079 | 10 | — | 0190-sliders.js |
| withSliders | 14090 | 4 | — | 0190-sliders.js |
| sliderOf | 14097 | 9 | — | 0190-sliders.js |
| sliderSet | 14106 | 5 | — | 0190-sliders.js |
| sliderValues | 14111 | 5 | — | 0190-sliders.js |
| sliderShown | 14116 | 1 | — | 0190-sliders.js |
| sliderBox | 14119 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14247 | 22 | — | 0190-sliders.js |
| sliderGif | 14271 | 39 | — | 0190-sliders.js |
| frameWithBand | 14311 | 12 | — | 0190-sliders.js |
| closedCurve | 14325 | 6 | — | 0190-sliders.js |
| selfCrossings | 14337 | 35 | — | 0190-sliders.js |
| crossesItself | 14372 | 40 | — | 0190-sliders.js |
| polarCover | 14421 | 42 | — | 0190-sliders.js |
| overlapShare | 14463 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14503 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14534 | 1 | — | 0190-sliders.js |
| curveValue | 14535 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14556 | 23 | — | 0190-sliders.js |
| computeCurves | 14579 | 12 | — | 0190-sliders.js |
| curvesBox | 14592 | 8 | — | 0190-sliders.js |
| drawCurves | 14600 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14620 | 10 | — | 0190-sliders.js |
| openPlot | 14630 | 213 | — | 0190-sliders.js |
| openPlotWith | 14851 | 30 | — | 0190-sliders.js |
| askEngine | 14886 | 4 | — | 0190-sliders.js |
| askNumber | 14895 | 4 | — | 0190-sliders.js |
| askText | 14901 | 1 | — | 0190-sliders.js |
| withoutC | 14905 | 8 | — | 0190-sliders.js |
| applyPending | 14914 | 45 | — | 0190-sliders.js |
| compute | 14959 | 98 | — | 0190-sliders.js |
| autoView | 15057 | 50 | — | 0190-sliders.js |
| ctlRoom | 15108 | 4 | — | 0190-sliders.js |
| withoutRoom | 15113 | 5 | — | 0190-sliders.js |
| gifRoom | 15119 | 5 | — | 0190-sliders.js |
| niceStep | 15124 | 6 | — | 0190-sliders.js |
| fmt | 15131 | 7 | — | 0190-sliders.js |
| gridValues | 15140 | 8 | — | 0190-sliders.js |
| viewOk | 15149 | 4 | — | 0190-sliders.js |
| draw | 15153 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15264 | 27 | — | 0190-sliders.js |
| shortValue | 15293 | 10 | — | 0190-sliders.js |
| zoom | 15303 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15334 | 134 | — | 0190-sliders.js |
| showPoint | 15468 | 22 | — | 0190-sliders.js |
| setItems | 15491 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15523 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15571 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15572 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15577 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15593 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15597 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15598 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15613 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15642 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15652 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15677 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15738 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15743 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15744 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15746 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15750 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15761 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15772 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15782 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15808 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15826 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15850 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15862 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15871 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15874 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15876 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15884 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15904 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15927 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15937 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15951 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15977 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15979 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15985 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16000 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16008 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16010 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16030 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16053 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16059 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16066 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16088 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16119 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16125 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16135 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16167 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16187 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16189 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16199 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16217 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16225 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16232 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16249 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16261 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16274 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16276 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16281 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16287 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16288 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16290 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16291 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16298 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16308 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16316 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16368 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16373 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16381 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16396 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16428 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16497 | 65 | — | 0230-area.js |
| syncAreaBox | 16563 | 8 | — | 0230-area.js |
| setAreaOpen | 16573 | 11 | — | 0230-area.js |
| revToggled | 16586 | 11 | — | 0230-area.js |
| revFailed | 16605 | 6 | — | 0230-area.js |
| revLit | 16611 | 1 | — | 0230-area.js |
| revTo3d | 16612 | 25 | — | 0230-area.js |
| revHint | 16639 | 13 | — | 0230-area.js |
| revReady | 16654 | 7 | — | 0230-area.js |
| buildShapes | 16665 | 27 | — | 0230-area.js |
| buildShapes2d | 16692 | 1 | — | 0230-area.js |
| drawShape2d | 16695 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16707 | 23 | — | 0230-area.js |
| areaG | 16730 | 1 | — | 0230-area.js |
| areaTyped | 16734 | 1 | — | 0230-area.js |
| areaPairChanged | 16735 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16807 | 16 | — | 0230-area.js |
| findCrossings | 16827 | 44 | — | 0230-area.js |
| crossingsOver | 16874 | 12 | — | 0230-area.js |
| niceNumber | 16888 | 14 | — | 0230-area.js |
| short | 16902 | 1 | — | 0230-area.js |
| splitRoots | 16904 | 8 | — | 0230-area.js |
| computeArea | 16915 | 12 | — | 0230-area.js |
| areaNotDrawn | 16928 | 10 | — | 0230-area.js |
| areaKey | 16939 | 4 | — | 0230-area.js |
| showAreaMode | 16943 | 7 | — | 0230-area.js |
| setAreaMode | 16950 | 11 | — | 0230-area.js |
| revealArea | 16962 | 9 | — | 0230-area.js |
| computeAreaOnly | 16972 | 95 | — | 0230-area.js |
| seriesY | 17069 | 11 | — | 0230-area.js |
| drawArea | 17080 | 88 | — | 0230-area.js |
| fmtK | 17169 | 5 | — | 0230-area.js |
| revState | 17175 | 4 | — | 0230-area.js |
| revUndoable | 17179 | 12 | — | 0230-area.js |
| revRestore | 17191 | 7 | — | 0230-area.js |
| revOpen | 17199 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17218 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17219 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17221 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17226 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17238 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17241 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17254 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17269 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17318 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17325 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17332 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17343 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17366 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17387 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17401 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17411 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17415 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17470 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17472 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17618 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17645 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17736 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17882 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17914 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17927 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17943 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17944 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17946 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17958 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17971 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17978 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17982 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17993 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18199 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18216 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18382 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18400 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18403 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18427 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18447 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18454 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18479 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18492 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18558 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18671 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18706 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18719 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18749 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18771 | 1 | — | 0260-volume.js |
| shapeTo3d | 18773 | 7 | — | 0260-volume.js |
| buildVolume3d | 18780 | 146 | — | 0260-volume.js |
| volumeAuto | 18928 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18940 | 7 | — | 0260-volume.js |
| drawSphere | 18949 | 26 | — | 0260-volume.js |
| clearVolume | 18976 | 8 | — | 0260-volume.js |
| setVolumeShade | 18986 | 15 | — | 0260-volume.js |
| solidNow | 19009 | 7 | — | 0260-volume.js |
| showSolidValues | 19016 | 17 | — | 0260-volume.js |
| solidRefresh | 19034 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19039 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19046 | 30 | — | 0260-volume.js |
| volumeSetup | 19077 | 10 | — | 0260-volume.js |
| realRegion | 19097 | 10 | — | 0260-volume.js |
| findRealRegion | 19107 | 58 | — | 0260-volume.js |
| signChanges | 19166 | 9 | — | 0260-volume.js |
| polar | 19175 | 1 | — | 0260-volume.js |
| regionExpr | 19178 | 6 | — | 0260-volume.js |
| regionNumeric | 19186 | 10 | — | 0260-volume.js |
| regionDigits | 19197 | 1 | — | 0260-volume.js |
| regionExact | 19203 | 1 | — | 0260-volume.js |
| regionIntegral | 19206 | 8 | — | 0260-volume.js |
| aboutValue | 19215 | 1 | — | 0260-volume.js |
| computeVolume | 19218 | 32 | — | 0260-volume.js |
| encOffer | 19253 | 9 | — | 0260-volume.js |
| computeSurface | 19264 | 71 | — | 0260-volume.js |
| encD | 19358 | 1 | — | 0260-volume.js |
| encGrid | 19360 | 5 | — | 0260-volume.js |
| encParts | 19366 | 22 | — | 0260-volume.js |
| encEdge | 19390 | 14 | — | 0260-volume.js |
| nearSimples | 19405 | 12 | — | 0260-volume.js |
| nearSimple | 19417 | 1 | — | 0260-volume.js |
| shiftSq | 19419 | 1 | — | 0260-volume.js |
| encValues | 19421 | 1 | — | 0260-volume.js |
| encRound | 19423 | 39 | — | 0260-volume.js |
| encRect | 19464 | 33 | — | 0260-volume.js |
| encSum | 19499 | 28 | — | 0260-volume.js |
| encNumeric | 19529 | 6 | — | 0260-volume.js |
| encText | 19536 | 12 | — | 0260-volume.js |
| encExpr | 19550 | 13 | — | 0260-volume.js |
| encIntegral | 19565 | 20 | — | 0260-volume.js |
| encRegion | 19588 | 34 | — | 0260-volume.js |
| computeEnclosed | 19623 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19713 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19714 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19727 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19739 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19760 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19762 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19862 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19935 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19952 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19952 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19954 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19962 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19977 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19985 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19991 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20026 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20036 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20048 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20132 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20138 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20147 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20226 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20228 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20237 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20262 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20293 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20359 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20379 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20392 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20403 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20404 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20410 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20468 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20469 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20469 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20470 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20471 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20472 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20473 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20510 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20524 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20525 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20531 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20555 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20564 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20599 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20606 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20609 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20616 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20634 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20641 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20669 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20676 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20681 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20682 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20872 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20885 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20935 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20943 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20959 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20993 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21011 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21012 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21019 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21025 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21037 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21042 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21057 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21076 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21097 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21147 | 10 | — | 0290-3d-plot-1.js |
| labText | 21158 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21161 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21162 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21173 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21188 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21193 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21212 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21227 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21256 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21258 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21260 | 1 | — | 0290-3d-plot-1.js |
| digits | 21262 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21272 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21276 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21283 | 29 | — | 0290-3d-plot-1.js |
| digText | 21313 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21322 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21324 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21326 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21330 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21342 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21422 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21431 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21447 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21454 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21627 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21654 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21683 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21704 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21716 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21729 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21742 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21800 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21803 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21832 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21910 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21941 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21982 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22027 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22034 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22040 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22049 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22054 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22060 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22061 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22062 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22066 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22067 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22068 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22076 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22128 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22152 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22209 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22239 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22272 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22296 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22303 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22362 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22369 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22580 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22599 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22642 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22645 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22646 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22648 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22652 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22658 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22773 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22822 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22842 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22977 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22990 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23047 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23168 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23333 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23376 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23577 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23598 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23600 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23611 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23630 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23661 | 1 | — | 0310-3d-plot-3.js |
| pp | 23663 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23666 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23673 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23683 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23690 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23728 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23768 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23776 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23783 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23813 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23815 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23822 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23839 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23853 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23928 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24043 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24113 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24142 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24195 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24220 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24279 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24291 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24543 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24547 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25334 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25347 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25368 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25399 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25619 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25620 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25622 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25631 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25632 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25634 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25637 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25638 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25644 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25655 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25656 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25669 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25702 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25716 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25736 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25759 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25783 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25803 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25820 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25825 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25831 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25845 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25846 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25863 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25889 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25900 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25924 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25937 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25964 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26507 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26513 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26515 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26534 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26592 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26596 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26602 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26610 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26623 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26828 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26890 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26893 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26896 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26897 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26898 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26924 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26931 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26943 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26952 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26972 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26995 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27001 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27005 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27024 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27062 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27106 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27140 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27142 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27143 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27149 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27151 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27163 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27176 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27188 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27199 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27218 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27231 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27253 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27260 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27272 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27277 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27322 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27350 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27365 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27413 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27636 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27661 | 14 | — | 0380-user-definitions.js |
| noteNames | 27676 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27695 | 8 | — | 0380-user-definitions.js |
| noArgument | 27704 | 1 | — | 0380-user-definitions.js |
| savedForm | 27706 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27711 | 30 | — | 0380-user-definitions.js |
| renameDef | 27745 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27756 | 5 | — | 0380-user-definitions.js |
| defsNow | 27762 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27768 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27784 | 1 | — | 0380-user-definitions.js |
| openDefs | 27785 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27940 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27948 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27967 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27995 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28005 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28006 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28015 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28026 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28036 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28080 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28101 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28113 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28126 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28139 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28140 | 28 | — | 0400-history-search-selection.js |
| selKey | 28173 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28174 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28198 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28223 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28231 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28260 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28268 | 12 | — | 0400-history-search-selection.js |
| selMore | 28280 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28353 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28358 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28370 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28371 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28387 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28396 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28426 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28440 | 7 | — | 0410-memory-keys.js |
| showMemory | 28447 | 10 | — | 0410-memory-keys.js |
| memOp | 28463 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28482 | 1 | — | 0410-memory-keys.js |
| memRecall | 28491 | 3 | — | 0410-memory-keys.js |
| memAdd | 28496 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28566 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28572 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28589 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28594 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28611 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28621 | 5 | — | 0420-what-is-new.js |
| CARDS | 28628 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28636 | 5 | — | 0420-what-is-new.js |
| closeNews | 28643 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28644 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28688 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28711 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28712 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28715 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28726 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28728 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28757 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28767 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28772 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28781 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28831 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28833 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28849 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28859 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28869 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28877 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28879 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28900 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28922 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28940 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28949 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28966 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28969 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28975 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28984 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28994 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29005 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29030 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29034 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29041 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29062 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29063 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29077 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29083 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29089 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29104 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29208 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29215 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29243 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29249 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29258 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29265 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29272 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29274 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29280 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29285 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29290 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29291 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29292 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29301 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29306 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29317 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29324 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29348 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29351 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29368 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29399 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29406 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29409 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29412 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29416 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29427 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29446 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29668 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29686 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29688 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29696 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29700 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29707 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29716 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29723 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29730 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29758 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29759 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29763 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29775 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29789 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29851 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29884 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29971 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29984 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30021 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30023 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30025 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30028 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30035 | 1 | — | 0440-everyday-calculations.js |
| grown | 30038 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30040 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30119 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30121 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30160 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30167 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30169 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30170 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30172 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30172 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30174 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30176 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30179 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30183 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30183 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30185 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30186 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30187 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30189 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30191 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30204 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30208 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30209 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30213 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30272 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30282 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30292 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30390 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30464 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30513 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30590 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30634 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30644 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30704 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30711 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30713 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30733 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30734 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30735 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30737 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30740 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30741 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30787 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30802 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30806 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30812 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30818 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30865 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30881 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30883 | 5 | — | 0460-statistics-1.js |
| statNum | 30889 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30904 | 5 | — | 0460-statistics-1.js |
| statVal | 30913 | 4 | — | 0460-statistics-1.js |
| statPlain | 30925 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30936 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30948 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30960 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30973 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30980 | 4 | — | 0460-statistics-1.js |
| statMedian | 30990 | 1 | — | 0460-statistics-1.js |
| statSum | 30994 | 5 | — | 0460-statistics-1.js |
| statOne | 31000 | 17 | — | 0460-statistics-1.js |
| allSame | 31020 | 1 | — | 0460-statistics-1.js |
| statLine | 31023 | 17 | — | 0460-statistics-1.js |
| statR2 | 31042 | 10 | — | 0460-statistics-1.js |
| statModels | 31053 | 107 | — | 0460-statistics-1.js |
| NOTE_EX | 31173 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31187 | 1 | — | 0460-statistics-1.js |
| notePut | 31188 | 1 | — | 0460-statistics-1.js |
| noteSum | 31189 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31190 | 21 | — | 0460-statistics-1.js |
| slipKey | 31239 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31241 | 155 | — | 0460-statistics-1.js |
| importDecode | 31411 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31429 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31450 | 7 | — | 0460-statistics-1.js |
| importParse | 31458 | 33 | — | 0460-statistics-1.js |
| importFailText | 31491 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31502 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31517 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31593 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31617 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31623 | 2 | — | 0460-statistics-1.js |
| noteWord | 31627 | 1 | — | 0460-statistics-1.js |
| noteUses | 31629 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31643 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32337 | 9 | — | 0470-statistics-2.js |
| DISTS | 32347 | 7 | — | 0470-statistics-2.js |
| distCheck | 32356 | 7 | — | 0470-statistics-2.js |
| distPdf | 32364 | 14 | — | 0470-statistics-2.js |
| distMoments | 32399 | 7 | — | 0470-statistics-2.js |
| distRange | 32406 | 8 | — | 0470-statistics-2.js |
| distExpr | 32420 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32437 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32480 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32508 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32524 | 8 | — | 0470-statistics-2.js |
| tickNum | 32532 | 1 | — | 0470-statistics-2.js |
| binStep | 32536 | 10 | — | 0470-statistics-2.js |
| statPoly | 32547 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32568 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32570 | 1 | — | 0470-statistics-2.js |
| statsNow | 32576 | 1 | — | 0470-statistics-2.js |
| statsWith | 32583 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32595 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32618 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32632 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33382 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33386 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33387 | 1 | — | 0470-statistics-2.js |
| unitKind | 33398 | 1 | — | 0470-statistics-2.js |
| convUnits | 33401 | 1 | — | 0470-statistics-2.js |
| unitShort | 33403 | 1 | — | 0470-statistics-2.js |
| unitName | 33405 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33407 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33408 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33410 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33412 | 4 | — | 0470-statistics-2.js |
| plainText | 33422 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33424 | 6 | — | 0470-statistics-2.js |
| currencySign | 33431 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33436 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33438 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33441 | 1 | — | 0470-statistics-2.js |
| unitParts | 33443 | 12 | — | 0470-statistics-2.js |
| unitFind | 33456 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33470 | 33 | — | 0470-statistics-2.js |
| openConverter | 33505 | 5 | — | 0470-statistics-2.js |
| convertPane | 33517 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33524 | 248 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33978 | 1 | — | 0480-tools-1.js |
| toolMatches | 33979 | 6 | — | 0480-tools-1.js |
| toolTexts | 33990 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34003 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34012 | 4 | — | 0480-tools-1.js |
| toolMoment | 34021 | 1 | — | 0480-tools-1.js |
| toolCopy | 34022 | 1 | — | 0480-tools-1.js |
| toolKeep | 34023 | 1 | — | 0480-tools-1.js |
| toolMemo | 34025 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34026 | 1 | — | 0480-tools-1.js |
| itApi | 34027 | 8 | — | 0480-tools-1.js |
| loadCAD | 34036 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34042 | 4 | — | 0480-tools-1.js |
| cadApi | 34046 | 12 | — | 0480-tools-1.js |
| openCAD | 34058 | 4 | — | 0480-tools-1.js |
| pickCad | 34064 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34089 | 8 | — | 0480-tools-1.js |
| cadArrived | 34097 | 26 | — | 0480-tools-1.js |
| loadAR | 34124 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34127 | 4 | — | 0480-tools-1.js |
| arApi | 34133 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34140 | 3 | — | 0480-tools-1.js |
| loadTech | 34146 | 4 | — | 0480-tools-1.js |
| jsonOf | 34150 | 1 | — | 0480-tools-1.js |
| techApi | 34151 | 23 | — | 0480-tools-1.js |
| openTech | 34174 | 3 | — | 0480-tools-1.js |
| openToolLine | 34178 | 1 | — | 0480-tools-1.js |
| itKindOf | 34183 | 17 | — | 0480-tools-1.js |
| itWork | 34200 | 4 | — | 0480-tools-1.js |
| itPreview | 34205 | 8 | — | 0480-tools-1.js |
| itCommit | 34214 | 13 | — | 0480-tools-1.js |
| updateItBand | 34230 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34246 | 3 | — | 0480-tools-1.js |
| useTool | 34249 | 11 | — | 0480-tools-1.js |
| toolRow | 34260 | 5 | — | 0480-tools-1.js |
| openTools | 34265 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34331 | 2 | — | 0480-tools-1.js |
| PV | 34334 | 23 | — | 0480-tools-1.js |
| PHYS | 34359 | 146 | — | 0480-tools-1.js |
| sigDigits | 34506 | 8 | — | 0480-tools-1.js |
| sigRound | 34518 | 16 | — | 0480-tools-1.js |
| unitShow | 34535 | 1 | — | 0480-tools-1.js |
| supNum | 34536 | 1 | — | 0480-tools-1.js |
| unitDim | 34539 | 8 | — | 0480-tools-1.js |
| closedExpr | 34550 | 1 | — | 0480-tools-1.js |
| physValue | 34551 | 16 | — | 0480-tools-1.js |
| physParse | 34568 | 6 | — | 0480-tools-1.js |
| physAsk | 34587 | 1 | — | 0480-tools-1.js |
| physGate | 34589 | 21 | — | 0480-tools-1.js |
| physSolve | 34610 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34662 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34859 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34860 | 1 | — | 0480-tools-1.js |
| prRng | 34863 | 5 | — | 0480-tools-1.js |
| prGcd | 34868 | 1 | — | 0480-tools-1.js |
| prQ | 34869 | 1 | — | 0480-tools-1.js |
| prQtext | 34870 | 1 | — | 0480-tools-1.js |
| prPoly | 34873 | 9 | — | 0480-tools-1.js |
| prMake | 34883 | 75 | — | 0480-tools-1.js |
| prSteps | 34959 | 1 | — | 0480-tools-1.js |
| prAsk | 34960 | 6 | — | 0480-tools-1.js |
| prAnswer | 34967 | 8 | — | 0480-tools-1.js |
| prParts | 34976 | 7 | — | 0480-tools-1.js |
| prJudge | 34984 | 23 | — | 0480-tools-1.js |
| prHint | 35008 | 11 | — | 0480-tools-1.js |
| prRedo | 35019 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35020 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35021 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35025 | 2 | — | 0480-tools-1.js |
| prIsIT | 35027 | 1 | — | 0480-tools-1.js |
| prSub | 35028 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35029 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35030 | 76 | — | 0480-tools-1.js |
| prAskIT | 35106 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35132 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35144 | 18 | — | 0480-tools-1.js |
| prHintIT | 35163 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35191 | 32 | — | 0480-tools-1.js |
| itGoName | 35339 | 6 | — | 0490-tools-2.js |
| itGo | 35345 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35350 | 23 | — | 0490-tools-2.js |
| openITIndex | 35373 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35387 | 13 | — | 0490-tools-2.js |
| prPrint | 35400 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35410 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35520 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35604 | 1 | — | 0490-tools-2.js |
| cardOf | 35613 | 1 | — | 0490-tools-2.js |
| levelName | 35614 | 1 | — | 0490-tools-2.js |
| openLearn | 35615 | 30 | — | 0490-tools-2.js |
| cardGraph | 35646 | 37 | — | 0490-tools-2.js |
| cardExample | 35687 | 18 | — | 0490-tools-2.js |
| cardSection | 35705 | 1 | — | 0490-tools-2.js |
| symLearned | 35722 | 1 | — | 0490-tools-2.js |
| symDictInto | 35723 | 25 | — | 0490-tools-2.js |
| symExample | 35752 | 7 | — | 0490-tools-2.js |
| symSlider | 35760 | 28 | — | 0490-tools-2.js |
| openSymCard | 35789 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35816 | 33 | — | 0490-tools-2.js |
| openCard | 35850 | 34 | — | 0490-tools-2.js |
| autoArgs | 35885 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35886 | 27 | — | 0490-tools-2.js |
| keyWhere | 35917 | 8 | — | 0490-tools-2.js |
| howShown | 35925 | 1 | — | 0490-tools-2.js |
| howGo | 35926 | 1 | — | 0490-tools-2.js |
| howRow | 35927 | 9 | — | 0490-tools-2.js |
| cardForLine | 35937 | 24 | — | 0490-tools-2.js |
| cardKeys | 35962 | 1 | — | 0490-tools-2.js |
| cardHow | 35967 | 7 | — | 0490-tools-2.js |
| lsE | 35975 | 1 | — | 0490-tools-2.js |
| lsS | 35976 | 1 | — | 0490-tools-2.js |
| ownText | 35978 | 1 | — | 0490-tools-2.js |
| lessonFill | 35989 | 10 | — | 0490-tools-2.js |
| prHow | 36001 | 1 | — | 0490-tools-2.js |
| unitSheet | 36004 | 10 | — | 0490-tools-2.js |
| newestLine | 36017 | 1 | — | 0490-tools-2.js |
| openToolId | 36018 | 1 | — | 0490-tools-2.js |
| open3dTry | 36019 | 7 | — | 0490-tools-2.js |
| needLine | 36026 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36027 | 36 | — | 0490-tools-2.js |
| openAppCard | 36063 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36082 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36087 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36095 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36107 | 8 | — | 0500-lists.js |
| openLists | 36115 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36139 | 2 | — | 0510-result-actions.js |
| copyActs | 36141 | 1 | — | 0510-result-actions.js |
| valueSheet | 36142 | 6 | — | 0510-result-actions.js |
| resultSheet | 36156 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36169 | 7 | — | 0510-result-actions.js |
| keepResult | 36184 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36194 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36367 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36575 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36618 | 1 | — | 0520-settings.js |
| updateChips | 36619 | 12 | — | 0520-settings.js |
| fitBar | 36639 | 6 | — | 0520-settings.js |
| fitEntry | 36664 | 27 | — | 0520-settings.js |
| fieldInSight | 36693 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36703 | 10 | — | 0520-settings.js |
| precisionOther | 36714 | 6 | — | 0520-settings.js |
| cycle | 36720 | 7 | — | 0520-settings.js |
| quickNow | 36731 | 1 | — | 0520-settings.js |
| quickSheet | 36732 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36754 | 6 | — | 0520-settings.js |
| saveSettings | 36765 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36783 | 5 | — | 0530-about.js |
| shareApp | 36789 | 6 | — | 0530-about.js |
| sendFeedback | 36797 | 9 | — | 0530-about.js |
| openAbout | 36806 | 51 | — | 0530-about.js |
| loadLicenses | 36858 | 10 | — | 0530-about.js |
| openLicenses | 36868 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36897 | 1 | — | 0540-pro.js |
| proPrompt | 36903 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36940 | 5 | — | 0540-pro.js |
| openTerms | 36948 | 1 | — | 0540-pro.js |
| cautionLine | 36954 | 4 | — | 0540-pro.js |
| joinSentences | 36959 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36964 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36976 | 1 | — | 0540-pro.js |
| PRO_LINE | 36978 | 24 | — | 0540-pro.js |
| PRO_INFO | 37003 | 32 | — | 0540-pro.js |
| proFeatures | 37039 | 7 | — | 0540-pro.js |
| proIco | 37069 | 6 | — | 0540-pro.js |
| freeFeatures | 37076 | 6 | — | 0540-pro.js |
| openPro | 37082 | 7 | — | 0540-pro.js |
| proStrip | 37093 | 18 | — | 0540-pro.js |
| fillPro | 37111 | 78 | — | 0540-pro.js |
| buyPro | 37189 | 4 | — | 0540-pro.js |
| restorePro | 37193 | 5 | — | 0540-pro.js |
| proChanged | 37199 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37215 | 30 | — | 0550-export.js |
| plainNumber | 37250 | 4 | — | 0550-export.js |
| clearHistImport | 37262 | 4 | histImport | 0550-export.js |
| importHistory | 37266 | 6 | histImport | 0550-export.js |
| csvContext | 37287 | 6 | — | 0550-export.js |
| readContext | 37293 | 13 | — | 0550-export.js |
| mapSnapshot | 37306 | 1 | — | 0550-export.js |
| fitFormOk | 37311 | 1 | — | 0550-export.js |
| histArith | 37312 | 1 | — | 0550-export.js |
| histValueOk | 37313 | 1 | — | 0550-export.js |
| saysExact | 37316 | 1 | — | 0550-export.js |
| keptValueOk | 37317 | 1 | — | 0550-export.js |
| histDec | 37325 | 1 | — | 0550-export.js |
| histKindCell | 37333 | 1 | — | 0550-export.js |
| histValueCell | 37341 | 1 | — | 0550-export.js |
| histSolFits | 37344 | 9 | — | 0550-export.js |
| histValueFits | 37356 | 21 | — | 0550-export.js |
| histToolFromFile | 37381 | 15 | — | 0550-export.js |
| exprForm | 37400 | 1 | — | 0550-export.js |
| histKeyExpr | 37401 | 1 | — | 0550-export.js |
| histFromComma | 37403 | 7 | — | 0550-export.js |
| histFromFile | 37414 | 6 | — | 0550-export.js |
| histExprFromFile | 37423 | 4 | — | 0550-export.js |
| histMinute | 37429 | 1 | — | 0550-export.js |
| histFileSame | 37442 | 23 | — | 0550-export.js |
| histAnswerKey | 37468 | 6 | — | 0550-export.js |
| histSameLine | 37477 | 2 | — | 0550-export.js |
| renumberRead | 37483 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37498 | 6 | — | 0550-export.js |
| parseHistoryFile | 37505 | 94 | — | 0550-export.js |
| histCsvKey | 37624 | 1 | — | 0550-export.js |
| readHistoryFile | 37633 | 85 | histPinned | 0550-export.js |
| historyFileText | 37722 | 1 | — | 0550-export.js |
| exportHistory | 37725 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37756 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37761 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37769 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37779 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37785 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37794 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37812 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37842 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37865 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37872 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37909 | 7 | — | 0570-back-pause.js |
| resetKeys | 37920 | 5 | — | 0570-back-pause.js |
| resetSheet | 37925 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37950 | 12 | — | 0570-back-pause.js |
| undoReady | 37964 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37968 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37970 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37973 | 7 | — | 0570-back-pause.js |
| resetAll | 37980 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38010 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38019 | 23 | — | 0570-back-pause.js |
| defsOf | 38042 | 1 | — | 0570-back-pause.js |
| namesGone | 38044 | 10 | — | 0570-back-pause.js |
| putBackLater | 38057 | 7 | — | 0570-back-pause.js |
| lostSheet | 38066 | 10 | — | 0570-back-pause.js |
| resetUndo | 38076 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38137 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38146 | 4 | — | 0570-back-pause.js |
| plainObj | 38150 | 1 | — | 0570-back-pause.js |
| keptInner | 38152 | 1 | — | 0570-back-pause.js |
| nameOk | 38154 | 1 | — | 0570-back-pause.js |
| textOk | 38155 | 1 | — | 0570-back-pause.js |
| defVarOk | 38156 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38157 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38160 | 2 | — | 0570-back-pause.js |
| backupValue | 38163 | 57 | — | 0570-back-pause.js |
| backupCheck | 38223 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38272 | 4 | — | 0570-back-pause.js |
| utf8Size | 38297 | 10 | — | 0570-back-pause.js |
| megabytes | 38307 | 1 | — | 0570-back-pause.js |
| groupedInt | 38308 | 1 | — | 0570-back-pause.js |
| backupOver | 38310 | 35 | — | 0570-back-pause.js |
| backupData | 38346 | 24 | — | 0570-back-pause.js |
| backupExport | 38370 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38407 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38421 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38439 | 13 | — | 0570-back-pause.js |
| backupArrived | 38453 | 7 | — | 0570-back-pause.js |
| backupSheet | 38461 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38491 | 1 | — | 0570-back-pause.js |
| defineEach | 38493 | 13 | — | 0570-back-pause.js |
| backupApply | 38506 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38557 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38558 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38591 | 3 | — | 0580-boot.js |
| activeSkin | 38594 | 1 | — | 0580-boot.js |
| skinFace | 38596 | 6 | — | 0580-boot.js |
| openSettingAt | 38603 | 8 | — | 0580-boot.js |
| openThemes | 38612 | 5 | — | 0580-boot.js |
| closeSkinTip | 38622 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38623 | 21 | skinTip | 0580-boot.js |
| tellBars | 38647 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38657 | 7 | — | 0580-boot.js |
| addKeyHint | 38665 | 4 | — | 0580-boot.js |
| syncKeyHints | 38669 | 6 | — | 0580-boot.js |
| fitKeyHints | 38677 | 13 | — | 0580-boot.js |
| applyTheme | 38691 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38722 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38747 | 19 | — | 0580-boot.js |
| chooseLanguage | 38769 | 5 | — | 0580-boot.js |
| langAutoLabel | 38775 | 5 | — | 0580-boot.js |
| langAutoNote | 38780 | 1 | — | 0580-boot.js |
| setLanguage | 38781 | 25 | — | 0580-boot.js |
| boot | 38830 | 29 | — | 0580-boot.js |
| startupMark | 38864 | 8 | — | 0580-boot.js |
| startEngine | 38872 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
