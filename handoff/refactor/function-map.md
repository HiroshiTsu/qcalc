# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,237、ページの関数の一番上の関数 1,802、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24732 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32892 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31910 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26152 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5737 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33805 | 257 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24476 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27606 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29713 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14801 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36661 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18178 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26821 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23561 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9708 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20867 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34953 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22554 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21639 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18401 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12223 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23353 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31503 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28035 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18965 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34649 | 146 | tools | 0480-tools-1.js |
| revShells | 17657 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17921 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5047 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15505 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12393 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1886 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2881 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1708 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11450 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1893 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2386 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28216 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8823 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2848 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28329 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31782 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1890 | 57 | 2 | keepLine, releaseKept |
| histSel | 1868 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1895 | 8 | 2 | liveCell, liveCellOff |
| page | 2177 | 8 | 2 | setPage, settingsChanged |
| sugData | 13543 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1870 | 5 | 2 | memAdd, memOp |
| backupTip | 38858 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1868 | 4 | 2 | closeNews, showNews |
| fromBand | 1896 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5666 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5666 | 3 | 2 | commit, commitWork |
| skinTip | 38923 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1868 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1895 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1966 | 2 | 2 | autoFold, foldKeys |
| refitT | 864 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 948 | 1 | 2 | openSettings, saveSettings |
| livePending | 1894 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3601 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5666 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12882 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13543 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37552 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38166 | 1 | 2 | fileSaved, saveText |
| S | 913 | 81 | 1 | openSettings |
| NF | 980 | 46 | 1 | applyNumFmt |
| commaMode | 980 | 30 | 1 | applyNumFmt |
| engineReady | 3601 | 11 | 1 | startEngine |
| ansNos | 1726 | 10 | 1 | setAnsNos |
| PRO | 1266 | 6 | 1 | proChanged |
| dualKeys | 2386 | 6 | 1 | applyDualKeys |
| keysFolded | 2430 | 6 | 1 | foldKeys |
| rpnKeys | 2341 | 5 | 1 | buildKeypad |
| histTouching | 1909 | 4 | 1 | histTouchEnd |
| digitsSeen | 29129 | 4 | 1 | digitsMark |
| histReveal | 1899 | 3 | 1 | revealHistLine |
| pinch | 2026 | 3 | 1 | bindPinch |
| engineName | 37066 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1894 | 2 | 1 | showPreview |
| progEl | 2558 | 2 | 1 | progBand |
| rpnEl | 2758 | 2 | 1 | rpnPaint |
| previewTimer | 3601 | 2 | 1 | exprChanged |
| busyTimer | 5666 | 2 | 1 | commitWork |
| flashTimer | 6030 | 2 | 1 | flashRecorded |
| iRad | 15916 | 2 | 1 | computeCurveSolid |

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
| textMax | 842 | 1 | — | 0040-settings.js |
| clampText | 843 | 1 | — | 0040-settings.js |
| textFactor | 844 | 1 | — | 0040-settings.js |
| textScale | 845 | 1 | — | 0040-settings.js |
| histScale | 846 | 1 | — | 0040-settings.js |
| wrapMode | 854 | 1 | — | 0040-settings.js |
| wrapChars | 855 | 1 | — | 0040-settings.js |
| applyWrap | 856 | 5 | — | 0040-settings.js |
| applyTextSize | 865 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 881 | 5 | refitT | 0040-settings.js |
| setTextFactor | 888 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 962 | 4 | — | 0050-number-format.js |
| localeFormat | 969 | 11 | — | 0050-number-format.js |
| groupLike | 987 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1002 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1041 | 14 | — | 0050-number-format.js |
| isDigit | 1055 | 1 | — | 0050-number-format.js |
| ungroupDots | 1061 | 5 | — | 0050-number-format.js |
| unApart | 1069 | 1 | — | 0050-number-format.js |
| toInternal | 1070 | 12 | — | 0050-number-format.js |
| basedPoint | 1083 | 1 | — | 0050-number-format.js |
| toDisplay | 1088 | 1 | — | 0050-number-format.js |
| answerDisplay | 1090 | 1 | — | 0050-number-format.js |
| withSigns | 1091 | 7 | — | 0050-number-format.js |
| displayed | 1098 | 8 | — | 0050-number-format.js |
| mathSource | 1123 | 13 | — | 0050-number-format.js |
| commaMath | 1137 | 17 | — | 0050-number-format.js |
| decSign | 1155 | 1 | — | 0050-number-format.js |
| digitSpaces | 1167 | 27 | — | 0050-number-format.js |
| groupedRun | 1197 | 11 | — | 0050-number-format.js |
| barsProblem | 1211 | 5 | — | 0050-number-format.js |
| formatProblem | 1217 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1267 | 8 | — | 0060-pro.js |
| proOffered | 1275 | 1 | — | 0060-pro.js |
| hasPro | 1276 | 1 | — | 0060-pro.js |
| proGate | 1347 | 6 | — | 0060-pro.js |
| maxPrecision | 1353 | 1 | — | 0060-pro.js |
| try3dLeft | 1363 | 4 | — | 0060-pro.js |
| can3d | 1367 | 1 | — | 0060-pro.js |
| may3d | 1369 | 1 | — | 0060-pro.js |
| open3dOk | 1371 | 6 | — | 0060-pro.js |
| startTry3d | 1377 | 6 | — | 0060-pro.js |
| endTry3d | 1384 | 7 | — | 0060-pro.js |
| showTry3d | 1391 | 1 | — | 0060-pro.js |
| trycadLeft | 1396 | 1 | — | 0060-pro.js |
| trycadMark | 1400 | 1 | — | 0060-pro.js |
| trycadWasOn | 1401 | 1 | — | 0060-pro.js |
| cadOk | 1402 | 12 | — | 0060-pro.js |
| endTrycad | 1414 | 6 | — | 0060-pro.js |
| left3d | 1422 | 6 | — | 0060-pro.js |
| reviewApi | 1452 | 4 | — | 0060-pro.js |
| reviewRec | 1456 | 1 | — | 0060-pro.js |
| installTime | 1464 | 6 | — | 0060-pro.js |
| reviewWhy | 1471 | 22 | — | 0060-pro.js |
| reviewMoment | 1494 | 6 | — | 0060-pro.js |
| askReview | 1500 | 6 | — | 0060-pro.js |
| reviewNote | 1506 | 1 | — | 0060-pro.js |
| noteUse | 1512 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1517 | 9 | — | 0060-pro.js |
| reviewDone | 1527 | 7 | — | 0060-pro.js |
| decimalsOnly | 1541 | 1 | — | 0060-pro.js |
| withFraction | 1543 | 1 | — | 0060-pro.js |
| optsFor | 1544 | 4 | — | 0060-pro.js |
| addNotes | 1551 | 4 | — | 0060-pro.js |
| exactBeside | 1558 | 4 | — | 0060-pro.js |
| plainerForms | 1562 | 19 | — | 0060-pro.js |
| engineOpts | 1581 | 7 | — | 0060-pro.js |
| timeLimit | 1613 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1631 | 14 | — | 0070-history.js |
| histLineCheck | 1673 | 16 | — | 0070-history.js |
| validAnsNo | 1689 | 1 | — | 0070-history.js |
| histNoOf | 1707 | 1 | — | 0070-history.js |
| numberLines | 1710 | 6 | histNo | 0070-history.js |
| ansSkip | 1725 | 1 | — | 0070-history.js |
| setAnsNos | 1734 | 4 | ansNos | 0070-history.js |
| ansOf | 1740 | 13 | — | 0070-history.js |
| ansFollowHistory | 1755 | 9 | — | 0070-history.js |
| ansOfNow | 1765 | 7 | — | 0070-history.js |
| keepAsAns | 1774 | 15 | — | 0070-history.js |
| ansAgain | 1789 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1812 | 6 | — | 0070-history.js |
| ansNowAt | 1819 | 6 | — | 0070-history.js |
| toAsk | 1840 | 1 | — | 0070-history.js |
| askUses | 1841 | 16 | — | 0070-history.js |
| saveHistoryNow | 1858 | 1 | — | 0070-history.js |
| trimHistory | 1861 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1920 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1926 | 1 | — | 0080-elements-1.js |
| histUser | 1927 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1928 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1954 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1969 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1980 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2002 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2008 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2027 | 1 | — | 0080-elements-1.js |
| pinchApply | 2030 | 9 | — | 0080-elements-1.js |
| freezeLong | 2043 | 9 | — | 0080-elements-1.js |
| thawLong | 2052 | 1 | — | 0080-elements-1.js |
| bindPinch | 2053 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2163 | 1 | — | 0080-elements-1.js |
| makeKey | 2202 | 46 | — | 0080-elements-1.js |
| bindPress | 2251 | 25 | — | 0080-elements-1.js |
| openVarPop | 2279 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2291 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2297 | 1 | — | 0080-elements-1.js |
| symPage | 2301 | 23 | — | 0080-elements-1.js |
| symFields | 2325 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2342 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2388 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2411 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2412 | 12 | — | 0080-elements-1.js |
| foldKeys | 2431 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2447 | 35 | — | 0080-elements-1.js |
| setPage | 2482 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2495 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2508 | 9 | — | 0080-elements-1.js |
| progOn | 2528 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2529 | 4 | — | 0080-elements-1.js |
| progType | 2534 | 7 | — | 0080-elements-1.js |
| progInt | 2542 | 5 | — | 0080-elements-1.js |
| progParts | 2547 | 11 | — | 0080-elements-1.js |
| progBand | 2559 | 10 | progEl | 0080-elements-1.js |
| progSave | 2569 | 1 | — | 0080-elements-1.js |
| rpnClean | 2585 | 10 | — | 0080-elements-1.js |
| rpnItem | 2596 | 8 | — | 0080-elements-1.js |
| rpnLine | 2605 | 1 | — | 0080-elements-1.js |
| rpnFill | 2607 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2614 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2621 | 1 | — | 0080-elements-1.js |
| rpnSave | 2623 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2624 | 1 | — | 0080-elements-1.js |
| rpnKey | 2628 | 7 | — | 0080-elements-1.js |
| rpnArg | 2638 | 14 | — | 0080-elements-1.js |
| rpnWork | 2655 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2665 | 1 | — | 0080-elements-1.js |
| rpnTake | 2666 | 16 | — | 0080-elements-1.js |
| rpnOp | 2682 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2707 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2718 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2729 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2735 | 7 | — | 0080-elements-1.js |
| rpnShown | 2746 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2759 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2788 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2791 | 6 | — | 0080-elements-1.js |
| progRefresh | 2798 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2803 | 37 | — | 0080-elements-1.js |
| offerUndo | 2849 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2854 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2872 | 6 | — | 0080-elements-1.js |
| nfOpts | 2882 | 1 | — | 0080-elements-1.js |
| tgt | 2886 | 1 | — | 0080-elements-1.js |
| boxed | 2886 | 1 | — | 0080-elements-1.js |
| targetChanged | 2889 | 1 | — | 0080-elements-1.js |
| boxSelected | 2891 | 1 | — | 0080-elements-1.js |
| stepOver | 2893 | 1 | — | 0080-elements-1.js |
| insert | 2894 | 34 | — | 0080-elements-1.js |
| naturalKey | 2933 | 17 | — | 0080-elements-1.js |
| naturalMove | 2952 | 11 | — | 0080-elements-1.js |
| mlOn | 2971 | 1 | — | 0080-elements-1.js |
| mlSetup | 2982 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3013 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3015 | 1 | — | 0080-elements-1.js |
| mlFromField | 3019 | 22 | — | 0080-elements-1.js |
| mlPlain | 3041 | 5 | — | 0080-elements-1.js |
| mlChanged | 3048 | 9 | — | 0080-elements-1.js |
| mlText | 3057 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3058 | 2 | — | 0080-elements-1.js |
| mlWords | 3061 | 5 | — | 0080-elements-1.js |
| mlInsert | 3067 | 14 | — | 0080-elements-1.js |
| mlAction | 3082 | 8 | — | 0080-elements-1.js |
| action | 3090 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3180 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3299 | 14 | — | 0080-elements-1.js |
| autosize | 3313 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3335 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3342 | 15 | — | 0080-elements-1.js |
| revealX | 3357 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3380 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3415 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3416 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3452 | 1 | — | 0086-key-modes.js |
| kmParen | 3454 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3460 | 5 | — | 0086-key-modes.js |
| kmBuild | 3465 | 12 | — | 0086-key-modes.js |
| firstModes | 3478 | 5 | — | 0086-key-modes.js |
| kmTitle | 3483 | 1 | — | 0086-key-modes.js |
| kmChoose | 3484 | 5 | — | 0086-key-modes.js |
| kmSet | 3489 | 4 | — | 0086-key-modes.js |
| kmSync | 3494 | 23 | — | 0086-key-modes.js |
| kmLeave | 3518 | 1 | — | 0086-key-modes.js |
| focusExpr | 3519 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3533 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3552 | 9 | — | 0090-elements-2.js |
| givenExpr | 3568 | 23 | — | 0090-elements-2.js |
| normalizeField | 3591 | 7 | — | 0090-elements-2.js |
| noteField | 3608 | 9 | — | 0090-elements-2.js |
| stepField | 3617 | 13 | — | 0090-elements-2.js |
| syncTyping | 3632 | 1 | — | 0090-elements-2.js |
| exprChanged | 3633 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3654 | 1 | — | 0090-elements-2.js |
| asRead | 3655 | 1 | — | 0090-elements-2.js |
| treeProblem | 3657 | 23 | — | 0090-elements-2.js |
| isOpen | 3681 | 1 | — | 0090-elements-2.js |
| updateMathView | 3685 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3718 | 9 | — | 0090-elements-2.js |
| mathMarks | 3730 | 9 | — | 0090-elements-2.js |
| naturalSource | 3745 | 8 | — | 0090-elements-2.js |
| revealAt | 3753 | 10 | — | 0090-elements-2.js |
| revealIn | 3764 | 5 | — | 0090-elements-2.js |
| inputNotes | 3815 | 72 | — | 0090-elements-2.js |
| withNotes | 3889 | 10 | — | 0090-elements-2.js |
| previewFor | 3901 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3926 | 9 | — | 0090-elements-2.js |
| previewRefs | 3938 | 9 | — | 0090-elements-2.js |
| stopPreview | 3949 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3950 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3989 | 17 | — | 0090-elements-2.js |
| resultOf | 4008 | 1 | — | 0090-elements-2.js |
| shownText | 4009 | 6 | — | 0090-elements-2.js |
| displayResult | 4015 | 7 | — | 0090-elements-2.js |
| copyResultText | 4024 | 5 | — | 0090-elements-2.js |
| latexOf | 4032 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4066 | 20 | — | 0090-elements-2.js |
| ungroupText | 4088 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4094 | 4 | — | 0090-elements-2.js |
| resultText | 4098 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4109 | 40 | — | 0090-elements-2.js |
| supText | 4162 | 1 | — | 0090-elements-2.js |
| topApprox | 4164 | 13 | — | 0090-elements-2.js |
| answerWords | 4180 | 6 | — | 0090-elements-2.js |
| resultLines | 4187 | 7 | — | 0090-elements-2.js |
| hasUnits | 4195 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4201 | 7 | — | 0090-elements-2.js |
| numberNodes | 4211 | 41 | — | 0090-elements-2.js |
| plainInto | 4253 | 14 | — | 0090-elements-2.js |
| groupText | 4273 | 14 | — | 0090-elements-2.js |
| mathWords | 4291 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4355 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4386 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4423 | 7 | — | 0090-elements-2.js |
| showResult | 4430 | 20 | — | 0090-elements-2.js |
| showReply | 4450 | 1 | — | 0090-elements-2.js |
| fitLines | 4453 | 34 | — | 0090-elements-2.js |
| isMathWord | 4490 | 1 | — | 0090-elements-2.js |
| mathResult | 4493 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4704 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4705 | 6 | — | 0090-elements-2.js |
| argName | 4791 | 8 | — | 0090-elements-2.js |
| argNames | 4799 | 1 | — | 0090-elements-2.js |
| kindText | 4800 | 7 | — | 0090-elements-2.js |
| localMessage | 4809 | 16 | — | 0090-elements-2.js |
| sayable | 4833 | 1 | — | 0090-elements-2.js |
| POLE | 4834 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4835 | 1 | — | 0090-elements-2.js |
| typedCall | 4837 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4841 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4852 | 1 | — | 0100-giac-1.js |
| casKind | 4856 | 4 | — | 0100-giac-1.js |
| lateReply | 4860 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4862 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4875 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4876 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4886 | 7 | — | 0100-giac-1.js |
| casHint | 4894 | 13 | — | 0100-giac-1.js |
| casLoad | 4910 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4914 | 9 | — | 0100-giac-1.js |
| casFailText | 4925 | 1 | — | 0100-giac-1.js |
| casPlain | 4932 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4933 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4938 | 6 | — | 0100-giac-1.js |
| casChecks | 4947 | 1 | — | 0100-giac-1.js |
| casSame | 4948 | 1 | — | 0100-giac-1.js |
| casClose | 4948 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4949 | 1 | — | 0100-giac-1.js |
| casCheck | 4949 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4956 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4986 | 21 | — | 0100-giac-1.js |
| casAngled | 5012 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5018 | 16 | — | 0100-giac-1.js |
| casSigned | 5037 | 9 | — | 0100-giac-1.js |
| casTry | 5047 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5195 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5218 | 64 | — | 0100-giac-1.js |
| whyNone | 5283 | 6 | — | 0100-giac-1.js |
| topArgs | 5290 | 10 | — | 0100-giac-1.js |
| orderNote | 5302 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5305 | 1 | — | 0100-giac-1.js |
| engineForm | 5306 | 1 | — | 0100-giac-1.js |
| exactAgain | 5317 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5328 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5366 | 15 | — | 0100-giac-1.js |
| quantityName | 5381 | 1 | — | 0100-giac-1.js |
| dimText | 5383 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5395 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5405 | 11 | — | 0100-giac-1.js |
| targetOf | 5417 | 19 | — | 0100-giac-1.js |
| dimSum | 5437 | 1 | — | 0100-giac-1.js |
| powersOf | 5438 | 1 | — | 0100-giac-1.js |
| sourceOf | 5440 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5459 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5460 | 1 | — | 0100-giac-1.js |
| otherKind | 5461 | 1 | — | 0100-giac-1.js |
| nearKind | 5464 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5516 | 25 | — | 0100-giac-1.js |
| showPreview | 5549 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5561 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5562 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5563 | 39 | — | 0100-giac-1.js |
| inchHint | 5605 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5619 | 1 | — | 0100-giac-1.js |
| symbolNote | 5622 | 21 | — | 0100-giac-1.js |
| inNote | 5644 | 4 | — | 0100-giac-1.js |
| inchNote | 5648 | 10 | — | 0100-giac-1.js |
| cutMessage | 5659 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5681 | 1 | — | 0100-giac-1.js |
| fieldStep | 5682 | 1 | — | 0100-giac-1.js |
| later | 5683 | 1 | — | 0100-giac-1.js |
| waits | 5684 | 1 | — | 0100-giac-1.js |
| commit | 5705 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5724 | 7 | — | 0100-giac-1.js |
| exactCame | 5734 | 3 | — | 0100-giac-1.js |
| commitWork | 5737 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6022 | 1 | — | 0100-giac-1.js |
| keptStale | 6023 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6027 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6031 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6041 | 12 | — | 0100-giac-1.js |
| keepLine | 6053 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6094 | 20 | — | 0100-giac-1.js |
| releaseKept | 6116 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6148 | 1 | — | 0100-giac-1.js |
| keptCut | 6155 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6206 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6231 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6264 | 16 | — | 0100-giac-1.js |
| definitionKept | 6282 | 23 | — | 0100-giac-1.js |
| definitionMade | 6305 | 11 | — | 0100-giac-1.js |
| setInput | 6316 | 12 | — | 0100-giac-1.js |
| hasAns | 6334 | 1 | — | 0110-giac-2.js |
| ansResolved | 6335 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6356 | 7 | — | 0110-giac-2.js |
| announce | 6388 | 7 | — | 0110-giac-2.js |
| formBoxes | 6421 | 1 | — | 0110-giac-2.js |
| cfRow | 6423 | 1 | — | 0110-giac-2.js |
| cfCol | 6424 | 1 | — | 0110-giac-2.js |
| cfOp | 6425 | 1 | — | 0110-giac-2.js |
| cfBig | 6426 | 1 | — | 0110-giac-2.js |
| cfT | 6427 | 1 | — | 0110-giac-2.js |
| cfLbl | 6428 | 1 | — | 0110-giac-2.js |
| textWidth | 6528 | 1 | — | 0110-giac-2.js |
| cfTeX | 6530 | 1 | — | 0110-giac-2.js |
| renderTeX | 6531 | 4 | — | 0110-giac-2.js |
| scanBox | 6539 | 11 | — | 0110-giac-2.js |
| boxText | 6551 | 5 | — | 0110-giac-2.js |
| asUnknown | 6559 | 5 | — | 0110-giac-2.js |
| formUnknown | 6567 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6569 | 9 | — | 0110-giac-2.js |
| formVar | 6579 | 5 | — | 0110-giac-2.js |
| formValue | 6584 | 10 | — | 0110-giac-2.js |
| eqNames | 6595 | 4 | — | 0110-giac-2.js |
| countEq | 6599 | 1 | — | 0110-giac-2.js |
| formProblems | 6601 | 36 | — | 0110-giac-2.js |
| formMissing | 6638 | 9 | — | 0110-giac-2.js |
| openForm | 6648 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6771 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6833 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6857 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6907 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6911 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6946 | 7 | — | 0110-giac-2.js |
| showCellPos | 6953 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6958 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6987 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6997 | 1 | — | 0110-giac-2.js |
| buildEquations | 6998 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7032 | 2 | — | 0110-giac-2.js |
| removeEquation | 7034 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7045 | 6 | — | 0110-giac-2.js |
| eqSide | 7052 | 5 | — | 0110-giac-2.js |
| solveExpr | 7057 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7071 | 4 | — | 0110-giac-2.js |
| closeForm | 7075 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7087 | 4 | — | 0110-giac-2.js |
| focusBox | 7094 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7103 | 11 | — | 0110-giac-2.js |
| formEnter | 7117 | 17 | — | 0110-giac-2.js |
| formChanged | 7134 | 68 | — | 0110-giac-2.js |
| revealResult | 7206 | 14 | — | 0110-giac-2.js |
| formInsert | 7221 | 17 | — | 0110-giac-2.js |
| formCalculate | 7238 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7271 | 8 | — | 0110-giac-2.js |
| formRestore | 7279 | 8 | — | 0110-giac-2.js |
| formRemember | 7288 | 19 | — | 0110-giac-2.js |
| keepDraft | 7310 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7315 | 5 | — | 0110-giac-2.js |
| formStep | 7321 | 14 | — | 0110-giac-2.js |
| formClear | 7335 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7346 | 23 | — | 0110-giac-2.js |
| matrixCells | 7370 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7380 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7393 | 8 | — | 0110-giac-2.js |
| tableIn | 7410 | 18 | — | 0110-giac-2.js |
| splitRow | 7428 | 1 | — | 0110-giac-2.js |
| pasteValue | 7444 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7452 | 10 | — | 0110-giac-2.js |
| pastedValues | 7463 | 7 | — | 0110-giac-2.js |
| pastedCells | 7471 | 8 | — | 0110-giac-2.js |
| pasteText | 7481 | 6 | — | 0110-giac-2.js |
| clipApi | 7490 | 1 | — | 0110-giac-2.js |
| clipShow | 7493 | 4 | — | 0110-giac-2.js |
| clipLook | 7497 | 8 | — | 0110-giac-2.js |
| clipPaste | 7505 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7518 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7587 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7596 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7625 | 27 | — | 0110-giac-2.js |
| parseBlock | 7653 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7667 | 21 | — | 0110-giac-2.js |
| formPaste | 7688 | 28 | — | 0110-giac-2.js |
| splitTop | 7718 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7729 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7772 | 9 | — | 0110-giac-2.js |
| hasX | 7787 | 1 | — | 0110-giac-2.js |
| r6 | 7788 | 1 | — | 0110-giac-2.js |
| eqVars | 7789 | 4 | — | 0110-giac-2.js |
| formGraphable | 7793 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7813 | 12 | — | 0110-giac-2.js |
| around | 7825 | 1 | — | 0110-giac-2.js |
| pairText | 7826 | 1 | — | 0110-giac-2.js |
| formGraph | 7827 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7911 | 11 | — | 0120-giac-3.js |
| plotSystem | 7923 | 15 | — | 0120-giac-3.js |
| matrixRows | 7949 | 15 | — | 0120-giac-3.js |
| graphRoute | 7964 | 39 | — | 0120-giac-3.js |
| graphOf | 8003 | 23 | — | 0120-giac-3.js |
| graphLabel | 8027 | 2 | — | 0120-giac-3.js |
| plottable | 8034 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8043 | 1 | — | 0120-giac-3.js |
| beforeClose | 8045 | 4 | — | 0120-giac-3.js |
| selectBox | 8051 | 17 | — | 0120-giac-3.js |
| firstPart | 8070 | 1 | — | 0120-giac-3.js |
| referenceParts | 8084 | 1 | — | 0120-giac-3.js |
| referenceText | 8085 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8086 | 1 | — | 0120-giac-3.js |
| lineRefs | 8088 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8089 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8116 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8138 | 1 | — | 0120-giac-3.js |
| asValue | 8141 | 1 | — | 0120-giac-3.js |
| refsPut | 8143 | 23 | — | 0120-giac-3.js |
| putAns | 8172 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8183 | 1 | — | 0120-giac-3.js |
| isOwnName | 8194 | 1 | — | 0120-giac-3.js |
| ansApart | 8195 | 1 | — | 0120-giac-3.js |
| ansFixed | 8196 | 12 | — | 0120-giac-3.js |
| ansNot | 8208 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8222 | 1 | — | 0120-giac-3.js |
| hasConstant | 8255 | 4 | — | 0120-giac-3.js |
| rowValue | 8260 | 9 | — | 0120-giac-3.js |
| insertText | 8273 | 1 | — | 0120-giac-3.js |
| wrapValue | 8274 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8277 | 7 | — | 0120-giac-3.js |
| roundHowText | 8285 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8291 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8297 | 1 | — | 0120-giac-3.js |
| sureZeros | 8302 | 5 | — | 0120-giac-3.js |
| farFrom | 8308 | 8 | — | 0120-giac-3.js |
| halfUlp | 8317 | 1 | — | 0120-giac-3.js |
| keptValue | 8325 | 10 | — | 0120-giac-3.js |
| applyUnc | 8337 | 1 | — | 0120-giac-3.js |
| settlePM | 8342 | 1 | — | 0120-giac-3.js |
| settleUnc | 8347 | 23 | — | 0120-giac-3.js |
| pmRight | 8387 | 1 | — | 0120-giac-3.js |
| lossKind | 8388 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8403 | 1 | — | 0120-giac-3.js |
| lossFound | 8407 | 18 | — | 0120-giac-3.js |
| settleLoss | 8427 | 35 | — | 0120-giac-3.js |
| lossPreview | 8464 | 6 | — | 0120-giac-3.js |
| decParts | 8472 | 1 | — | 0120-giac-3.js |
| sigDigits | 8474 | 1 | — | 0120-giac-3.js |
| roundSig | 8476 | 1 | — | 0120-giac-3.js |
| decAgree | 8478 | 1 | — | 0120-giac-3.js |
| curPrecision | 8480 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8484 | 1 | — | 0120-giac-3.js |
| ansBack | 8500 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8518 | 1 | — | 0120-giac-3.js |
| bigGet | 8524 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8527 | 1 | — | 0120-giac-3.js |
| bigTried | 8528 | 1 | — | 0120-giac-3.js |
| hpGet | 8529 | 1 | — | 0120-giac-3.js |
| selUnc | 8533 | 5 | — | 0120-giac-3.js |
| lineUsable | 8539 | 1 | — | 0120-giac-3.js |
| refApprox | 8541 | 7 | — | 0120-giac-3.js |
| refineRefs | 8552 | 36 | — | 0120-giac-3.js |
| askExact | 8598 | 8 | — | 0120-giac-3.js |
| askValue | 8606 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8622 | 23 | — | 0120-giac-3.js |
| knowSure | 8647 | 26 | — | 0120-giac-3.js |
| sureRefs | 8674 | 6 | — | 0120-giac-3.js |
| lineAgain | 8685 | 1 | — | 0120-giac-3.js |
| ungrouped | 8686 | 1 | — | 0120-giac-3.js |
| bigExact | 8687 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8728 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8740 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8746 | 4 | — | 0120-giac-3.js |
| insertResult | 8751 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8790 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8799 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8801 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8807 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8808 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8816 | 1 | — | 0120-giac-3.js |
| renderHistory | 8824 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8863 | 4 | — | 0120-giac-3.js |
| drawOlder | 8867 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8882 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8886 | 12 | — | 0120-giac-3.js |
| historyItem | 8899 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8962 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8988 | 16 | — | 0120-giac-3.js |
| oneItems | 9011 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9012 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9013 | 11 | — | 0120-giac-3.js |
| oneLines | 9024 | 14 | — | 0120-giac-3.js |
| edgeFade | 9040 | 6 | — | 0120-giac-3.js |
| fadeSel | 9050 | 1 | — | 0120-giac-3.js |
| fadesIn | 9051 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9064 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9076 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9107 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9159 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9160 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9168 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9203 | 1 | — | 0120-giac-3.js |
| historyMenu | 9204 | 93 | — | 0120-giac-3.js |
| functionOfX | 9300 | 8 | — | 0120-giac-3.js |
| outerParens | 9309 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9328 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9387 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9397 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9407 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9420 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9425 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9437 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9439 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9452 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9455 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9475 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9481 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9482 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9489 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9519 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9520 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9524 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9542 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9660 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9708 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9899 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9961 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9996 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10017 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11131 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11145 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11148 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11154 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11155 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11172 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11176 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11177 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11189 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11199 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11261 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11301 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11434 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11476 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11483 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11484 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11496 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11497 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11498 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11499 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11505 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11531 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11545 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11552 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11568 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11637 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11679 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11688 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11697 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11706 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11716 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11732 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11740 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11746 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11762 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11767 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11779 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11780 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11782 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11785 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11791 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11804 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11805 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11807 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11814 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11832 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11843 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11848 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11869 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11879 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11889 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11896 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11904 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11905 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11954 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11958 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11968 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12017 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12035 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12036 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12037 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12038 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12041 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12046 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12053 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12056 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12069 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12071 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12082 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12090 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12118 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12120 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12134 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12150 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12184 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12198 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12205 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12206 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12218 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12223 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12385 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12395 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12413 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12422 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12443 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12449 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12470 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12476 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12486 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12501 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12533 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12538 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12577 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12607 | 4 | — | 0150-a-line-of-the.js |
| layers | 12611 | 17 | — | 0150-a-line-of-the.js |
| panel | 12630 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12675 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12750 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12758 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12775 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12826 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12856 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12883 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12888 | 14 | — | 0160-examples.js |
| runStarter | 12902 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12912 | 1 | — | 0160-examples.js |
| useExample | 13054 | 4 | — | 0160-examples.js |
| openExamples | 13058 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13094 | 8 | — | 0170-catalogs.js |
| readCatalog | 13109 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13164 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13172 | 7 | — | 0170-catalogs.js |
| catName | 13220 | 1 | — | 0170-catalogs.js |
| openCatalog | 13382 | 68 | — | 0170-catalogs.js |
| localName | 13455 | 8 | — | 0170-catalogs.js |
| catalogRow | 13463 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13503 | 6 | — | 0170-catalogs.js |
| argSep | 13511 | 1 | — | 0170-catalogs.js |
| syntaxText | 13512 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13523 | 4 | — | 0170-catalogs.js |
| useItem | 13527 | 5 | — | 0170-catalogs.js |
| unitText | 13570 | 5 | — | 0170-catalogs.js |
| loadSugData | 13575 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13582 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13610 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13626 | 15 | — | 0170-catalogs.js |
| unitsIn | 13643 | 14 | — | 0170-catalogs.js |
| unitNote | 13657 | 1 | — | 0170-catalogs.js |
| conversionChips | 13695 | 13 | — | 0170-catalogs.js |
| nameChips | 13710 | 40 | — | 0170-catalogs.js |
| unitCategory | 13751 | 4 | — | 0170-catalogs.js |
| showSuggest | 13755 | 11 | — | 0170-catalogs.js |
| applySuggest | 13767 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13794 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13836 | 62 | — | 0170-catalogs.js |
| argContext | 13904 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13922 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13959 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13991 | 1 | — | 0180-plot.js |
| topParts | 13993 | 12 | — | 0180-plot.js |
| topEquals | 14006 | 9 | — | 0180-plot.js |
| polarText | 14016 | 1 | — | 0180-plot.js |
| lineItems | 14018 | 28 | — | 0180-plot.js |
| equal2dKey | 14050 | 1 | — | 0180-plot.js |
| equal2dFor | 14051 | 9 | — | 0180-plot.js |
| plotItems | 14060 | 7 | — | 0180-plot.js |
| itemDefines | 14070 | 1 | — | 0180-plot.js |
| boxKind | 14085 | 1 | — | 0180-plot.js |
| tRange | 14087 | 1 | — | 0180-plot.js |
| sampleCurve | 14089 | 28 | — | 0180-plot.js |
| marchCells | 14119 | 48 | — | 0180-plot.js |
| gridAxis | 14167 | 1 | — | 0180-plot.js |
| computeImplicit | 14169 | 50 | — | 0180-plot.js |
| implicitWindow | 14220 | 8 | — | 0180-plot.js |
| shownExpr | 14231 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14243 | 1 | — | 0190-sliders.js |
| fkLetters | 14246 | 4 | — | 0190-sliders.js |
| sliderLetters | 14250 | 10 | — | 0190-sliders.js |
| withSliders | 14261 | 4 | — | 0190-sliders.js |
| sliderOf | 14268 | 9 | — | 0190-sliders.js |
| sliderSet | 14277 | 5 | — | 0190-sliders.js |
| sliderValues | 14282 | 5 | — | 0190-sliders.js |
| sliderShown | 14287 | 1 | — | 0190-sliders.js |
| sliderBox | 14290 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14418 | 22 | — | 0190-sliders.js |
| sliderGif | 14442 | 39 | — | 0190-sliders.js |
| frameWithBand | 14482 | 12 | — | 0190-sliders.js |
| closedCurve | 14496 | 6 | — | 0190-sliders.js |
| selfCrossings | 14508 | 35 | — | 0190-sliders.js |
| crossesItself | 14543 | 40 | — | 0190-sliders.js |
| polarCover | 14592 | 42 | — | 0190-sliders.js |
| overlapShare | 14634 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14674 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14705 | 1 | — | 0190-sliders.js |
| curveValue | 14706 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14727 | 23 | — | 0190-sliders.js |
| computeCurves | 14750 | 12 | — | 0190-sliders.js |
| curvesBox | 14763 | 8 | — | 0190-sliders.js |
| drawCurves | 14771 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14791 | 10 | — | 0190-sliders.js |
| openPlot | 14801 | 213 | — | 0190-sliders.js |
| openPlotWith | 15022 | 30 | — | 0190-sliders.js |
| askEngine | 15057 | 4 | — | 0190-sliders.js |
| askNumber | 15066 | 4 | — | 0190-sliders.js |
| askText | 15072 | 1 | — | 0190-sliders.js |
| withoutC | 15076 | 8 | — | 0190-sliders.js |
| applyPending | 15085 | 45 | — | 0190-sliders.js |
| compute | 15130 | 98 | — | 0190-sliders.js |
| autoView | 15228 | 50 | — | 0190-sliders.js |
| ctlRoom | 15279 | 4 | — | 0190-sliders.js |
| withoutRoom | 15284 | 5 | — | 0190-sliders.js |
| gifRoom | 15290 | 5 | — | 0190-sliders.js |
| niceStep | 15295 | 6 | — | 0190-sliders.js |
| fmt | 15302 | 7 | — | 0190-sliders.js |
| gridValues | 15311 | 8 | — | 0190-sliders.js |
| viewOk | 15320 | 4 | — | 0190-sliders.js |
| draw | 15324 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15435 | 27 | — | 0190-sliders.js |
| shortValue | 15464 | 10 | — | 0190-sliders.js |
| zoom | 15474 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15505 | 134 | — | 0190-sliders.js |
| showPoint | 15639 | 22 | — | 0190-sliders.js |
| setItems | 15662 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15694 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15742 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15743 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15748 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15764 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15768 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15769 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15784 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15813 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15827 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15852 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15914 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15920 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15922 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15926 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15938 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15952 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15958 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15967 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15993 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16011 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16035 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16047 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16056 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16059 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16061 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16069 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16089 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16112 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16120 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16122 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16136 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16164 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16170 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16195 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16215 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16238 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16244 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16251 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16273 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16304 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16310 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16320 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16352 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16372 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16374 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16384 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16402 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16410 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16417 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16434 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16446 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16459 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16461 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16466 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16472 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16473 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16475 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16476 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16483 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16493 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16501 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16553 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16558 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16566 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16581 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16613 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16682 | 65 | — | 0230-area.js |
| syncAreaBox | 16748 | 8 | — | 0230-area.js |
| setAreaOpen | 16758 | 11 | — | 0230-area.js |
| revToggled | 16771 | 11 | — | 0230-area.js |
| revFailed | 16790 | 6 | — | 0230-area.js |
| revLit | 16796 | 1 | — | 0230-area.js |
| revTo3d | 16797 | 25 | — | 0230-area.js |
| revHint | 16824 | 13 | — | 0230-area.js |
| revReady | 16839 | 7 | — | 0230-area.js |
| buildShapes | 16850 | 27 | — | 0230-area.js |
| buildShapes2d | 16877 | 1 | — | 0230-area.js |
| drawShape2d | 16880 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16892 | 23 | — | 0230-area.js |
| areaG | 16915 | 1 | — | 0230-area.js |
| areaTyped | 16919 | 1 | — | 0230-area.js |
| areaPairChanged | 16920 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16992 | 16 | — | 0230-area.js |
| findCrossings | 17012 | 44 | — | 0230-area.js |
| crossingsOver | 17059 | 12 | — | 0230-area.js |
| niceNumber | 17073 | 14 | — | 0230-area.js |
| short | 17087 | 1 | — | 0230-area.js |
| splitRoots | 17089 | 8 | — | 0230-area.js |
| computeArea | 17100 | 12 | — | 0230-area.js |
| areaNotDrawn | 17113 | 10 | — | 0230-area.js |
| areaKey | 17124 | 4 | — | 0230-area.js |
| showAreaMode | 17128 | 7 | — | 0230-area.js |
| setAreaMode | 17135 | 11 | — | 0230-area.js |
| revealArea | 17147 | 9 | — | 0230-area.js |
| computeAreaOnly | 17157 | 95 | — | 0230-area.js |
| seriesY | 17254 | 11 | — | 0230-area.js |
| drawArea | 17265 | 88 | — | 0230-area.js |
| fmtK | 17354 | 5 | — | 0230-area.js |
| revState | 17360 | 4 | — | 0230-area.js |
| revUndoable | 17364 | 12 | — | 0230-area.js |
| revRestore | 17376 | 7 | — | 0230-area.js |
| revOpen | 17384 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17403 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17404 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17406 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17411 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17423 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17426 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17439 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17454 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17503 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17510 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17517 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17528 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17551 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17572 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17586 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17596 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17600 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17655 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17657 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17803 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17830 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17921 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18067 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18099 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18112 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18128 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18129 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18131 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18143 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18156 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18163 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18167 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18178 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18384 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18401 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18567 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18585 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18588 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18612 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18632 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18639 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18664 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18677 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18743 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18856 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18891 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18904 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18934 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18956 | 1 | — | 0260-volume.js |
| shapeTo3d | 18958 | 7 | — | 0260-volume.js |
| buildVolume3d | 18965 | 146 | — | 0260-volume.js |
| volumeAuto | 19113 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19125 | 7 | — | 0260-volume.js |
| drawSphere | 19134 | 26 | — | 0260-volume.js |
| clearVolume | 19161 | 8 | — | 0260-volume.js |
| setVolumeShade | 19171 | 15 | — | 0260-volume.js |
| solidNow | 19194 | 7 | — | 0260-volume.js |
| showSolidValues | 19201 | 17 | — | 0260-volume.js |
| solidRefresh | 19219 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19224 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19231 | 30 | — | 0260-volume.js |
| volumeSetup | 19262 | 10 | — | 0260-volume.js |
| realRegion | 19282 | 10 | — | 0260-volume.js |
| findRealRegion | 19292 | 58 | — | 0260-volume.js |
| signChanges | 19351 | 9 | — | 0260-volume.js |
| polar | 19360 | 1 | — | 0260-volume.js |
| regionExpr | 19363 | 6 | — | 0260-volume.js |
| regionNumeric | 19371 | 10 | — | 0260-volume.js |
| regionDigits | 19382 | 1 | — | 0260-volume.js |
| regionExact | 19388 | 1 | — | 0260-volume.js |
| regionIntegral | 19391 | 8 | — | 0260-volume.js |
| aboutValue | 19400 | 1 | — | 0260-volume.js |
| computeVolume | 19403 | 32 | — | 0260-volume.js |
| encOffer | 19438 | 9 | — | 0260-volume.js |
| computeSurface | 19449 | 71 | — | 0260-volume.js |
| encD | 19543 | 1 | — | 0260-volume.js |
| encGrid | 19545 | 5 | — | 0260-volume.js |
| encParts | 19551 | 22 | — | 0260-volume.js |
| encEdge | 19575 | 14 | — | 0260-volume.js |
| nearSimples | 19590 | 12 | — | 0260-volume.js |
| nearSimple | 19602 | 1 | — | 0260-volume.js |
| shiftSq | 19604 | 1 | — | 0260-volume.js |
| encValues | 19606 | 1 | — | 0260-volume.js |
| encRound | 19608 | 39 | — | 0260-volume.js |
| encRect | 19649 | 33 | — | 0260-volume.js |
| encSum | 19684 | 28 | — | 0260-volume.js |
| encNumeric | 19714 | 6 | — | 0260-volume.js |
| encText | 19721 | 12 | — | 0260-volume.js |
| encExpr | 19735 | 13 | — | 0260-volume.js |
| encIntegral | 19750 | 20 | — | 0260-volume.js |
| encRegion | 19773 | 34 | — | 0260-volume.js |
| computeEnclosed | 19808 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19898 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19899 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19912 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19924 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19945 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19947 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20047 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20120 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20137 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20137 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20139 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20147 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20162 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20170 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20176 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20211 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20221 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20233 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20317 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20323 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20332 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20411 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20413 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20422 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20447 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20478 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20544 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20564 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20577 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20588 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20589 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20595 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20653 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20654 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20654 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20655 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20656 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20657 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20658 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20695 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20709 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20710 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20716 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20740 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20749 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20784 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20791 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20794 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20801 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20819 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20826 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20854 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20861 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20866 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20867 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21057 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21070 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21120 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21128 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21144 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21178 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21196 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21197 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21204 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21210 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21222 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21227 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21242 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21261 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21282 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21332 | 10 | — | 0290-3d-plot-1.js |
| labText | 21343 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21346 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21347 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21358 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21373 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21378 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21397 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21412 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21441 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21443 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21445 | 1 | — | 0290-3d-plot-1.js |
| digits | 21447 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21457 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21461 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21468 | 29 | — | 0290-3d-plot-1.js |
| digText | 21498 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21507 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21509 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21511 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21515 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21527 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21607 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21616 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21632 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21639 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21812 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21839 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21868 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21889 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21901 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21914 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21927 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21985 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21988 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22017 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22095 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22126 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22167 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22212 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22219 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22225 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22234 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22239 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22245 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22246 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22247 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22251 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22252 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22253 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22261 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22313 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22337 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22394 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22424 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22457 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22481 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22488 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22547 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22554 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22765 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22784 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22827 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22830 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22831 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22833 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22837 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22843 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22958 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23007 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23027 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23162 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23175 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23232 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23353 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23518 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23561 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23762 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23783 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23785 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23796 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23815 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23846 | 1 | — | 0310-3d-plot-3.js |
| pp | 23848 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23851 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23858 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23868 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23875 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23913 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23953 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23961 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23968 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23998 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24000 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24007 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24024 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24038 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24113 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24228 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24298 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24327 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24380 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24405 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24464 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24476 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24728 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24732 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25519 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25532 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25553 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25584 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25804 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25805 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25807 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25816 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25817 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25819 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25822 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25823 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25829 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25840 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25841 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25854 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25887 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25901 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25921 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25944 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25968 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25988 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26005 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26010 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26016 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26030 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26031 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26048 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26074 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26088 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26112 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26125 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26152 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26695 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26701 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26705 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26706 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26707 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26713 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26732 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26790 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26794 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26800 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26808 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26821 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27026 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27083 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27086 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27089 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27090 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27091 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27117 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27124 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27136 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27145 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27165 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27188 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27194 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27198 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27217 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27255 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27299 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27333 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27335 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27336 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27342 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27344 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27356 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27369 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27381 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27392 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27411 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27424 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27446 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27453 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27465 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27470 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27515 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27543 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27558 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27606 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27854 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27879 | 14 | — | 0380-user-definitions.js |
| noteNames | 27894 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27913 | 8 | — | 0380-user-definitions.js |
| noArgument | 27922 | 1 | — | 0380-user-definitions.js |
| savedForm | 27924 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27929 | 30 | — | 0380-user-definitions.js |
| renameDef | 27963 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27974 | 5 | — | 0380-user-definitions.js |
| defsNow | 28012 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28018 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28034 | 1 | — | 0380-user-definitions.js |
| openDefs | 28035 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28190 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28198 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28217 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28245 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28255 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28256 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28265 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28276 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28286 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28330 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28351 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28363 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28376 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28389 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28390 | 28 | — | 0400-history-search-selection.js |
| selKey | 28423 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28424 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28448 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28473 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28481 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28510 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28518 | 12 | — | 0400-history-search-selection.js |
| selMore | 28530 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28603 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28608 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28620 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28621 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28637 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28646 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28676 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28690 | 7 | — | 0410-memory-keys.js |
| showMemory | 28697 | 10 | — | 0410-memory-keys.js |
| memOp | 28713 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28732 | 1 | — | 0410-memory-keys.js |
| memRecall | 28741 | 3 | — | 0410-memory-keys.js |
| memAdd | 28746 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28816 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28830 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28847 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28852 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28869 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28879 | 5 | — | 0420-what-is-new.js |
| CARDS | 28886 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28894 | 5 | — | 0420-what-is-new.js |
| closeNews | 28901 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28902 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28946 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28969 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28970 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28973 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28984 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28986 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29014 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29020 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29028 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29033 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29042 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29092 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29094 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29110 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29120 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29130 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29138 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29140 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29161 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29183 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29201 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29210 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29227 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29230 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29236 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29245 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29255 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29266 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29291 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29295 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29302 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29323 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29324 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29338 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29344 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29350 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29365 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29469 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29476 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29504 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29510 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29519 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29526 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29533 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29539 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29544 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29549 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29550 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29551 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29560 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29565 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29576 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29583 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29607 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29610 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29627 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29658 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29668 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29673 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29676 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29679 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29683 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29694 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29713 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29935 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29952 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29954 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29962 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29966 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29973 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29982 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29989 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29996 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30019 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30020 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30024 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30036 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30050 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30112 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30145 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30232 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30245 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30282 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30284 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30286 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30289 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30296 | 1 | — | 0440-everyday-calculations.js |
| grown | 30299 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30301 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30380 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30382 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30421 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30428 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30440 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30447 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30452 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30469 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30470 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30474 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30533 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30543 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30553 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30651 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30725 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30774 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30851 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30895 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30905 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30965 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30972 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30974 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30995 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31001 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31002 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31048 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31067 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31073 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31079 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31126 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31142 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31144 | 5 | — | 0460-statistics-1.js |
| statNum | 31150 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31165 | 5 | — | 0460-statistics-1.js |
| statVal | 31174 | 4 | — | 0460-statistics-1.js |
| statPlain | 31186 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31197 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31209 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31221 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31234 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31241 | 4 | — | 0460-statistics-1.js |
| statMedian | 31251 | 1 | — | 0460-statistics-1.js |
| statSum | 31255 | 5 | — | 0460-statistics-1.js |
| statOne | 31261 | 17 | — | 0460-statistics-1.js |
| allSame | 31281 | 1 | — | 0460-statistics-1.js |
| statLine | 31284 | 17 | — | 0460-statistics-1.js |
| statR2 | 31303 | 10 | — | 0460-statistics-1.js |
| statModels | 31314 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31431 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31445 | 1 | — | 0460-statistics-1.js |
| notePut | 31446 | 1 | — | 0460-statistics-1.js |
| noteSum | 31447 | 1 | — | 0460-statistics-1.js |
| cellPut | 31450 | 1 | — | 0460-statistics-1.js |
| cellSum | 31451 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31452 | 21 | — | 0460-statistics-1.js |
| slipKey | 31501 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31503 | 155 | — | 0460-statistics-1.js |
| importDecode | 31675 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31693 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31714 | 7 | — | 0460-statistics-1.js |
| importParse | 31722 | 33 | — | 0460-statistics-1.js |
| importFailText | 31755 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31769 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31784 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31860 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31884 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31890 | 2 | — | 0460-statistics-1.js |
| noteWord | 31894 | 1 | — | 0460-statistics-1.js |
| noteUses | 31896 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31910 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32600 | 9 | — | 0470-statistics-2.js |
| DISTS | 32610 | 7 | — | 0470-statistics-2.js |
| distCheck | 32619 | 7 | — | 0470-statistics-2.js |
| distPdf | 32627 | 14 | — | 0470-statistics-2.js |
| distMoments | 32662 | 7 | — | 0470-statistics-2.js |
| distRange | 32669 | 8 | — | 0470-statistics-2.js |
| distExpr | 32683 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32698 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32718 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32761 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32789 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32805 | 8 | — | 0470-statistics-2.js |
| tickNum | 32813 | 1 | — | 0470-statistics-2.js |
| binStep | 32817 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32828 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32830 | 1 | — | 0470-statistics-2.js |
| statsNow | 32836 | 1 | — | 0470-statistics-2.js |
| statsWith | 32843 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32855 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32878 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32892 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33646 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33652 | 5 | — | 0470-statistics-2.js |
| unitKind | 33667 | 1 | — | 0470-statistics-2.js |
| convUnits | 33670 | 1 | — | 0470-statistics-2.js |
| unitShort | 33672 | 1 | — | 0470-statistics-2.js |
| unitName | 33674 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33676 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33677 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33679 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33681 | 4 | — | 0470-statistics-2.js |
| plainText | 33691 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33693 | 6 | — | 0470-statistics-2.js |
| currencySign | 33700 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33707 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33709 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33712 | 1 | — | 0470-statistics-2.js |
| unitParts | 33714 | 12 | — | 0470-statistics-2.js |
| unitWords | 33727 | 1 | — | 0470-statistics-2.js |
| unitFind | 33729 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33751 | 33 | — | 0470-statistics-2.js |
| openConverter | 33786 | 5 | — | 0470-statistics-2.js |
| convertPane | 33798 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33805 | 257 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34268 | 1 | — | 0480-tools-1.js |
| toolMatches | 34269 | 6 | — | 0480-tools-1.js |
| toolTexts | 34280 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34293 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34302 | 4 | — | 0480-tools-1.js |
| toolMoment | 34311 | 1 | — | 0480-tools-1.js |
| toolCopy | 34312 | 1 | — | 0480-tools-1.js |
| toolKeep | 34313 | 1 | — | 0480-tools-1.js |
| toolMemo | 34315 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34316 | 1 | — | 0480-tools-1.js |
| itApi | 34317 | 8 | — | 0480-tools-1.js |
| loadCAD | 34326 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34332 | 4 | — | 0480-tools-1.js |
| cadApi | 34336 | 12 | — | 0480-tools-1.js |
| openCAD | 34348 | 4 | — | 0480-tools-1.js |
| pickCad | 34354 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34379 | 8 | — | 0480-tools-1.js |
| cadArrived | 34387 | 26 | — | 0480-tools-1.js |
| loadAR | 34414 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34417 | 4 | — | 0480-tools-1.js |
| arApi | 34423 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34430 | 3 | — | 0480-tools-1.js |
| loadTech | 34436 | 4 | — | 0480-tools-1.js |
| jsonOf | 34440 | 1 | — | 0480-tools-1.js |
| techApi | 34441 | 23 | — | 0480-tools-1.js |
| openTech | 34464 | 3 | — | 0480-tools-1.js |
| openToolLine | 34468 | 1 | — | 0480-tools-1.js |
| itKindOf | 34473 | 17 | — | 0480-tools-1.js |
| itWork | 34490 | 4 | — | 0480-tools-1.js |
| itPreview | 34495 | 8 | — | 0480-tools-1.js |
| itCommit | 34504 | 13 | — | 0480-tools-1.js |
| updateItBand | 34520 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34536 | 3 | — | 0480-tools-1.js |
| useTool | 34539 | 11 | — | 0480-tools-1.js |
| toolRow | 34550 | 5 | — | 0480-tools-1.js |
| openTools | 34555 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34621 | 2 | — | 0480-tools-1.js |
| PV | 34624 | 23 | — | 0480-tools-1.js |
| PHYS | 34649 | 146 | — | 0480-tools-1.js |
| sigDigits | 34796 | 8 | — | 0480-tools-1.js |
| sigRound | 34808 | 17 | — | 0480-tools-1.js |
| unitShow | 34826 | 1 | — | 0480-tools-1.js |
| supNum | 34827 | 1 | — | 0480-tools-1.js |
| unitDim | 34830 | 8 | — | 0480-tools-1.js |
| closedExpr | 34841 | 1 | — | 0480-tools-1.js |
| physValue | 34842 | 16 | — | 0480-tools-1.js |
| physParse | 34859 | 6 | — | 0480-tools-1.js |
| physAsk | 34878 | 1 | — | 0480-tools-1.js |
| physGate | 34880 | 21 | — | 0480-tools-1.js |
| physSolve | 34901 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34953 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35150 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35151 | 1 | — | 0480-tools-1.js |
| prRng | 35154 | 5 | — | 0480-tools-1.js |
| prGcd | 35159 | 1 | — | 0480-tools-1.js |
| prQ | 35160 | 1 | — | 0480-tools-1.js |
| prQtext | 35161 | 1 | — | 0480-tools-1.js |
| prPoly | 35164 | 9 | — | 0480-tools-1.js |
| prMake | 35174 | 75 | — | 0480-tools-1.js |
| prSteps | 35250 | 1 | — | 0480-tools-1.js |
| prAsk | 35251 | 6 | — | 0480-tools-1.js |
| prAnswer | 35258 | 8 | — | 0480-tools-1.js |
| prParts | 35267 | 7 | — | 0480-tools-1.js |
| prJudge | 35275 | 23 | — | 0480-tools-1.js |
| prHint | 35299 | 11 | — | 0480-tools-1.js |
| prRedo | 35310 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35311 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35312 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35316 | 2 | — | 0480-tools-1.js |
| prIsIT | 35318 | 1 | — | 0480-tools-1.js |
| prSub | 35319 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35320 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35321 | 76 | — | 0480-tools-1.js |
| prAskIT | 35397 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35423 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35435 | 18 | — | 0480-tools-1.js |
| prHintIT | 35454 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35482 | 32 | — | 0480-tools-1.js |
| itGoName | 35630 | 6 | — | 0490-tools-2.js |
| itGo | 35636 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35641 | 23 | — | 0490-tools-2.js |
| openITIndex | 35664 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35678 | 13 | — | 0490-tools-2.js |
| prPrint | 35691 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35701 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35811 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35895 | 1 | — | 0490-tools-2.js |
| cardOf | 35904 | 1 | — | 0490-tools-2.js |
| levelName | 35905 | 1 | — | 0490-tools-2.js |
| openLearn | 35906 | 30 | — | 0490-tools-2.js |
| cardGraph | 35937 | 37 | — | 0490-tools-2.js |
| cardExample | 35978 | 18 | — | 0490-tools-2.js |
| cardSection | 35996 | 1 | — | 0490-tools-2.js |
| symLearned | 36013 | 1 | — | 0490-tools-2.js |
| symDictInto | 36014 | 25 | — | 0490-tools-2.js |
| symExample | 36043 | 7 | — | 0490-tools-2.js |
| symSlider | 36051 | 28 | — | 0490-tools-2.js |
| openSymCard | 36080 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36107 | 33 | — | 0490-tools-2.js |
| openCard | 36141 | 34 | — | 0490-tools-2.js |
| autoArgs | 36176 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36177 | 27 | — | 0490-tools-2.js |
| keyWhere | 36208 | 8 | — | 0490-tools-2.js |
| howShown | 36216 | 1 | — | 0490-tools-2.js |
| howGo | 36217 | 1 | — | 0490-tools-2.js |
| howRow | 36218 | 9 | — | 0490-tools-2.js |
| cardForLine | 36228 | 24 | — | 0490-tools-2.js |
| cardKeys | 36253 | 1 | — | 0490-tools-2.js |
| cardHow | 36258 | 7 | — | 0490-tools-2.js |
| lsE | 36266 | 1 | — | 0490-tools-2.js |
| lsS | 36267 | 1 | — | 0490-tools-2.js |
| ownText | 36269 | 1 | — | 0490-tools-2.js |
| lessonFill | 36280 | 10 | — | 0490-tools-2.js |
| prHow | 36292 | 1 | — | 0490-tools-2.js |
| unitSheet | 36295 | 10 | — | 0490-tools-2.js |
| newestLine | 36308 | 1 | — | 0490-tools-2.js |
| openToolId | 36309 | 1 | — | 0490-tools-2.js |
| open3dTry | 36310 | 7 | — | 0490-tools-2.js |
| needLine | 36317 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36318 | 36 | — | 0490-tools-2.js |
| openAppCard | 36354 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36373 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36378 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36386 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36398 | 8 | — | 0500-lists.js |
| openLists | 36406 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36430 | 2 | — | 0510-result-actions.js |
| copyActs | 36432 | 1 | — | 0510-result-actions.js |
| valueSheet | 36433 | 6 | — | 0510-result-actions.js |
| resultSheet | 36447 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36460 | 7 | — | 0510-result-actions.js |
| keepResult | 36475 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36485 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36661 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36869 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36911 | 1 | — | 0520-settings.js |
| updateChips | 36912 | 12 | — | 0520-settings.js |
| fitBar | 36932 | 6 | — | 0520-settings.js |
| fitEntry | 36957 | 27 | — | 0520-settings.js |
| fieldInSight | 36986 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36996 | 10 | — | 0520-settings.js |
| precisionOther | 37007 | 6 | — | 0520-settings.js |
| cycle | 37013 | 7 | — | 0520-settings.js |
| quickNow | 37024 | 1 | — | 0520-settings.js |
| quickSheet | 37025 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37047 | 6 | — | 0520-settings.js |
| saveSettings | 37058 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37076 | 5 | — | 0530-about.js |
| shareApp | 37082 | 6 | — | 0530-about.js |
| sendFeedback | 37090 | 9 | — | 0530-about.js |
| openAbout | 37099 | 51 | — | 0530-about.js |
| loadLicenses | 37151 | 10 | — | 0530-about.js |
| openLicenses | 37161 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37190 | 1 | — | 0540-pro.js |
| proPrompt | 37196 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37233 | 5 | — | 0540-pro.js |
| openTerms | 37241 | 1 | — | 0540-pro.js |
| cautionLine | 37247 | 4 | — | 0540-pro.js |
| joinSentences | 37252 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37257 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37269 | 1 | — | 0540-pro.js |
| PRO_LINE | 37271 | 24 | — | 0540-pro.js |
| PRO_INFO | 37296 | 32 | — | 0540-pro.js |
| proFeatures | 37332 | 7 | — | 0540-pro.js |
| proIco | 37362 | 6 | — | 0540-pro.js |
| freeFeatures | 37369 | 6 | — | 0540-pro.js |
| openPro | 37375 | 7 | — | 0540-pro.js |
| proStrip | 37386 | 18 | — | 0540-pro.js |
| fillPro | 37404 | 78 | — | 0540-pro.js |
| buyPro | 37482 | 4 | — | 0540-pro.js |
| restorePro | 37486 | 5 | — | 0540-pro.js |
| proChanged | 37492 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37508 | 30 | — | 0550-export.js |
| plainNumber | 37543 | 4 | — | 0550-export.js |
| clearHistImport | 37555 | 4 | histImport | 0550-export.js |
| importHistory | 37559 | 6 | histImport | 0550-export.js |
| csvContext | 37580 | 6 | — | 0550-export.js |
| readContext | 37586 | 13 | — | 0550-export.js |
| mapSnapshot | 37599 | 1 | — | 0550-export.js |
| fitFormOk | 37604 | 1 | — | 0550-export.js |
| histArith | 37605 | 1 | — | 0550-export.js |
| histValueOk | 37606 | 1 | — | 0550-export.js |
| saysExact | 37609 | 1 | — | 0550-export.js |
| keptValueOk | 37610 | 1 | — | 0550-export.js |
| histDec | 37618 | 1 | — | 0550-export.js |
| histKindCell | 37626 | 1 | — | 0550-export.js |
| histValueCell | 37634 | 1 | — | 0550-export.js |
| histSolFits | 37637 | 9 | — | 0550-export.js |
| histValueFits | 37649 | 21 | — | 0550-export.js |
| histToolFromFile | 37674 | 15 | — | 0550-export.js |
| exprForm | 37693 | 1 | — | 0550-export.js |
| histKeyExpr | 37694 | 1 | — | 0550-export.js |
| histFromComma | 37696 | 7 | — | 0550-export.js |
| histFromFile | 37707 | 6 | — | 0550-export.js |
| histExprFromFile | 37716 | 4 | — | 0550-export.js |
| histMinute | 37722 | 1 | — | 0550-export.js |
| histFileSame | 37735 | 23 | — | 0550-export.js |
| histAnswerKey | 37761 | 6 | — | 0550-export.js |
| histSameLine | 37770 | 2 | — | 0550-export.js |
| renumberRead | 37776 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37791 | 6 | — | 0550-export.js |
| parseHistoryFile | 37798 | 98 | — | 0550-export.js |
| histCsvKey | 37921 | 1 | — | 0550-export.js |
| readHistoryFile | 37930 | 85 | histPinned | 0550-export.js |
| historyFileText | 38019 | 1 | — | 0550-export.js |
| exportHistory | 38022 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38046 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38051 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38059 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38069 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38075 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38084 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38102 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38132 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38155 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38167 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38178 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38216 | 7 | — | 0570-back-pause.js |
| resetKeys | 38227 | 5 | — | 0570-back-pause.js |
| resetSheet | 38232 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38257 | 12 | — | 0570-back-pause.js |
| undoReady | 38271 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38275 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38277 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38280 | 7 | — | 0570-back-pause.js |
| resetAll | 38287 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38317 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38326 | 23 | — | 0570-back-pause.js |
| defsOf | 38349 | 1 | — | 0570-back-pause.js |
| namesGone | 38351 | 10 | — | 0570-back-pause.js |
| putBackLater | 38364 | 7 | — | 0570-back-pause.js |
| lostSheet | 38373 | 10 | — | 0570-back-pause.js |
| resetUndo | 38383 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38444 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38453 | 4 | — | 0570-back-pause.js |
| plainObj | 38457 | 1 | — | 0570-back-pause.js |
| keptInner | 38459 | 1 | — | 0570-back-pause.js |
| nameOk | 38461 | 1 | — | 0570-back-pause.js |
| textOk | 38462 | 1 | — | 0570-back-pause.js |
| defVarOk | 38463 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38464 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38467 | 2 | — | 0570-back-pause.js |
| backupValue | 38470 | 57 | — | 0570-back-pause.js |
| backupCheck | 38530 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38579 | 4 | — | 0570-back-pause.js |
| utf8Size | 38604 | 10 | — | 0570-back-pause.js |
| megabytes | 38614 | 1 | — | 0570-back-pause.js |
| groupedInt | 38615 | 1 | — | 0570-back-pause.js |
| backupOver | 38617 | 35 | — | 0570-back-pause.js |
| backupData | 38653 | 24 | — | 0570-back-pause.js |
| backupExport | 38677 | 31 | — | 0570-back-pause.js |
| backupSaved | 38709 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38723 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38741 | 13 | — | 0570-back-pause.js |
| backupArrived | 38755 | 7 | — | 0570-back-pause.js |
| backupSheet | 38763 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38793 | 1 | — | 0570-back-pause.js |
| defineEach | 38795 | 13 | — | 0570-back-pause.js |
| backupApply | 38808 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38859 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38860 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38893 | 3 | — | 0580-boot.js |
| activeSkin | 38896 | 1 | — | 0580-boot.js |
| skinFace | 38898 | 6 | — | 0580-boot.js |
| openSettingAt | 38905 | 8 | — | 0580-boot.js |
| openThemes | 38914 | 5 | — | 0580-boot.js |
| closeSkinTip | 38924 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38925 | 21 | skinTip | 0580-boot.js |
| tellBars | 38949 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38959 | 7 | — | 0580-boot.js |
| addKeyHint | 38967 | 4 | — | 0580-boot.js |
| syncKeyHints | 38971 | 6 | — | 0580-boot.js |
| fitKeyHints | 38979 | 13 | — | 0580-boot.js |
| applyTheme | 38993 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39024 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39049 | 19 | — | 0580-boot.js |
| chooseLanguage | 39071 | 5 | — | 0580-boot.js |
| langAutoLabel | 39077 | 5 | — | 0580-boot.js |
| langAutoNote | 39082 | 1 | — | 0580-boot.js |
| setLanguage | 39083 | 25 | — | 0580-boot.js |
| boot | 39132 | 29 | — | 0580-boot.js |
| startupMark | 39166 | 8 | — | 0580-boot.js |
| startEngine | 39174 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
