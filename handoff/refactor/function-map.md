# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,192、ページの関数の一番上の関数 1,803、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24693 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32852 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31870 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26113 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5714 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33765 | 256 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24437 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27567 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29676 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14776 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36620 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18139 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26782 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23522 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9683 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20828 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34912 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22515 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21600 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18362 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12198 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23314 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31466 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27996 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18926 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34608 | 146 | tools | 0480-tools-1.js |
| revShells | 17618 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17882 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5024 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15480 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12368 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1865 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2860 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1687 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11425 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1872 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2365 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28177 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8798 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2827 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28290 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31742 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1869 | 57 | 2 | keepLine, releaseKept |
| histSel | 1847 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1874 | 8 | 2 | liveCell, liveCellOff |
| page | 2156 | 8 | 2 | setPage, settingsChanged |
| sugData | 13519 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1849 | 5 | 2 | memAdd, memOp |
| backupTip | 38813 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1847 | 4 | 2 | closeNews, showNews |
| fromBand | 1875 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5643 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5643 | 3 | 2 | commit, commitWork |
| skinTip | 38878 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1847 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1874 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1945 | 2 | 2 | autoFold, foldKeys |
| refitT | 851 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 935 | 1 | 2 | openSettings, saveSettings |
| livePending | 1873 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3580 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5643 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12857 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13519 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37511 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38121 | 1 | 2 | fileSaved, saveText |
| S | 900 | 81 | 1 | openSettings |
| NF | 967 | 46 | 1 | applyNumFmt |
| commaMode | 967 | 30 | 1 | applyNumFmt |
| engineReady | 3580 | 11 | 1 | startEngine |
| ansNos | 1705 | 10 | 1 | setAnsNos |
| PRO | 1246 | 6 | 1 | proChanged |
| dualKeys | 2365 | 6 | 1 | applyDualKeys |
| keysFolded | 2409 | 6 | 1 | foldKeys |
| rpnKeys | 2320 | 5 | 1 | buildKeypad |
| histTouching | 1888 | 4 | 1 | histTouchEnd |
| digitsSeen | 29090 | 4 | 1 | digitsMark |
| histReveal | 1878 | 3 | 1 | revealHistLine |
| pinch | 2005 | 3 | 1 | bindPinch |
| engineName | 37025 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1873 | 2 | 1 | showPreview |
| progEl | 2537 | 2 | 1 | progBand |
| rpnEl | 2737 | 2 | 1 | rpnPaint |
| previewTimer | 3580 | 2 | 1 | exprChanged |
| busyTimer | 5643 | 2 | 1 | commitWork |
| flashTimer | 6007 | 2 | 1 | flashRecorded |
| iRad | 15886 | 2 | 1 | computeCurveSolid |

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
| textMax | 829 | 1 | — | 0040-settings.js |
| clampText | 830 | 1 | — | 0040-settings.js |
| textFactor | 831 | 1 | — | 0040-settings.js |
| textScale | 832 | 1 | — | 0040-settings.js |
| histScale | 833 | 1 | — | 0040-settings.js |
| wrapMode | 841 | 1 | — | 0040-settings.js |
| wrapChars | 842 | 1 | — | 0040-settings.js |
| applyWrap | 843 | 5 | — | 0040-settings.js |
| applyTextSize | 852 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 868 | 5 | refitT | 0040-settings.js |
| setTextFactor | 875 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 949 | 4 | — | 0050-number-format.js |
| localeFormat | 956 | 11 | — | 0050-number-format.js |
| groupLike | 974 | 14 | — | 0050-number-format.js |
| applyNumFmt | 989 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1021 | 14 | — | 0050-number-format.js |
| isDigit | 1035 | 1 | — | 0050-number-format.js |
| ungroupDots | 1041 | 5 | — | 0050-number-format.js |
| unApart | 1049 | 1 | — | 0050-number-format.js |
| toInternal | 1050 | 12 | — | 0050-number-format.js |
| basedPoint | 1063 | 1 | — | 0050-number-format.js |
| toDisplay | 1068 | 1 | — | 0050-number-format.js |
| answerDisplay | 1070 | 1 | — | 0050-number-format.js |
| withSigns | 1071 | 7 | — | 0050-number-format.js |
| displayed | 1078 | 8 | — | 0050-number-format.js |
| mathSource | 1103 | 13 | — | 0050-number-format.js |
| commaMath | 1117 | 17 | — | 0050-number-format.js |
| decSign | 1135 | 1 | — | 0050-number-format.js |
| digitSpaces | 1147 | 27 | — | 0050-number-format.js |
| groupedRun | 1177 | 11 | — | 0050-number-format.js |
| barsProblem | 1191 | 5 | — | 0050-number-format.js |
| formatProblem | 1197 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1247 | 8 | — | 0060-pro.js |
| proOffered | 1255 | 1 | — | 0060-pro.js |
| hasPro | 1256 | 1 | — | 0060-pro.js |
| proGate | 1327 | 6 | — | 0060-pro.js |
| maxPrecision | 1333 | 1 | — | 0060-pro.js |
| try3dLeft | 1343 | 4 | — | 0060-pro.js |
| can3d | 1347 | 1 | — | 0060-pro.js |
| may3d | 1349 | 1 | — | 0060-pro.js |
| open3dOk | 1351 | 6 | — | 0060-pro.js |
| startTry3d | 1357 | 6 | — | 0060-pro.js |
| endTry3d | 1364 | 7 | — | 0060-pro.js |
| showTry3d | 1371 | 1 | — | 0060-pro.js |
| trycadLeft | 1376 | 1 | — | 0060-pro.js |
| trycadMark | 1380 | 1 | — | 0060-pro.js |
| trycadWasOn | 1381 | 1 | — | 0060-pro.js |
| cadOk | 1382 | 12 | — | 0060-pro.js |
| endTrycad | 1394 | 6 | — | 0060-pro.js |
| left3d | 1402 | 6 | — | 0060-pro.js |
| reviewApi | 1432 | 4 | — | 0060-pro.js |
| reviewRec | 1436 | 1 | — | 0060-pro.js |
| installTime | 1444 | 6 | — | 0060-pro.js |
| reviewWhy | 1451 | 22 | — | 0060-pro.js |
| reviewMoment | 1474 | 6 | — | 0060-pro.js |
| askReview | 1480 | 6 | — | 0060-pro.js |
| reviewNote | 1486 | 1 | — | 0060-pro.js |
| noteUse | 1492 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1497 | 9 | — | 0060-pro.js |
| reviewDone | 1507 | 7 | — | 0060-pro.js |
| decimalsOnly | 1521 | 1 | — | 0060-pro.js |
| withFraction | 1523 | 1 | — | 0060-pro.js |
| optsFor | 1524 | 4 | — | 0060-pro.js |
| addNotes | 1531 | 4 | — | 0060-pro.js |
| exactBeside | 1538 | 4 | — | 0060-pro.js |
| plainerForms | 1542 | 18 | — | 0060-pro.js |
| engineOpts | 1560 | 7 | — | 0060-pro.js |
| timeLimit | 1592 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1610 | 14 | — | 0070-history.js |
| histLineCheck | 1652 | 16 | — | 0070-history.js |
| validAnsNo | 1668 | 1 | — | 0070-history.js |
| histNoOf | 1686 | 1 | — | 0070-history.js |
| numberLines | 1689 | 6 | histNo | 0070-history.js |
| ansSkip | 1704 | 1 | — | 0070-history.js |
| setAnsNos | 1713 | 4 | ansNos | 0070-history.js |
| ansOf | 1719 | 13 | — | 0070-history.js |
| ansFollowHistory | 1734 | 9 | — | 0070-history.js |
| ansOfNow | 1744 | 7 | — | 0070-history.js |
| keepAsAns | 1753 | 15 | — | 0070-history.js |
| ansAgain | 1768 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1791 | 6 | — | 0070-history.js |
| ansNowAt | 1798 | 6 | — | 0070-history.js |
| toAsk | 1819 | 1 | — | 0070-history.js |
| askUses | 1820 | 16 | — | 0070-history.js |
| saveHistoryNow | 1837 | 1 | — | 0070-history.js |
| trimHistory | 1840 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1899 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1905 | 1 | — | 0080-elements-1.js |
| histUser | 1906 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1907 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1933 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1948 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1959 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1981 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1987 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2006 | 1 | — | 0080-elements-1.js |
| pinchApply | 2009 | 9 | — | 0080-elements-1.js |
| freezeLong | 2022 | 9 | — | 0080-elements-1.js |
| thawLong | 2031 | 1 | — | 0080-elements-1.js |
| bindPinch | 2032 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2142 | 1 | — | 0080-elements-1.js |
| makeKey | 2181 | 46 | — | 0080-elements-1.js |
| bindPress | 2230 | 25 | — | 0080-elements-1.js |
| openVarPop | 2258 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2270 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2276 | 1 | — | 0080-elements-1.js |
| symPage | 2280 | 23 | — | 0080-elements-1.js |
| symFields | 2304 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2321 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2367 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2390 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2391 | 12 | — | 0080-elements-1.js |
| foldKeys | 2410 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2426 | 35 | — | 0080-elements-1.js |
| setPage | 2461 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2474 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2487 | 9 | — | 0080-elements-1.js |
| progOn | 2507 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2508 | 4 | — | 0080-elements-1.js |
| progType | 2513 | 7 | — | 0080-elements-1.js |
| progInt | 2521 | 5 | — | 0080-elements-1.js |
| progParts | 2526 | 11 | — | 0080-elements-1.js |
| progBand | 2538 | 10 | progEl | 0080-elements-1.js |
| progSave | 2548 | 1 | — | 0080-elements-1.js |
| rpnClean | 2564 | 10 | — | 0080-elements-1.js |
| rpnItem | 2575 | 8 | — | 0080-elements-1.js |
| rpnLine | 2584 | 1 | — | 0080-elements-1.js |
| rpnFill | 2586 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2593 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2600 | 1 | — | 0080-elements-1.js |
| rpnSave | 2602 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2603 | 1 | — | 0080-elements-1.js |
| rpnKey | 2607 | 7 | — | 0080-elements-1.js |
| rpnArg | 2617 | 14 | — | 0080-elements-1.js |
| rpnWork | 2634 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2644 | 1 | — | 0080-elements-1.js |
| rpnTake | 2645 | 16 | — | 0080-elements-1.js |
| rpnOp | 2661 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2686 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2697 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2708 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2714 | 7 | — | 0080-elements-1.js |
| rpnShown | 2725 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2738 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2767 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2770 | 6 | — | 0080-elements-1.js |
| progRefresh | 2777 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2782 | 37 | — | 0080-elements-1.js |
| offerUndo | 2828 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2833 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2851 | 6 | — | 0080-elements-1.js |
| nfOpts | 2861 | 1 | — | 0080-elements-1.js |
| tgt | 2865 | 1 | — | 0080-elements-1.js |
| boxed | 2865 | 1 | — | 0080-elements-1.js |
| targetChanged | 2868 | 1 | — | 0080-elements-1.js |
| boxSelected | 2870 | 1 | — | 0080-elements-1.js |
| stepOver | 2872 | 1 | — | 0080-elements-1.js |
| insert | 2873 | 34 | — | 0080-elements-1.js |
| naturalKey | 2912 | 17 | — | 0080-elements-1.js |
| naturalMove | 2931 | 11 | — | 0080-elements-1.js |
| mlOn | 2950 | 1 | — | 0080-elements-1.js |
| mlSetup | 2961 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2992 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2994 | 1 | — | 0080-elements-1.js |
| mlFromField | 2998 | 22 | — | 0080-elements-1.js |
| mlPlain | 3020 | 5 | — | 0080-elements-1.js |
| mlChanged | 3027 | 9 | — | 0080-elements-1.js |
| mlText | 3036 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3037 | 2 | — | 0080-elements-1.js |
| mlWords | 3040 | 5 | — | 0080-elements-1.js |
| mlInsert | 3046 | 14 | — | 0080-elements-1.js |
| mlAction | 3061 | 8 | — | 0080-elements-1.js |
| action | 3069 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3159 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3278 | 14 | — | 0080-elements-1.js |
| autosize | 3292 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3314 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3321 | 15 | — | 0080-elements-1.js |
| revealX | 3336 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3359 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3394 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3395 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3431 | 1 | — | 0086-key-modes.js |
| kmParen | 3433 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3439 | 5 | — | 0086-key-modes.js |
| kmBuild | 3444 | 12 | — | 0086-key-modes.js |
| firstModes | 3457 | 5 | — | 0086-key-modes.js |
| kmTitle | 3462 | 1 | — | 0086-key-modes.js |
| kmChoose | 3463 | 5 | — | 0086-key-modes.js |
| kmSet | 3468 | 4 | — | 0086-key-modes.js |
| kmSync | 3473 | 23 | — | 0086-key-modes.js |
| kmLeave | 3497 | 1 | — | 0086-key-modes.js |
| focusExpr | 3498 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3512 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3531 | 9 | — | 0090-elements-2.js |
| givenExpr | 3547 | 23 | — | 0090-elements-2.js |
| normalizeField | 3570 | 7 | — | 0090-elements-2.js |
| noteField | 3587 | 9 | — | 0090-elements-2.js |
| stepField | 3596 | 13 | — | 0090-elements-2.js |
| syncTyping | 3611 | 1 | — | 0090-elements-2.js |
| exprChanged | 3612 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3633 | 1 | — | 0090-elements-2.js |
| asRead | 3634 | 1 | — | 0090-elements-2.js |
| treeProblem | 3636 | 23 | — | 0090-elements-2.js |
| isOpen | 3660 | 1 | — | 0090-elements-2.js |
| updateMathView | 3664 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3697 | 9 | — | 0090-elements-2.js |
| mathMarks | 3709 | 9 | — | 0090-elements-2.js |
| naturalSource | 3722 | 8 | — | 0090-elements-2.js |
| revealAt | 3730 | 10 | — | 0090-elements-2.js |
| revealIn | 3741 | 5 | — | 0090-elements-2.js |
| inputNotes | 3792 | 72 | — | 0090-elements-2.js |
| withNotes | 3866 | 10 | — | 0090-elements-2.js |
| previewFor | 3878 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3903 | 9 | — | 0090-elements-2.js |
| previewRefs | 3915 | 9 | — | 0090-elements-2.js |
| stopPreview | 3926 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3927 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3966 | 17 | — | 0090-elements-2.js |
| resultOf | 3985 | 1 | — | 0090-elements-2.js |
| shownText | 3986 | 6 | — | 0090-elements-2.js |
| displayResult | 3992 | 7 | — | 0090-elements-2.js |
| copyResultText | 4001 | 5 | — | 0090-elements-2.js |
| latexOf | 4009 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4043 | 20 | — | 0090-elements-2.js |
| ungroupText | 4065 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4071 | 4 | — | 0090-elements-2.js |
| resultText | 4075 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4086 | 40 | — | 0090-elements-2.js |
| supText | 4139 | 1 | — | 0090-elements-2.js |
| topApprox | 4141 | 13 | — | 0090-elements-2.js |
| answerWords | 4157 | 6 | — | 0090-elements-2.js |
| resultLines | 4164 | 7 | — | 0090-elements-2.js |
| hasUnits | 4172 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4178 | 7 | — | 0090-elements-2.js |
| numberNodes | 4188 | 41 | — | 0090-elements-2.js |
| plainInto | 4230 | 14 | — | 0090-elements-2.js |
| groupText | 4250 | 14 | — | 0090-elements-2.js |
| mathWords | 4268 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4332 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4363 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4400 | 7 | — | 0090-elements-2.js |
| showResult | 4407 | 20 | — | 0090-elements-2.js |
| showReply | 4427 | 1 | — | 0090-elements-2.js |
| fitLines | 4430 | 34 | — | 0090-elements-2.js |
| isMathWord | 4467 | 1 | — | 0090-elements-2.js |
| mathResult | 4470 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4681 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4682 | 6 | — | 0090-elements-2.js |
| argName | 4768 | 8 | — | 0090-elements-2.js |
| argNames | 4776 | 1 | — | 0090-elements-2.js |
| kindText | 4777 | 7 | — | 0090-elements-2.js |
| localMessage | 4786 | 16 | — | 0090-elements-2.js |
| sayable | 4810 | 1 | — | 0090-elements-2.js |
| POLE | 4811 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4812 | 1 | — | 0090-elements-2.js |
| typedCall | 4814 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4818 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4829 | 1 | — | 0100-giac-1.js |
| casKind | 4833 | 4 | — | 0100-giac-1.js |
| lateReply | 4837 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4839 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4852 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4853 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4863 | 7 | — | 0100-giac-1.js |
| casHint | 4871 | 13 | — | 0100-giac-1.js |
| casLoad | 4887 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4891 | 9 | — | 0100-giac-1.js |
| casFailText | 4902 | 1 | — | 0100-giac-1.js |
| casPlain | 4909 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4910 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4915 | 6 | — | 0100-giac-1.js |
| casChecks | 4924 | 1 | — | 0100-giac-1.js |
| casSame | 4925 | 1 | — | 0100-giac-1.js |
| casClose | 4925 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4926 | 1 | — | 0100-giac-1.js |
| casCheck | 4926 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4933 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4963 | 21 | — | 0100-giac-1.js |
| casAngled | 4989 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4995 | 16 | — | 0100-giac-1.js |
| casSigned | 5014 | 9 | — | 0100-giac-1.js |
| casTry | 5024 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5172 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5195 | 64 | — | 0100-giac-1.js |
| whyNone | 5260 | 6 | — | 0100-giac-1.js |
| topArgs | 5267 | 10 | — | 0100-giac-1.js |
| orderNote | 5279 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5282 | 1 | — | 0100-giac-1.js |
| engineForm | 5283 | 1 | — | 0100-giac-1.js |
| exactAgain | 5294 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5305 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5343 | 15 | — | 0100-giac-1.js |
| quantityName | 5358 | 1 | — | 0100-giac-1.js |
| dimText | 5360 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5372 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5382 | 11 | — | 0100-giac-1.js |
| targetOf | 5394 | 19 | — | 0100-giac-1.js |
| dimSum | 5414 | 1 | — | 0100-giac-1.js |
| powersOf | 5415 | 1 | — | 0100-giac-1.js |
| sourceOf | 5417 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5436 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5437 | 1 | — | 0100-giac-1.js |
| otherKind | 5438 | 1 | — | 0100-giac-1.js |
| nearKind | 5441 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5493 | 25 | — | 0100-giac-1.js |
| showPreview | 5526 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5538 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5539 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5540 | 39 | — | 0100-giac-1.js |
| inchHint | 5582 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5596 | 1 | — | 0100-giac-1.js |
| symbolNote | 5599 | 21 | — | 0100-giac-1.js |
| inNote | 5621 | 4 | — | 0100-giac-1.js |
| inchNote | 5625 | 10 | — | 0100-giac-1.js |
| cutMessage | 5636 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5658 | 1 | — | 0100-giac-1.js |
| fieldStep | 5659 | 1 | — | 0100-giac-1.js |
| later | 5660 | 1 | — | 0100-giac-1.js |
| waits | 5661 | 1 | — | 0100-giac-1.js |
| commit | 5682 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5701 | 7 | — | 0100-giac-1.js |
| exactCame | 5711 | 3 | — | 0100-giac-1.js |
| commitWork | 5714 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5999 | 1 | — | 0100-giac-1.js |
| keptStale | 6000 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6004 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6008 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6018 | 12 | — | 0100-giac-1.js |
| keepLine | 6030 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6071 | 20 | — | 0100-giac-1.js |
| releaseKept | 6093 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6125 | 1 | — | 0100-giac-1.js |
| keptCut | 6132 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6183 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6208 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6241 | 16 | — | 0100-giac-1.js |
| definitionKept | 6259 | 23 | — | 0100-giac-1.js |
| definitionMade | 6282 | 11 | — | 0100-giac-1.js |
| setInput | 6293 | 12 | — | 0100-giac-1.js |
| hasAns | 6311 | 1 | — | 0110-giac-2.js |
| ansResolved | 6312 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6333 | 7 | — | 0110-giac-2.js |
| announce | 6365 | 7 | — | 0110-giac-2.js |
| formBoxes | 6398 | 1 | — | 0110-giac-2.js |
| cfRow | 6400 | 1 | — | 0110-giac-2.js |
| cfCol | 6401 | 1 | — | 0110-giac-2.js |
| cfOp | 6402 | 1 | — | 0110-giac-2.js |
| cfBig | 6403 | 1 | — | 0110-giac-2.js |
| cfT | 6404 | 1 | — | 0110-giac-2.js |
| cfLbl | 6405 | 1 | — | 0110-giac-2.js |
| textWidth | 6505 | 1 | — | 0110-giac-2.js |
| cfTeX | 6507 | 1 | — | 0110-giac-2.js |
| renderTeX | 6508 | 4 | — | 0110-giac-2.js |
| scanBox | 6516 | 11 | — | 0110-giac-2.js |
| boxText | 6528 | 5 | — | 0110-giac-2.js |
| asUnknown | 6536 | 5 | — | 0110-giac-2.js |
| formUnknown | 6544 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6546 | 9 | — | 0110-giac-2.js |
| formVar | 6556 | 5 | — | 0110-giac-2.js |
| formValue | 6561 | 10 | — | 0110-giac-2.js |
| eqNames | 6572 | 4 | — | 0110-giac-2.js |
| countEq | 6576 | 1 | — | 0110-giac-2.js |
| formProblems | 6578 | 36 | — | 0110-giac-2.js |
| formMissing | 6615 | 9 | — | 0110-giac-2.js |
| openForm | 6625 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6748 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6810 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6834 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6884 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6888 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6923 | 7 | — | 0110-giac-2.js |
| showCellPos | 6930 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6935 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6964 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6974 | 1 | — | 0110-giac-2.js |
| buildEquations | 6975 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7009 | 2 | — | 0110-giac-2.js |
| removeEquation | 7011 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7022 | 6 | — | 0110-giac-2.js |
| eqSide | 7029 | 5 | — | 0110-giac-2.js |
| solveExpr | 7034 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7048 | 4 | — | 0110-giac-2.js |
| closeForm | 7052 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7064 | 4 | — | 0110-giac-2.js |
| focusBox | 7071 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7080 | 11 | — | 0110-giac-2.js |
| formEnter | 7094 | 17 | — | 0110-giac-2.js |
| formChanged | 7111 | 68 | — | 0110-giac-2.js |
| revealResult | 7183 | 14 | — | 0110-giac-2.js |
| formInsert | 7198 | 17 | — | 0110-giac-2.js |
| formCalculate | 7215 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7248 | 8 | — | 0110-giac-2.js |
| formRestore | 7256 | 8 | — | 0110-giac-2.js |
| formRemember | 7265 | 19 | — | 0110-giac-2.js |
| keepDraft | 7287 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7292 | 5 | — | 0110-giac-2.js |
| formStep | 7298 | 14 | — | 0110-giac-2.js |
| formClear | 7312 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7323 | 23 | — | 0110-giac-2.js |
| matrixCells | 7347 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7357 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7370 | 8 | — | 0110-giac-2.js |
| tableIn | 7387 | 18 | — | 0110-giac-2.js |
| splitRow | 7405 | 1 | — | 0110-giac-2.js |
| pasteValue | 7421 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7429 | 10 | — | 0110-giac-2.js |
| pastedValues | 7440 | 7 | — | 0110-giac-2.js |
| pastedCells | 7448 | 8 | — | 0110-giac-2.js |
| pasteText | 7458 | 6 | — | 0110-giac-2.js |
| clipApi | 7467 | 1 | — | 0110-giac-2.js |
| clipShow | 7470 | 4 | — | 0110-giac-2.js |
| clipLook | 7474 | 8 | — | 0110-giac-2.js |
| clipPaste | 7482 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7495 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7564 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7573 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7602 | 27 | — | 0110-giac-2.js |
| parseBlock | 7630 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7644 | 21 | — | 0110-giac-2.js |
| formPaste | 7665 | 28 | — | 0110-giac-2.js |
| splitTop | 7695 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7706 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7749 | 9 | — | 0110-giac-2.js |
| hasX | 7764 | 1 | — | 0110-giac-2.js |
| r6 | 7765 | 1 | — | 0110-giac-2.js |
| eqVars | 7766 | 4 | — | 0110-giac-2.js |
| formGraphable | 7770 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7790 | 12 | — | 0110-giac-2.js |
| around | 7802 | 1 | — | 0110-giac-2.js |
| pairText | 7803 | 1 | — | 0110-giac-2.js |
| formGraph | 7804 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7888 | 11 | — | 0120-giac-3.js |
| plotSystem | 7900 | 15 | — | 0120-giac-3.js |
| matrixRows | 7926 | 15 | — | 0120-giac-3.js |
| graphRoute | 7941 | 39 | — | 0120-giac-3.js |
| graphOf | 7980 | 23 | — | 0120-giac-3.js |
| graphLabel | 8004 | 2 | — | 0120-giac-3.js |
| plottable | 8011 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8020 | 1 | — | 0120-giac-3.js |
| beforeClose | 8022 | 4 | — | 0120-giac-3.js |
| selectBox | 8028 | 17 | — | 0120-giac-3.js |
| firstPart | 8047 | 1 | — | 0120-giac-3.js |
| referenceParts | 8061 | 1 | — | 0120-giac-3.js |
| referenceText | 8062 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8063 | 1 | — | 0120-giac-3.js |
| lineRefs | 8065 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8066 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8093 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8115 | 1 | — | 0120-giac-3.js |
| asValue | 8118 | 1 | — | 0120-giac-3.js |
| refsPut | 8120 | 23 | — | 0120-giac-3.js |
| putAns | 8149 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8160 | 1 | — | 0120-giac-3.js |
| isOwnName | 8171 | 1 | — | 0120-giac-3.js |
| ansApart | 8172 | 1 | — | 0120-giac-3.js |
| ansFixed | 8173 | 12 | — | 0120-giac-3.js |
| ansNot | 8185 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8199 | 1 | — | 0120-giac-3.js |
| hasConstant | 8232 | 4 | — | 0120-giac-3.js |
| rowValue | 8237 | 9 | — | 0120-giac-3.js |
| insertText | 8250 | 1 | — | 0120-giac-3.js |
| wrapValue | 8251 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8254 | 7 | — | 0120-giac-3.js |
| roundHowText | 8262 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8268 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8274 | 1 | — | 0120-giac-3.js |
| sureZeros | 8279 | 5 | — | 0120-giac-3.js |
| farFrom | 8285 | 8 | — | 0120-giac-3.js |
| halfUlp | 8294 | 1 | — | 0120-giac-3.js |
| keptValue | 8302 | 10 | — | 0120-giac-3.js |
| applyUnc | 8314 | 1 | — | 0120-giac-3.js |
| settlePM | 8319 | 1 | — | 0120-giac-3.js |
| settleUnc | 8324 | 23 | — | 0120-giac-3.js |
| pmRight | 8364 | 1 | — | 0120-giac-3.js |
| lossKind | 8365 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8380 | 1 | — | 0120-giac-3.js |
| lossFound | 8384 | 18 | — | 0120-giac-3.js |
| settleLoss | 8404 | 35 | — | 0120-giac-3.js |
| lossPreview | 8441 | 6 | — | 0120-giac-3.js |
| decParts | 8449 | 1 | — | 0120-giac-3.js |
| sigDigits | 8451 | 1 | — | 0120-giac-3.js |
| roundSig | 8453 | 1 | — | 0120-giac-3.js |
| decAgree | 8455 | 1 | — | 0120-giac-3.js |
| curPrecision | 8457 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8461 | 1 | — | 0120-giac-3.js |
| ansBack | 8477 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8495 | 1 | — | 0120-giac-3.js |
| bigGet | 8501 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8504 | 1 | — | 0120-giac-3.js |
| bigTried | 8505 | 1 | — | 0120-giac-3.js |
| hpGet | 8506 | 1 | — | 0120-giac-3.js |
| selUnc | 8510 | 5 | — | 0120-giac-3.js |
| lineUsable | 8516 | 1 | — | 0120-giac-3.js |
| refApprox | 8518 | 7 | — | 0120-giac-3.js |
| refineRefs | 8529 | 36 | — | 0120-giac-3.js |
| askExact | 8575 | 8 | — | 0120-giac-3.js |
| askValue | 8583 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8597 | 23 | — | 0120-giac-3.js |
| knowSure | 8622 | 26 | — | 0120-giac-3.js |
| sureRefs | 8649 | 6 | — | 0120-giac-3.js |
| lineAgain | 8660 | 1 | — | 0120-giac-3.js |
| ungrouped | 8661 | 1 | — | 0120-giac-3.js |
| bigExact | 8662 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8703 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8715 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8721 | 4 | — | 0120-giac-3.js |
| insertResult | 8726 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8765 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8774 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8776 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8782 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8783 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8791 | 1 | — | 0120-giac-3.js |
| renderHistory | 8799 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8838 | 4 | — | 0120-giac-3.js |
| drawOlder | 8842 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8857 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8861 | 12 | — | 0120-giac-3.js |
| historyItem | 8874 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8937 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8963 | 16 | — | 0120-giac-3.js |
| oneItems | 8986 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8987 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8988 | 11 | — | 0120-giac-3.js |
| oneLines | 8999 | 14 | — | 0120-giac-3.js |
| edgeFade | 9015 | 6 | — | 0120-giac-3.js |
| fadeSel | 9025 | 1 | — | 0120-giac-3.js |
| fadesIn | 9026 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9039 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9051 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9082 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9134 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9135 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9143 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9178 | 1 | — | 0120-giac-3.js |
| historyMenu | 9179 | 93 | — | 0120-giac-3.js |
| functionOfX | 9275 | 8 | — | 0120-giac-3.js |
| outerParens | 9284 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9303 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9362 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9372 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9382 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9395 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9400 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9412 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9414 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9427 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9430 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9450 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9456 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9457 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9464 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9494 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9495 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9499 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9517 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9635 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9683 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9874 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9936 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9971 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9992 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11106 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11120 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11123 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11129 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11130 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11147 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11151 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11152 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11164 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11174 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11236 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11276 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11409 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11451 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11458 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11459 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11471 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11472 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11473 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11474 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11480 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11506 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11520 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11527 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11543 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11612 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11654 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11663 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11672 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11681 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11691 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11707 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11715 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11721 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11737 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11742 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11754 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11755 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11757 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11760 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11766 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11779 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11780 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11782 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11789 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11807 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11818 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11823 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11844 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11854 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11864 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11871 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11879 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11880 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11929 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11933 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11943 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11992 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12010 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12011 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12012 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12013 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12016 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12021 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12028 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12031 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12044 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12046 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12057 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12065 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12093 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12095 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12109 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12125 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12159 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12173 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12180 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12181 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12193 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12198 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12360 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12370 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12388 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12397 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12418 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12424 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12445 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12451 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12461 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12476 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12508 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12513 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12552 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12582 | 4 | — | 0150-a-line-of-the.js |
| layers | 12586 | 17 | — | 0150-a-line-of-the.js |
| panel | 12605 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12650 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12725 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12733 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12750 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12801 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12831 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12858 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12863 | 14 | — | 0160-examples.js |
| runStarter | 12877 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12887 | 1 | — | 0160-examples.js |
| useExample | 13029 | 4 | — | 0160-examples.js |
| openExamples | 13033 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13069 | 8 | — | 0170-catalogs.js |
| unitTyped | 13085 | 1 | — | 0170-catalogs.js |
| readCatalog | 13086 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13140 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13148 | 7 | — | 0170-catalogs.js |
| catName | 13196 | 1 | — | 0170-catalogs.js |
| openCatalog | 13358 | 68 | — | 0170-catalogs.js |
| localName | 13431 | 8 | — | 0170-catalogs.js |
| catalogRow | 13439 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13479 | 6 | — | 0170-catalogs.js |
| argSep | 13487 | 1 | — | 0170-catalogs.js |
| syntaxText | 13488 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13499 | 4 | — | 0170-catalogs.js |
| useItem | 13503 | 5 | — | 0170-catalogs.js |
| unitText | 13546 | 5 | — | 0170-catalogs.js |
| loadSugData | 13551 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13558 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13586 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13602 | 15 | — | 0170-catalogs.js |
| unitsIn | 13619 | 14 | — | 0170-catalogs.js |
| unitNote | 13633 | 1 | — | 0170-catalogs.js |
| conversionChips | 13670 | 13 | — | 0170-catalogs.js |
| nameChips | 13685 | 40 | — | 0170-catalogs.js |
| unitCategory | 13726 | 4 | — | 0170-catalogs.js |
| showSuggest | 13730 | 11 | — | 0170-catalogs.js |
| applySuggest | 13742 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13769 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13811 | 62 | — | 0170-catalogs.js |
| argContext | 13879 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13897 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13934 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13966 | 1 | — | 0180-plot.js |
| topParts | 13968 | 12 | — | 0180-plot.js |
| topEquals | 13981 | 9 | — | 0180-plot.js |
| polarText | 13991 | 1 | — | 0180-plot.js |
| lineItems | 13993 | 28 | — | 0180-plot.js |
| equal2dKey | 14025 | 1 | — | 0180-plot.js |
| equal2dFor | 14026 | 9 | — | 0180-plot.js |
| plotItems | 14035 | 7 | — | 0180-plot.js |
| itemDefines | 14045 | 1 | — | 0180-plot.js |
| boxKind | 14060 | 1 | — | 0180-plot.js |
| tRange | 14062 | 1 | — | 0180-plot.js |
| sampleCurve | 14064 | 28 | — | 0180-plot.js |
| marchCells | 14094 | 48 | — | 0180-plot.js |
| gridAxis | 14142 | 1 | — | 0180-plot.js |
| computeImplicit | 14144 | 50 | — | 0180-plot.js |
| implicitWindow | 14195 | 8 | — | 0180-plot.js |
| shownExpr | 14206 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14218 | 1 | — | 0190-sliders.js |
| fkLetters | 14221 | 4 | — | 0190-sliders.js |
| sliderLetters | 14225 | 10 | — | 0190-sliders.js |
| withSliders | 14236 | 4 | — | 0190-sliders.js |
| sliderOf | 14243 | 9 | — | 0190-sliders.js |
| sliderSet | 14252 | 5 | — | 0190-sliders.js |
| sliderValues | 14257 | 5 | — | 0190-sliders.js |
| sliderShown | 14262 | 1 | — | 0190-sliders.js |
| sliderBox | 14265 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14393 | 22 | — | 0190-sliders.js |
| sliderGif | 14417 | 39 | — | 0190-sliders.js |
| frameWithBand | 14457 | 12 | — | 0190-sliders.js |
| closedCurve | 14471 | 6 | — | 0190-sliders.js |
| selfCrossings | 14483 | 35 | — | 0190-sliders.js |
| crossesItself | 14518 | 40 | — | 0190-sliders.js |
| polarCover | 14567 | 42 | — | 0190-sliders.js |
| overlapShare | 14609 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14649 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14680 | 1 | — | 0190-sliders.js |
| curveValue | 14681 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14702 | 23 | — | 0190-sliders.js |
| computeCurves | 14725 | 12 | — | 0190-sliders.js |
| curvesBox | 14738 | 8 | — | 0190-sliders.js |
| drawCurves | 14746 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14766 | 10 | — | 0190-sliders.js |
| openPlot | 14776 | 213 | — | 0190-sliders.js |
| openPlotWith | 14997 | 30 | — | 0190-sliders.js |
| askEngine | 15032 | 4 | — | 0190-sliders.js |
| askNumber | 15041 | 4 | — | 0190-sliders.js |
| askText | 15047 | 1 | — | 0190-sliders.js |
| withoutC | 15051 | 8 | — | 0190-sliders.js |
| applyPending | 15060 | 45 | — | 0190-sliders.js |
| compute | 15105 | 98 | — | 0190-sliders.js |
| autoView | 15203 | 50 | — | 0190-sliders.js |
| ctlRoom | 15254 | 4 | — | 0190-sliders.js |
| withoutRoom | 15259 | 5 | — | 0190-sliders.js |
| gifRoom | 15265 | 5 | — | 0190-sliders.js |
| niceStep | 15270 | 6 | — | 0190-sliders.js |
| fmt | 15277 | 7 | — | 0190-sliders.js |
| gridValues | 15286 | 8 | — | 0190-sliders.js |
| viewOk | 15295 | 4 | — | 0190-sliders.js |
| draw | 15299 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15410 | 27 | — | 0190-sliders.js |
| shortValue | 15439 | 10 | — | 0190-sliders.js |
| zoom | 15449 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15480 | 134 | — | 0190-sliders.js |
| showPoint | 15614 | 22 | — | 0190-sliders.js |
| setItems | 15637 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15669 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15717 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15718 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15723 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15739 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15743 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15744 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15759 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15788 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15798 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15823 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15884 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15889 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15890 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15892 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15896 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15907 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15918 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15928 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15954 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15972 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15996 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16008 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16017 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16020 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16022 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16030 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16050 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16073 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16081 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16083 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16097 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16123 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16125 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16131 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16146 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16154 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16156 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16176 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16199 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16205 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16212 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16234 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16265 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16271 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16281 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16313 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16333 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16335 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16345 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16363 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16371 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16378 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16395 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16407 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16420 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16422 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16427 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16433 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16434 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16436 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16437 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16444 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16454 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16462 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16514 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16519 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16527 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16542 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16574 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16643 | 65 | — | 0230-area.js |
| syncAreaBox | 16709 | 8 | — | 0230-area.js |
| setAreaOpen | 16719 | 11 | — | 0230-area.js |
| revToggled | 16732 | 11 | — | 0230-area.js |
| revFailed | 16751 | 6 | — | 0230-area.js |
| revLit | 16757 | 1 | — | 0230-area.js |
| revTo3d | 16758 | 25 | — | 0230-area.js |
| revHint | 16785 | 13 | — | 0230-area.js |
| revReady | 16800 | 7 | — | 0230-area.js |
| buildShapes | 16811 | 27 | — | 0230-area.js |
| buildShapes2d | 16838 | 1 | — | 0230-area.js |
| drawShape2d | 16841 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16853 | 23 | — | 0230-area.js |
| areaG | 16876 | 1 | — | 0230-area.js |
| areaTyped | 16880 | 1 | — | 0230-area.js |
| areaPairChanged | 16881 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16953 | 16 | — | 0230-area.js |
| findCrossings | 16973 | 44 | — | 0230-area.js |
| crossingsOver | 17020 | 12 | — | 0230-area.js |
| niceNumber | 17034 | 14 | — | 0230-area.js |
| short | 17048 | 1 | — | 0230-area.js |
| splitRoots | 17050 | 8 | — | 0230-area.js |
| computeArea | 17061 | 12 | — | 0230-area.js |
| areaNotDrawn | 17074 | 10 | — | 0230-area.js |
| areaKey | 17085 | 4 | — | 0230-area.js |
| showAreaMode | 17089 | 7 | — | 0230-area.js |
| setAreaMode | 17096 | 11 | — | 0230-area.js |
| revealArea | 17108 | 9 | — | 0230-area.js |
| computeAreaOnly | 17118 | 95 | — | 0230-area.js |
| seriesY | 17215 | 11 | — | 0230-area.js |
| drawArea | 17226 | 88 | — | 0230-area.js |
| fmtK | 17315 | 5 | — | 0230-area.js |
| revState | 17321 | 4 | — | 0230-area.js |
| revUndoable | 17325 | 12 | — | 0230-area.js |
| revRestore | 17337 | 7 | — | 0230-area.js |
| revOpen | 17345 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17364 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17365 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17367 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17372 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17384 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17387 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17400 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17415 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17464 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17471 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17478 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17489 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17512 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17533 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17547 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17557 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17561 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17616 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17618 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17764 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17791 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17882 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18028 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18060 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18073 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18089 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18090 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18092 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18104 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18117 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18124 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18128 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18139 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18345 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18362 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18528 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18546 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18549 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18573 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18593 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18600 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18625 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18638 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18704 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18817 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18852 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18865 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18895 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18917 | 1 | — | 0260-volume.js |
| shapeTo3d | 18919 | 7 | — | 0260-volume.js |
| buildVolume3d | 18926 | 146 | — | 0260-volume.js |
| volumeAuto | 19074 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19086 | 7 | — | 0260-volume.js |
| drawSphere | 19095 | 26 | — | 0260-volume.js |
| clearVolume | 19122 | 8 | — | 0260-volume.js |
| setVolumeShade | 19132 | 15 | — | 0260-volume.js |
| solidNow | 19155 | 7 | — | 0260-volume.js |
| showSolidValues | 19162 | 17 | — | 0260-volume.js |
| solidRefresh | 19180 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19185 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19192 | 30 | — | 0260-volume.js |
| volumeSetup | 19223 | 10 | — | 0260-volume.js |
| realRegion | 19243 | 10 | — | 0260-volume.js |
| findRealRegion | 19253 | 58 | — | 0260-volume.js |
| signChanges | 19312 | 9 | — | 0260-volume.js |
| polar | 19321 | 1 | — | 0260-volume.js |
| regionExpr | 19324 | 6 | — | 0260-volume.js |
| regionNumeric | 19332 | 10 | — | 0260-volume.js |
| regionDigits | 19343 | 1 | — | 0260-volume.js |
| regionExact | 19349 | 1 | — | 0260-volume.js |
| regionIntegral | 19352 | 8 | — | 0260-volume.js |
| aboutValue | 19361 | 1 | — | 0260-volume.js |
| computeVolume | 19364 | 32 | — | 0260-volume.js |
| encOffer | 19399 | 9 | — | 0260-volume.js |
| computeSurface | 19410 | 71 | — | 0260-volume.js |
| encD | 19504 | 1 | — | 0260-volume.js |
| encGrid | 19506 | 5 | — | 0260-volume.js |
| encParts | 19512 | 22 | — | 0260-volume.js |
| encEdge | 19536 | 14 | — | 0260-volume.js |
| nearSimples | 19551 | 12 | — | 0260-volume.js |
| nearSimple | 19563 | 1 | — | 0260-volume.js |
| shiftSq | 19565 | 1 | — | 0260-volume.js |
| encValues | 19567 | 1 | — | 0260-volume.js |
| encRound | 19569 | 39 | — | 0260-volume.js |
| encRect | 19610 | 33 | — | 0260-volume.js |
| encSum | 19645 | 28 | — | 0260-volume.js |
| encNumeric | 19675 | 6 | — | 0260-volume.js |
| encText | 19682 | 12 | — | 0260-volume.js |
| encExpr | 19696 | 13 | — | 0260-volume.js |
| encIntegral | 19711 | 20 | — | 0260-volume.js |
| encRegion | 19734 | 34 | — | 0260-volume.js |
| computeEnclosed | 19769 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19859 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19860 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19873 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19885 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19906 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19908 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20008 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20081 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20098 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20098 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20100 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20108 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20123 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20131 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20137 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20172 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20182 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20194 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20278 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20284 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20293 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20372 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20374 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20383 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20408 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20439 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20505 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20525 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20538 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20549 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20550 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20556 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20614 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20615 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20615 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20616 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20617 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20618 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20619 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20656 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20670 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20671 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20677 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20701 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20710 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20745 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20752 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20755 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20762 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20780 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20787 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20815 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20822 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20827 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20828 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21018 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21031 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21081 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21089 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21105 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21139 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21157 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21158 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21165 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21171 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21183 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21188 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21203 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21222 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21243 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21293 | 10 | — | 0290-3d-plot-1.js |
| labText | 21304 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21307 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21308 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21319 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21334 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21339 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21358 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21373 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21402 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21404 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21406 | 1 | — | 0290-3d-plot-1.js |
| digits | 21408 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21418 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21422 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21429 | 29 | — | 0290-3d-plot-1.js |
| digText | 21459 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21468 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21470 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21472 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21476 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21488 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21568 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21577 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21593 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21600 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21773 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21800 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21829 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21850 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21862 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21875 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21888 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21946 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21949 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21978 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22056 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22087 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22128 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22173 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22180 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22186 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22195 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22200 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22206 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22207 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22208 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22212 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22213 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22214 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22222 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22274 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22298 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22355 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22385 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22418 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22442 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22449 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22508 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22515 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22726 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22745 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22788 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22791 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22792 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22794 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22798 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22804 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22919 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22968 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22988 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23123 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23136 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23193 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23314 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23479 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23522 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23723 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23744 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23746 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23757 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23776 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23807 | 1 | — | 0310-3d-plot-3.js |
| pp | 23809 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23812 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23819 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23829 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23836 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23874 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23914 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23922 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23929 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23959 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23961 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23968 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23985 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23999 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24074 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24189 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24259 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24288 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24341 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24366 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24425 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24437 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24689 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24693 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25480 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25493 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25514 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25545 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25765 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25766 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25768 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25777 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25778 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25780 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25783 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25784 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25790 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25801 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25802 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25815 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25848 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25862 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25882 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25905 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25929 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25949 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25966 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25971 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25977 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25991 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25992 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26009 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26035 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26049 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26073 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26086 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26113 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26656 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26662 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26666 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26667 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26668 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26674 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26693 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26751 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26755 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26761 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26769 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26782 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26987 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27044 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27047 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27050 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27051 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27052 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27078 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27085 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27097 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27106 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27126 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27149 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27155 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27159 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27178 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27216 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27260 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27294 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27296 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27297 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27303 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27305 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27317 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27330 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27342 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27353 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27372 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27385 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27407 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27414 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27426 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27431 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27476 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27504 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27519 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27567 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27815 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27840 | 14 | — | 0380-user-definitions.js |
| noteNames | 27855 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27874 | 8 | — | 0380-user-definitions.js |
| noArgument | 27883 | 1 | — | 0380-user-definitions.js |
| savedForm | 27885 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27890 | 30 | — | 0380-user-definitions.js |
| renameDef | 27924 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27935 | 5 | — | 0380-user-definitions.js |
| defsNow | 27973 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27979 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27995 | 1 | — | 0380-user-definitions.js |
| openDefs | 27996 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28151 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28159 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28178 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28206 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28216 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28217 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28226 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28237 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28247 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28291 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28312 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28324 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28337 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28350 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28351 | 28 | — | 0400-history-search-selection.js |
| selKey | 28384 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28385 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28409 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28434 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28442 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28471 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28479 | 12 | — | 0400-history-search-selection.js |
| selMore | 28491 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28564 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28569 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28581 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28582 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28598 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28607 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28637 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28651 | 7 | — | 0410-memory-keys.js |
| showMemory | 28658 | 10 | — | 0410-memory-keys.js |
| memOp | 28674 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28693 | 1 | — | 0410-memory-keys.js |
| memRecall | 28702 | 3 | — | 0410-memory-keys.js |
| memAdd | 28707 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28777 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28791 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28808 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28813 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28830 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28840 | 5 | — | 0420-what-is-new.js |
| CARDS | 28847 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28855 | 5 | — | 0420-what-is-new.js |
| closeNews | 28862 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28863 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28907 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28930 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28931 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28934 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28945 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28947 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 28975 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28981 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28989 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28994 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29003 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29053 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29055 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29071 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29081 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29091 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29099 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29101 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29122 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29144 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29162 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29171 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29188 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29191 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29197 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29206 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29216 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29227 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29252 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29256 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29263 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29284 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29285 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29299 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29305 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29311 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29326 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29430 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29437 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29465 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29471 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29480 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29487 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29494 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29496 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29502 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29507 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29512 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29513 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29514 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29523 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29528 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29539 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29546 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29570 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29573 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29590 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29621 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29631 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29636 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29639 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29642 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29646 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29657 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29676 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29898 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29915 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29917 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29925 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29929 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29936 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29945 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29952 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29959 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29982 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29983 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29987 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29999 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30013 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30075 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30108 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30195 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30208 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30245 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30247 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30249 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30252 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30259 | 1 | — | 0440-everyday-calculations.js |
| grown | 30262 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30264 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30343 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30345 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30384 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30391 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30393 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30394 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30396 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30396 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30398 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30400 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30403 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30407 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30407 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30409 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30410 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30411 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30413 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30415 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30432 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30437 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30496 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30506 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30516 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30614 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30688 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30737 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30814 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30858 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30868 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30928 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30935 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30937 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30957 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30958 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30959 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30964 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30965 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31011 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31026 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31030 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31036 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31042 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31089 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31105 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31107 | 5 | — | 0460-statistics-1.js |
| statNum | 31113 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31128 | 5 | — | 0460-statistics-1.js |
| statVal | 31137 | 4 | — | 0460-statistics-1.js |
| statPlain | 31149 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31160 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31172 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31184 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31197 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31204 | 4 | — | 0460-statistics-1.js |
| statMedian | 31214 | 1 | — | 0460-statistics-1.js |
| statSum | 31218 | 5 | — | 0460-statistics-1.js |
| statOne | 31224 | 17 | — | 0460-statistics-1.js |
| allSame | 31244 | 1 | — | 0460-statistics-1.js |
| statLine | 31247 | 17 | — | 0460-statistics-1.js |
| statR2 | 31266 | 10 | — | 0460-statistics-1.js |
| statModels | 31277 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31394 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31408 | 1 | — | 0460-statistics-1.js |
| notePut | 31409 | 1 | — | 0460-statistics-1.js |
| noteSum | 31410 | 1 | — | 0460-statistics-1.js |
| cellPut | 31413 | 1 | — | 0460-statistics-1.js |
| cellSum | 31414 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31415 | 21 | — | 0460-statistics-1.js |
| slipKey | 31464 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31466 | 155 | — | 0460-statistics-1.js |
| importDecode | 31636 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31654 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31675 | 7 | — | 0460-statistics-1.js |
| importParse | 31683 | 33 | — | 0460-statistics-1.js |
| importFailText | 31716 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31729 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31744 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31820 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31844 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31850 | 2 | — | 0460-statistics-1.js |
| noteWord | 31854 | 1 | — | 0460-statistics-1.js |
| noteUses | 31856 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31870 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32560 | 9 | — | 0470-statistics-2.js |
| DISTS | 32570 | 7 | — | 0470-statistics-2.js |
| distCheck | 32579 | 7 | — | 0470-statistics-2.js |
| distPdf | 32587 | 14 | — | 0470-statistics-2.js |
| distMoments | 32622 | 7 | — | 0470-statistics-2.js |
| distRange | 32629 | 8 | — | 0470-statistics-2.js |
| distExpr | 32643 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32658 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32678 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32721 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32749 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32765 | 8 | — | 0470-statistics-2.js |
| tickNum | 32773 | 1 | — | 0470-statistics-2.js |
| binStep | 32777 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32788 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32790 | 1 | — | 0470-statistics-2.js |
| statsNow | 32796 | 1 | — | 0470-statistics-2.js |
| statsWith | 32803 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32815 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32838 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32852 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33606 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33612 | 5 | — | 0470-statistics-2.js |
| unitKind | 33627 | 1 | — | 0470-statistics-2.js |
| convUnits | 33630 | 1 | — | 0470-statistics-2.js |
| unitShort | 33632 | 1 | — | 0470-statistics-2.js |
| unitName | 33634 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33636 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33637 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33639 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33641 | 4 | — | 0470-statistics-2.js |
| plainText | 33651 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33653 | 6 | — | 0470-statistics-2.js |
| currencySign | 33660 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33667 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33669 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33672 | 1 | — | 0470-statistics-2.js |
| unitParts | 33674 | 12 | — | 0470-statistics-2.js |
| unitWords | 33687 | 1 | — | 0470-statistics-2.js |
| unitFind | 33689 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33711 | 33 | — | 0470-statistics-2.js |
| openConverter | 33746 | 5 | — | 0470-statistics-2.js |
| convertPane | 33758 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33765 | 256 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34227 | 1 | — | 0480-tools-1.js |
| toolMatches | 34228 | 6 | — | 0480-tools-1.js |
| toolTexts | 34239 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34252 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34261 | 4 | — | 0480-tools-1.js |
| toolMoment | 34270 | 1 | — | 0480-tools-1.js |
| toolCopy | 34271 | 1 | — | 0480-tools-1.js |
| toolKeep | 34272 | 1 | — | 0480-tools-1.js |
| toolMemo | 34274 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34275 | 1 | — | 0480-tools-1.js |
| itApi | 34276 | 8 | — | 0480-tools-1.js |
| loadCAD | 34285 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34291 | 4 | — | 0480-tools-1.js |
| cadApi | 34295 | 12 | — | 0480-tools-1.js |
| openCAD | 34307 | 4 | — | 0480-tools-1.js |
| pickCad | 34313 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34338 | 8 | — | 0480-tools-1.js |
| cadArrived | 34346 | 26 | — | 0480-tools-1.js |
| loadAR | 34373 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34376 | 4 | — | 0480-tools-1.js |
| arApi | 34382 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34389 | 3 | — | 0480-tools-1.js |
| loadTech | 34395 | 4 | — | 0480-tools-1.js |
| jsonOf | 34399 | 1 | — | 0480-tools-1.js |
| techApi | 34400 | 23 | — | 0480-tools-1.js |
| openTech | 34423 | 3 | — | 0480-tools-1.js |
| openToolLine | 34427 | 1 | — | 0480-tools-1.js |
| itKindOf | 34432 | 17 | — | 0480-tools-1.js |
| itWork | 34449 | 4 | — | 0480-tools-1.js |
| itPreview | 34454 | 8 | — | 0480-tools-1.js |
| itCommit | 34463 | 13 | — | 0480-tools-1.js |
| updateItBand | 34479 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34495 | 3 | — | 0480-tools-1.js |
| useTool | 34498 | 11 | — | 0480-tools-1.js |
| toolRow | 34509 | 5 | — | 0480-tools-1.js |
| openTools | 34514 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34580 | 2 | — | 0480-tools-1.js |
| PV | 34583 | 23 | — | 0480-tools-1.js |
| PHYS | 34608 | 146 | — | 0480-tools-1.js |
| sigDigits | 34755 | 8 | — | 0480-tools-1.js |
| sigRound | 34767 | 17 | — | 0480-tools-1.js |
| unitShow | 34785 | 1 | — | 0480-tools-1.js |
| supNum | 34786 | 1 | — | 0480-tools-1.js |
| unitDim | 34789 | 8 | — | 0480-tools-1.js |
| closedExpr | 34800 | 1 | — | 0480-tools-1.js |
| physValue | 34801 | 16 | — | 0480-tools-1.js |
| physParse | 34818 | 6 | — | 0480-tools-1.js |
| physAsk | 34837 | 1 | — | 0480-tools-1.js |
| physGate | 34839 | 21 | — | 0480-tools-1.js |
| physSolve | 34860 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34912 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35109 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35110 | 1 | — | 0480-tools-1.js |
| prRng | 35113 | 5 | — | 0480-tools-1.js |
| prGcd | 35118 | 1 | — | 0480-tools-1.js |
| prQ | 35119 | 1 | — | 0480-tools-1.js |
| prQtext | 35120 | 1 | — | 0480-tools-1.js |
| prPoly | 35123 | 9 | — | 0480-tools-1.js |
| prMake | 35133 | 75 | — | 0480-tools-1.js |
| prSteps | 35209 | 1 | — | 0480-tools-1.js |
| prAsk | 35210 | 6 | — | 0480-tools-1.js |
| prAnswer | 35217 | 8 | — | 0480-tools-1.js |
| prParts | 35226 | 7 | — | 0480-tools-1.js |
| prJudge | 35234 | 23 | — | 0480-tools-1.js |
| prHint | 35258 | 11 | — | 0480-tools-1.js |
| prRedo | 35269 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35270 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35271 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35275 | 2 | — | 0480-tools-1.js |
| prIsIT | 35277 | 1 | — | 0480-tools-1.js |
| prSub | 35278 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35279 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35280 | 76 | — | 0480-tools-1.js |
| prAskIT | 35356 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35382 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35394 | 18 | — | 0480-tools-1.js |
| prHintIT | 35413 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35441 | 32 | — | 0480-tools-1.js |
| itGoName | 35589 | 6 | — | 0490-tools-2.js |
| itGo | 35595 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35600 | 23 | — | 0490-tools-2.js |
| openITIndex | 35623 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35637 | 13 | — | 0490-tools-2.js |
| prPrint | 35650 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35660 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35770 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35854 | 1 | — | 0490-tools-2.js |
| cardOf | 35863 | 1 | — | 0490-tools-2.js |
| levelName | 35864 | 1 | — | 0490-tools-2.js |
| openLearn | 35865 | 30 | — | 0490-tools-2.js |
| cardGraph | 35896 | 37 | — | 0490-tools-2.js |
| cardExample | 35937 | 18 | — | 0490-tools-2.js |
| cardSection | 35955 | 1 | — | 0490-tools-2.js |
| symLearned | 35972 | 1 | — | 0490-tools-2.js |
| symDictInto | 35973 | 25 | — | 0490-tools-2.js |
| symExample | 36002 | 7 | — | 0490-tools-2.js |
| symSlider | 36010 | 28 | — | 0490-tools-2.js |
| openSymCard | 36039 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36066 | 33 | — | 0490-tools-2.js |
| openCard | 36100 | 34 | — | 0490-tools-2.js |
| autoArgs | 36135 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36136 | 27 | — | 0490-tools-2.js |
| keyWhere | 36167 | 8 | — | 0490-tools-2.js |
| howShown | 36175 | 1 | — | 0490-tools-2.js |
| howGo | 36176 | 1 | — | 0490-tools-2.js |
| howRow | 36177 | 9 | — | 0490-tools-2.js |
| cardForLine | 36187 | 24 | — | 0490-tools-2.js |
| cardKeys | 36212 | 1 | — | 0490-tools-2.js |
| cardHow | 36217 | 7 | — | 0490-tools-2.js |
| lsE | 36225 | 1 | — | 0490-tools-2.js |
| lsS | 36226 | 1 | — | 0490-tools-2.js |
| ownText | 36228 | 1 | — | 0490-tools-2.js |
| lessonFill | 36239 | 10 | — | 0490-tools-2.js |
| prHow | 36251 | 1 | — | 0490-tools-2.js |
| unitSheet | 36254 | 10 | — | 0490-tools-2.js |
| newestLine | 36267 | 1 | — | 0490-tools-2.js |
| openToolId | 36268 | 1 | — | 0490-tools-2.js |
| open3dTry | 36269 | 7 | — | 0490-tools-2.js |
| needLine | 36276 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36277 | 36 | — | 0490-tools-2.js |
| openAppCard | 36313 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36332 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36337 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36345 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36357 | 8 | — | 0500-lists.js |
| openLists | 36365 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36389 | 2 | — | 0510-result-actions.js |
| copyActs | 36391 | 1 | — | 0510-result-actions.js |
| valueSheet | 36392 | 6 | — | 0510-result-actions.js |
| resultSheet | 36406 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36419 | 7 | — | 0510-result-actions.js |
| keepResult | 36434 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36444 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36620 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36828 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36870 | 1 | — | 0520-settings.js |
| updateChips | 36871 | 12 | — | 0520-settings.js |
| fitBar | 36891 | 6 | — | 0520-settings.js |
| fitEntry | 36916 | 27 | — | 0520-settings.js |
| fieldInSight | 36945 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36955 | 10 | — | 0520-settings.js |
| precisionOther | 36966 | 6 | — | 0520-settings.js |
| cycle | 36972 | 7 | — | 0520-settings.js |
| quickNow | 36983 | 1 | — | 0520-settings.js |
| quickSheet | 36984 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37006 | 6 | — | 0520-settings.js |
| saveSettings | 37017 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37035 | 5 | — | 0530-about.js |
| shareApp | 37041 | 6 | — | 0530-about.js |
| sendFeedback | 37049 | 9 | — | 0530-about.js |
| openAbout | 37058 | 51 | — | 0530-about.js |
| loadLicenses | 37110 | 10 | — | 0530-about.js |
| openLicenses | 37120 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37149 | 1 | — | 0540-pro.js |
| proPrompt | 37155 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37192 | 5 | — | 0540-pro.js |
| openTerms | 37200 | 1 | — | 0540-pro.js |
| cautionLine | 37206 | 4 | — | 0540-pro.js |
| joinSentences | 37211 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37216 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37228 | 1 | — | 0540-pro.js |
| PRO_LINE | 37230 | 24 | — | 0540-pro.js |
| PRO_INFO | 37255 | 32 | — | 0540-pro.js |
| proFeatures | 37291 | 7 | — | 0540-pro.js |
| proIco | 37321 | 6 | — | 0540-pro.js |
| freeFeatures | 37328 | 6 | — | 0540-pro.js |
| openPro | 37334 | 7 | — | 0540-pro.js |
| proStrip | 37345 | 18 | — | 0540-pro.js |
| fillPro | 37363 | 78 | — | 0540-pro.js |
| buyPro | 37441 | 4 | — | 0540-pro.js |
| restorePro | 37445 | 5 | — | 0540-pro.js |
| proChanged | 37451 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37467 | 30 | — | 0550-export.js |
| plainNumber | 37502 | 4 | — | 0550-export.js |
| clearHistImport | 37514 | 4 | histImport | 0550-export.js |
| importHistory | 37518 | 6 | histImport | 0550-export.js |
| csvContext | 37539 | 6 | — | 0550-export.js |
| readContext | 37545 | 13 | — | 0550-export.js |
| mapSnapshot | 37558 | 1 | — | 0550-export.js |
| fitFormOk | 37563 | 1 | — | 0550-export.js |
| histArith | 37564 | 1 | — | 0550-export.js |
| histValueOk | 37565 | 1 | — | 0550-export.js |
| saysExact | 37568 | 1 | — | 0550-export.js |
| keptValueOk | 37569 | 1 | — | 0550-export.js |
| histDec | 37577 | 1 | — | 0550-export.js |
| histKindCell | 37585 | 1 | — | 0550-export.js |
| histValueCell | 37593 | 1 | — | 0550-export.js |
| histSolFits | 37596 | 9 | — | 0550-export.js |
| histValueFits | 37608 | 21 | — | 0550-export.js |
| histToolFromFile | 37633 | 15 | — | 0550-export.js |
| exprForm | 37652 | 1 | — | 0550-export.js |
| histKeyExpr | 37653 | 1 | — | 0550-export.js |
| histFromComma | 37655 | 7 | — | 0550-export.js |
| histFromFile | 37666 | 6 | — | 0550-export.js |
| histExprFromFile | 37675 | 4 | — | 0550-export.js |
| histMinute | 37681 | 1 | — | 0550-export.js |
| histFileSame | 37694 | 23 | — | 0550-export.js |
| histAnswerKey | 37720 | 6 | — | 0550-export.js |
| histSameLine | 37729 | 2 | — | 0550-export.js |
| renumberRead | 37735 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37750 | 6 | — | 0550-export.js |
| parseHistoryFile | 37757 | 94 | — | 0550-export.js |
| histCsvKey | 37876 | 1 | — | 0550-export.js |
| readHistoryFile | 37885 | 85 | histPinned | 0550-export.js |
| historyFileText | 37974 | 1 | — | 0550-export.js |
| exportHistory | 37977 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38001 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38006 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38014 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38024 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38030 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38039 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38057 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38087 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38110 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38122 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38133 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38171 | 7 | — | 0570-back-pause.js |
| resetKeys | 38182 | 5 | — | 0570-back-pause.js |
| resetSheet | 38187 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38212 | 12 | — | 0570-back-pause.js |
| undoReady | 38226 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38230 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38232 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38235 | 7 | — | 0570-back-pause.js |
| resetAll | 38242 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38272 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38281 | 23 | — | 0570-back-pause.js |
| defsOf | 38304 | 1 | — | 0570-back-pause.js |
| namesGone | 38306 | 10 | — | 0570-back-pause.js |
| putBackLater | 38319 | 7 | — | 0570-back-pause.js |
| lostSheet | 38328 | 10 | — | 0570-back-pause.js |
| resetUndo | 38338 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38399 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38408 | 4 | — | 0570-back-pause.js |
| plainObj | 38412 | 1 | — | 0570-back-pause.js |
| keptInner | 38414 | 1 | — | 0570-back-pause.js |
| nameOk | 38416 | 1 | — | 0570-back-pause.js |
| textOk | 38417 | 1 | — | 0570-back-pause.js |
| defVarOk | 38418 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38419 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38422 | 2 | — | 0570-back-pause.js |
| backupValue | 38425 | 57 | — | 0570-back-pause.js |
| backupCheck | 38485 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38534 | 4 | — | 0570-back-pause.js |
| utf8Size | 38559 | 10 | — | 0570-back-pause.js |
| megabytes | 38569 | 1 | — | 0570-back-pause.js |
| groupedInt | 38570 | 1 | — | 0570-back-pause.js |
| backupOver | 38572 | 35 | — | 0570-back-pause.js |
| backupData | 38608 | 24 | — | 0570-back-pause.js |
| backupExport | 38632 | 31 | — | 0570-back-pause.js |
| backupSaved | 38664 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38678 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38696 | 13 | — | 0570-back-pause.js |
| backupArrived | 38710 | 7 | — | 0570-back-pause.js |
| backupSheet | 38718 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38748 | 1 | — | 0570-back-pause.js |
| defineEach | 38750 | 13 | — | 0570-back-pause.js |
| backupApply | 38763 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38814 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38815 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38848 | 3 | — | 0580-boot.js |
| activeSkin | 38851 | 1 | — | 0580-boot.js |
| skinFace | 38853 | 6 | — | 0580-boot.js |
| openSettingAt | 38860 | 8 | — | 0580-boot.js |
| openThemes | 38869 | 5 | — | 0580-boot.js |
| closeSkinTip | 38879 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38880 | 21 | skinTip | 0580-boot.js |
| tellBars | 38904 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38914 | 7 | — | 0580-boot.js |
| addKeyHint | 38922 | 4 | — | 0580-boot.js |
| syncKeyHints | 38926 | 6 | — | 0580-boot.js |
| fitKeyHints | 38934 | 13 | — | 0580-boot.js |
| applyTheme | 38948 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38979 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39004 | 19 | — | 0580-boot.js |
| chooseLanguage | 39026 | 5 | — | 0580-boot.js |
| langAutoLabel | 39032 | 5 | — | 0580-boot.js |
| langAutoNote | 39037 | 1 | — | 0580-boot.js |
| setLanguage | 39038 | 25 | — | 0580-boot.js |
| boot | 39087 | 29 | — | 0580-boot.js |
| startupMark | 39121 | 8 | — | 0580-boot.js |
| startEngine | 39129 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
