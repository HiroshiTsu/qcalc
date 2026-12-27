# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,259、ページの関数の一番上の関数 1,804、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24747 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32907 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31925 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26167 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5751 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33826 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24491 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27621 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29728 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14816 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36683 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18199 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26836 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23576 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9723 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20882 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34975 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22569 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21654 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18422 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12238 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23368 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31518 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28050 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18986 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34671 | 146 | tools | 0480-tools-1.js |
| revShells | 17678 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17942 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5054 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15520 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12408 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1886 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2881 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1708 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11465 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1893 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2386 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28231 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8838 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2848 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28344 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31797 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1890 | 57 | 2 | keepLine, releaseKept |
| histSel | 1868 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1895 | 8 | 2 | liveCell, liveCellOff |
| page | 2177 | 8 | 2 | setPage, settingsChanged |
| sugData | 13558 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1870 | 5 | 2 | memAdd, memOp |
| backupTip | 38880 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1868 | 4 | 2 | closeNews, showNews |
| fromBand | 1896 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5673 | 4 | 2 | commit, commitWork |
| stopping | 5673 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38945 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1868 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1895 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1966 | 2 | 2 | autoFold, foldKeys |
| refitT | 864 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 948 | 1 | 2 | openSettings, saveSettings |
| livePending | 1894 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3601 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5673 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12897 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13558 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37574 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38188 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29144 | 4 | 1 | digitsMark |
| histReveal | 1899 | 3 | 1 | revealHistLine |
| pinch | 2026 | 3 | 1 | bindPinch |
| engineName | 37088 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1894 | 2 | 1 | showPreview |
| progEl | 2558 | 2 | 1 | progBand |
| rpnEl | 2758 | 2 | 1 | rpnPaint |
| previewTimer | 3601 | 2 | 1 | exprChanged |
| busyTimer | 5673 | 2 | 1 | commitWork |
| flashTimer | 6044 | 2 | 1 | flashRecorded |
| iRad | 15931 | 2 | 1 | computeCurveSolid |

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
| typedAgain | 4026 | 5 | — | 0090-elements-2.js |
| copyResultText | 4031 | 5 | — | 0090-elements-2.js |
| latexOf | 4039 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4073 | 20 | — | 0090-elements-2.js |
| ungroupText | 4095 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4101 | 4 | — | 0090-elements-2.js |
| resultText | 4105 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4116 | 40 | — | 0090-elements-2.js |
| supText | 4169 | 1 | — | 0090-elements-2.js |
| topApprox | 4171 | 13 | — | 0090-elements-2.js |
| answerWords | 4187 | 6 | — | 0090-elements-2.js |
| resultLines | 4194 | 7 | — | 0090-elements-2.js |
| hasUnits | 4202 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4208 | 7 | — | 0090-elements-2.js |
| numberNodes | 4218 | 41 | — | 0090-elements-2.js |
| plainInto | 4260 | 14 | — | 0090-elements-2.js |
| groupText | 4280 | 14 | — | 0090-elements-2.js |
| mathWords | 4298 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4362 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4393 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4430 | 7 | — | 0090-elements-2.js |
| showResult | 4437 | 20 | — | 0090-elements-2.js |
| showReply | 4457 | 1 | — | 0090-elements-2.js |
| fitLines | 4460 | 34 | — | 0090-elements-2.js |
| isMathWord | 4497 | 1 | — | 0090-elements-2.js |
| mathResult | 4500 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4711 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4712 | 6 | — | 0090-elements-2.js |
| argName | 4798 | 8 | — | 0090-elements-2.js |
| argNames | 4806 | 1 | — | 0090-elements-2.js |
| kindText | 4807 | 7 | — | 0090-elements-2.js |
| localMessage | 4816 | 16 | — | 0090-elements-2.js |
| sayable | 4840 | 1 | — | 0090-elements-2.js |
| POLE | 4841 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4842 | 1 | — | 0090-elements-2.js |
| typedCall | 4844 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4848 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4859 | 1 | — | 0100-giac-1.js |
| casKind | 4863 | 4 | — | 0100-giac-1.js |
| lateReply | 4867 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4869 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4882 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4883 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4893 | 7 | — | 0100-giac-1.js |
| casHint | 4901 | 13 | — | 0100-giac-1.js |
| casLoad | 4917 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4921 | 9 | — | 0100-giac-1.js |
| casFailText | 4932 | 1 | — | 0100-giac-1.js |
| casPlain | 4939 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4940 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4945 | 6 | — | 0100-giac-1.js |
| casChecks | 4954 | 1 | — | 0100-giac-1.js |
| casSame | 4955 | 1 | — | 0100-giac-1.js |
| casClose | 4955 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4956 | 1 | — | 0100-giac-1.js |
| casCheck | 4956 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4963 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4993 | 21 | — | 0100-giac-1.js |
| casAngled | 5019 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5025 | 16 | — | 0100-giac-1.js |
| casSigned | 5044 | 9 | — | 0100-giac-1.js |
| casTry | 5054 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5202 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5225 | 64 | — | 0100-giac-1.js |
| whyNone | 5290 | 6 | — | 0100-giac-1.js |
| topArgs | 5297 | 10 | — | 0100-giac-1.js |
| orderNote | 5309 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5312 | 1 | — | 0100-giac-1.js |
| engineForm | 5313 | 1 | — | 0100-giac-1.js |
| exactAgain | 5324 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5335 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5373 | 15 | — | 0100-giac-1.js |
| quantityName | 5388 | 1 | — | 0100-giac-1.js |
| dimText | 5390 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5402 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5412 | 11 | — | 0100-giac-1.js |
| targetOf | 5424 | 19 | — | 0100-giac-1.js |
| dimSum | 5444 | 1 | — | 0100-giac-1.js |
| powersOf | 5445 | 1 | — | 0100-giac-1.js |
| sourceOf | 5447 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5466 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5467 | 1 | — | 0100-giac-1.js |
| otherKind | 5468 | 1 | — | 0100-giac-1.js |
| nearKind | 5471 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5523 | 25 | — | 0100-giac-1.js |
| showPreview | 5556 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5568 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5569 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5570 | 39 | — | 0100-giac-1.js |
| inchHint | 5612 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5626 | 1 | — | 0100-giac-1.js |
| symbolNote | 5629 | 21 | — | 0100-giac-1.js |
| inNote | 5651 | 4 | — | 0100-giac-1.js |
| inchNote | 5655 | 10 | — | 0100-giac-1.js |
| cutMessage | 5666 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5688 | 1 | — | 0100-giac-1.js |
| fieldStep | 5689 | 1 | — | 0100-giac-1.js |
| later | 5690 | 1 | — | 0100-giac-1.js |
| waits | 5691 | 1 | — | 0100-giac-1.js |
| commit | 5712 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5731 | 5 | — | 0100-giac-1.js |
| unanswered | 5738 | 7 | — | 0100-giac-1.js |
| exactCame | 5748 | 3 | — | 0100-giac-1.js |
| commitWork | 5751 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6036 | 1 | — | 0100-giac-1.js |
| keptStale | 6037 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6041 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6045 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6055 | 12 | — | 0100-giac-1.js |
| keepLine | 6067 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6108 | 20 | — | 0100-giac-1.js |
| releaseKept | 6130 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6162 | 1 | — | 0100-giac-1.js |
| keptCut | 6169 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6220 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6245 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6278 | 16 | — | 0100-giac-1.js |
| definitionKept | 6296 | 23 | — | 0100-giac-1.js |
| definitionMade | 6319 | 11 | — | 0100-giac-1.js |
| setInput | 6330 | 12 | — | 0100-giac-1.js |
| hasAns | 6348 | 1 | — | 0110-giac-2.js |
| ansResolved | 6349 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6370 | 7 | — | 0110-giac-2.js |
| announce | 6402 | 7 | — | 0110-giac-2.js |
| formBoxes | 6435 | 1 | — | 0110-giac-2.js |
| cfRow | 6437 | 1 | — | 0110-giac-2.js |
| cfCol | 6438 | 1 | — | 0110-giac-2.js |
| cfOp | 6439 | 1 | — | 0110-giac-2.js |
| cfBig | 6440 | 1 | — | 0110-giac-2.js |
| cfT | 6441 | 1 | — | 0110-giac-2.js |
| cfLbl | 6442 | 1 | — | 0110-giac-2.js |
| textWidth | 6542 | 1 | — | 0110-giac-2.js |
| cfTeX | 6544 | 1 | — | 0110-giac-2.js |
| renderTeX | 6545 | 4 | — | 0110-giac-2.js |
| scanBox | 6553 | 11 | — | 0110-giac-2.js |
| boxText | 6565 | 5 | — | 0110-giac-2.js |
| asUnknown | 6573 | 5 | — | 0110-giac-2.js |
| formUnknown | 6581 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6583 | 9 | — | 0110-giac-2.js |
| formVar | 6593 | 5 | — | 0110-giac-2.js |
| formValue | 6598 | 10 | — | 0110-giac-2.js |
| eqNames | 6609 | 4 | — | 0110-giac-2.js |
| countEq | 6613 | 1 | — | 0110-giac-2.js |
| formProblems | 6615 | 36 | — | 0110-giac-2.js |
| formMissing | 6652 | 9 | — | 0110-giac-2.js |
| openForm | 6662 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6785 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6847 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6871 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6921 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6925 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6960 | 7 | — | 0110-giac-2.js |
| showCellPos | 6967 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6972 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7001 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7011 | 1 | — | 0110-giac-2.js |
| buildEquations | 7012 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7046 | 2 | — | 0110-giac-2.js |
| removeEquation | 7048 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7059 | 6 | — | 0110-giac-2.js |
| eqSide | 7066 | 5 | — | 0110-giac-2.js |
| solveExpr | 7071 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7085 | 4 | — | 0110-giac-2.js |
| closeForm | 7089 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7101 | 4 | — | 0110-giac-2.js |
| focusBox | 7108 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7117 | 11 | — | 0110-giac-2.js |
| formEnter | 7131 | 17 | — | 0110-giac-2.js |
| formChanged | 7148 | 68 | — | 0110-giac-2.js |
| revealResult | 7220 | 14 | — | 0110-giac-2.js |
| formInsert | 7235 | 17 | — | 0110-giac-2.js |
| formCalculate | 7252 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7285 | 8 | — | 0110-giac-2.js |
| formRestore | 7293 | 8 | — | 0110-giac-2.js |
| formRemember | 7302 | 19 | — | 0110-giac-2.js |
| keepDraft | 7324 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7329 | 5 | — | 0110-giac-2.js |
| formStep | 7335 | 14 | — | 0110-giac-2.js |
| formClear | 7349 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7360 | 23 | — | 0110-giac-2.js |
| matrixCells | 7384 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7394 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7407 | 8 | — | 0110-giac-2.js |
| tableIn | 7424 | 18 | — | 0110-giac-2.js |
| splitRow | 7442 | 1 | — | 0110-giac-2.js |
| pasteValue | 7458 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7466 | 10 | — | 0110-giac-2.js |
| pastedValues | 7477 | 7 | — | 0110-giac-2.js |
| pastedCells | 7485 | 8 | — | 0110-giac-2.js |
| pasteText | 7495 | 6 | — | 0110-giac-2.js |
| clipApi | 7504 | 1 | — | 0110-giac-2.js |
| clipShow | 7507 | 4 | — | 0110-giac-2.js |
| clipLook | 7511 | 8 | — | 0110-giac-2.js |
| clipPaste | 7519 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7532 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7601 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7610 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7639 | 27 | — | 0110-giac-2.js |
| parseBlock | 7667 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7681 | 21 | — | 0110-giac-2.js |
| formPaste | 7702 | 28 | — | 0110-giac-2.js |
| splitTop | 7732 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7743 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7786 | 9 | — | 0110-giac-2.js |
| hasX | 7801 | 1 | — | 0110-giac-2.js |
| r6 | 7802 | 1 | — | 0110-giac-2.js |
| eqVars | 7803 | 4 | — | 0110-giac-2.js |
| formGraphable | 7807 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7827 | 12 | — | 0110-giac-2.js |
| around | 7839 | 1 | — | 0110-giac-2.js |
| pairText | 7841 | 1 | — | 0110-giac-2.js |
| formGraph | 7842 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7926 | 11 | — | 0120-giac-3.js |
| plotSystem | 7938 | 15 | — | 0120-giac-3.js |
| matrixRows | 7964 | 15 | — | 0120-giac-3.js |
| graphRoute | 7979 | 39 | — | 0120-giac-3.js |
| graphOf | 8018 | 23 | — | 0120-giac-3.js |
| graphLabel | 8042 | 2 | — | 0120-giac-3.js |
| plottable | 8049 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8058 | 1 | — | 0120-giac-3.js |
| beforeClose | 8060 | 4 | — | 0120-giac-3.js |
| selectBox | 8066 | 17 | — | 0120-giac-3.js |
| firstPart | 8085 | 1 | — | 0120-giac-3.js |
| referenceParts | 8099 | 1 | — | 0120-giac-3.js |
| referenceText | 8100 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8101 | 1 | — | 0120-giac-3.js |
| lineRefs | 8103 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8104 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8131 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8153 | 1 | — | 0120-giac-3.js |
| asValue | 8156 | 1 | — | 0120-giac-3.js |
| refsPut | 8158 | 23 | — | 0120-giac-3.js |
| putAns | 8187 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8198 | 1 | — | 0120-giac-3.js |
| isOwnName | 8209 | 1 | — | 0120-giac-3.js |
| ansApart | 8210 | 1 | — | 0120-giac-3.js |
| ansFixed | 8211 | 12 | — | 0120-giac-3.js |
| ansNot | 8223 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8237 | 1 | — | 0120-giac-3.js |
| hasConstant | 8270 | 4 | — | 0120-giac-3.js |
| rowValue | 8275 | 9 | — | 0120-giac-3.js |
| insertText | 8288 | 1 | — | 0120-giac-3.js |
| wrapValue | 8289 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8292 | 7 | — | 0120-giac-3.js |
| roundHowText | 8300 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8306 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8312 | 1 | — | 0120-giac-3.js |
| sureZeros | 8317 | 5 | — | 0120-giac-3.js |
| farFrom | 8323 | 8 | — | 0120-giac-3.js |
| halfUlp | 8332 | 1 | — | 0120-giac-3.js |
| keptValue | 8340 | 10 | — | 0120-giac-3.js |
| applyUnc | 8352 | 1 | — | 0120-giac-3.js |
| settlePM | 8357 | 1 | — | 0120-giac-3.js |
| settleUnc | 8362 | 23 | — | 0120-giac-3.js |
| pmRight | 8402 | 1 | — | 0120-giac-3.js |
| lossKind | 8403 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8418 | 1 | — | 0120-giac-3.js |
| lossFound | 8422 | 18 | — | 0120-giac-3.js |
| settleLoss | 8442 | 35 | — | 0120-giac-3.js |
| lossPreview | 8479 | 6 | — | 0120-giac-3.js |
| decParts | 8487 | 1 | — | 0120-giac-3.js |
| sigDigits | 8489 | 1 | — | 0120-giac-3.js |
| roundSig | 8491 | 1 | — | 0120-giac-3.js |
| decAgree | 8493 | 1 | — | 0120-giac-3.js |
| curPrecision | 8495 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8499 | 1 | — | 0120-giac-3.js |
| ansBack | 8515 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8533 | 1 | — | 0120-giac-3.js |
| bigGet | 8539 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8542 | 1 | — | 0120-giac-3.js |
| bigTried | 8543 | 1 | — | 0120-giac-3.js |
| hpGet | 8544 | 1 | — | 0120-giac-3.js |
| selUnc | 8548 | 5 | — | 0120-giac-3.js |
| lineUsable | 8554 | 1 | — | 0120-giac-3.js |
| refApprox | 8556 | 7 | — | 0120-giac-3.js |
| refineRefs | 8567 | 36 | — | 0120-giac-3.js |
| askExact | 8613 | 8 | — | 0120-giac-3.js |
| askValue | 8621 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8637 | 23 | — | 0120-giac-3.js |
| knowSure | 8662 | 26 | — | 0120-giac-3.js |
| sureRefs | 8689 | 6 | — | 0120-giac-3.js |
| lineAgain | 8700 | 1 | — | 0120-giac-3.js |
| ungrouped | 8701 | 1 | — | 0120-giac-3.js |
| bigExact | 8702 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8743 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8755 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8761 | 4 | — | 0120-giac-3.js |
| insertResult | 8766 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8805 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8814 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8816 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8822 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8823 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8831 | 1 | — | 0120-giac-3.js |
| renderHistory | 8839 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8878 | 4 | — | 0120-giac-3.js |
| drawOlder | 8882 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8897 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8901 | 12 | — | 0120-giac-3.js |
| historyItem | 8914 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8977 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9003 | 16 | — | 0120-giac-3.js |
| oneItems | 9026 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9027 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9028 | 11 | — | 0120-giac-3.js |
| oneLines | 9039 | 14 | — | 0120-giac-3.js |
| edgeFade | 9055 | 6 | — | 0120-giac-3.js |
| fadeSel | 9065 | 1 | — | 0120-giac-3.js |
| fadesIn | 9066 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9079 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9091 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9122 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9174 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9175 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9183 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9218 | 1 | — | 0120-giac-3.js |
| historyMenu | 9219 | 93 | — | 0120-giac-3.js |
| functionOfX | 9315 | 8 | — | 0120-giac-3.js |
| outerParens | 9324 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9343 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9402 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9412 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9422 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9435 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9440 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9452 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9454 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9467 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9470 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9490 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9496 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9497 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9504 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9534 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9535 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9539 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9557 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9675 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9723 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9914 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9976 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10011 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10032 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11146 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11160 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11163 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11169 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11170 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11187 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11191 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11192 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11204 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11214 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11276 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11316 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11449 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11491 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11498 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11499 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11511 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11512 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11513 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11514 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11520 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11546 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11560 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11567 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11583 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11652 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11694 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11703 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11712 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11721 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11731 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11747 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11755 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11761 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11777 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11782 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11794 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11795 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11797 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11800 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11806 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11819 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11820 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11822 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11829 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11847 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11858 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11863 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11884 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11894 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11904 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11911 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11919 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11920 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11969 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11973 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11983 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12032 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12050 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12051 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12052 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12053 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12056 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12061 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12068 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12071 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12084 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12086 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12097 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12105 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12133 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12135 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12149 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12165 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12199 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12213 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12220 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12221 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12233 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12238 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12400 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12410 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12428 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12437 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12458 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12464 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12485 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12491 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12501 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12516 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12548 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12553 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12592 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12622 | 4 | — | 0150-a-line-of-the.js |
| layers | 12626 | 17 | — | 0150-a-line-of-the.js |
| panel | 12645 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12690 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12765 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12773 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12790 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12841 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12871 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12898 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12903 | 14 | — | 0160-examples.js |
| runStarter | 12917 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12927 | 1 | — | 0160-examples.js |
| useExample | 13069 | 4 | — | 0160-examples.js |
| openExamples | 13073 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13109 | 8 | — | 0170-catalogs.js |
| readCatalog | 13124 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13179 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13187 | 7 | — | 0170-catalogs.js |
| catName | 13235 | 1 | — | 0170-catalogs.js |
| openCatalog | 13397 | 68 | — | 0170-catalogs.js |
| localName | 13470 | 8 | — | 0170-catalogs.js |
| catalogRow | 13478 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13518 | 6 | — | 0170-catalogs.js |
| argSep | 13526 | 1 | — | 0170-catalogs.js |
| syntaxText | 13527 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13538 | 4 | — | 0170-catalogs.js |
| useItem | 13542 | 5 | — | 0170-catalogs.js |
| unitText | 13585 | 5 | — | 0170-catalogs.js |
| loadSugData | 13590 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13597 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13625 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13641 | 15 | — | 0170-catalogs.js |
| unitsIn | 13658 | 14 | — | 0170-catalogs.js |
| unitNote | 13672 | 1 | — | 0170-catalogs.js |
| conversionChips | 13710 | 13 | — | 0170-catalogs.js |
| nameChips | 13725 | 40 | — | 0170-catalogs.js |
| unitCategory | 13766 | 4 | — | 0170-catalogs.js |
| showSuggest | 13770 | 11 | — | 0170-catalogs.js |
| applySuggest | 13782 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13809 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13851 | 62 | — | 0170-catalogs.js |
| argContext | 13919 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13937 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13974 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14006 | 1 | — | 0180-plot.js |
| topParts | 14008 | 12 | — | 0180-plot.js |
| topEquals | 14021 | 9 | — | 0180-plot.js |
| polarText | 14031 | 1 | — | 0180-plot.js |
| lineItems | 14033 | 28 | — | 0180-plot.js |
| equal2dKey | 14065 | 1 | — | 0180-plot.js |
| equal2dFor | 14066 | 9 | — | 0180-plot.js |
| plotItems | 14075 | 7 | — | 0180-plot.js |
| itemDefines | 14085 | 1 | — | 0180-plot.js |
| boxKind | 14100 | 1 | — | 0180-plot.js |
| tRange | 14102 | 1 | — | 0180-plot.js |
| sampleCurve | 14104 | 28 | — | 0180-plot.js |
| marchCells | 14134 | 48 | — | 0180-plot.js |
| gridAxis | 14182 | 1 | — | 0180-plot.js |
| computeImplicit | 14184 | 50 | — | 0180-plot.js |
| implicitWindow | 14235 | 8 | — | 0180-plot.js |
| shownExpr | 14246 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14258 | 1 | — | 0190-sliders.js |
| fkLetters | 14261 | 4 | — | 0190-sliders.js |
| sliderLetters | 14265 | 10 | — | 0190-sliders.js |
| withSliders | 14276 | 4 | — | 0190-sliders.js |
| sliderOf | 14283 | 9 | — | 0190-sliders.js |
| sliderSet | 14292 | 5 | — | 0190-sliders.js |
| sliderValues | 14297 | 5 | — | 0190-sliders.js |
| sliderShown | 14302 | 1 | — | 0190-sliders.js |
| sliderBox | 14305 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14433 | 22 | — | 0190-sliders.js |
| sliderGif | 14457 | 39 | — | 0190-sliders.js |
| frameWithBand | 14497 | 12 | — | 0190-sliders.js |
| closedCurve | 14511 | 6 | — | 0190-sliders.js |
| selfCrossings | 14523 | 35 | — | 0190-sliders.js |
| crossesItself | 14558 | 40 | — | 0190-sliders.js |
| polarCover | 14607 | 42 | — | 0190-sliders.js |
| overlapShare | 14649 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14689 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14720 | 1 | — | 0190-sliders.js |
| curveValue | 14721 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14742 | 23 | — | 0190-sliders.js |
| computeCurves | 14765 | 12 | — | 0190-sliders.js |
| curvesBox | 14778 | 8 | — | 0190-sliders.js |
| drawCurves | 14786 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14806 | 10 | — | 0190-sliders.js |
| openPlot | 14816 | 213 | — | 0190-sliders.js |
| openPlotWith | 15037 | 30 | — | 0190-sliders.js |
| askEngine | 15072 | 4 | — | 0190-sliders.js |
| askNumber | 15081 | 4 | — | 0190-sliders.js |
| askText | 15087 | 1 | — | 0190-sliders.js |
| withoutC | 15091 | 8 | — | 0190-sliders.js |
| applyPending | 15100 | 45 | — | 0190-sliders.js |
| compute | 15145 | 98 | — | 0190-sliders.js |
| autoView | 15243 | 50 | — | 0190-sliders.js |
| ctlRoom | 15294 | 4 | — | 0190-sliders.js |
| withoutRoom | 15299 | 5 | — | 0190-sliders.js |
| gifRoom | 15305 | 5 | — | 0190-sliders.js |
| niceStep | 15310 | 6 | — | 0190-sliders.js |
| fmt | 15317 | 7 | — | 0190-sliders.js |
| gridValues | 15326 | 8 | — | 0190-sliders.js |
| viewOk | 15335 | 4 | — | 0190-sliders.js |
| draw | 15339 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15450 | 27 | — | 0190-sliders.js |
| shortValue | 15479 | 10 | — | 0190-sliders.js |
| zoom | 15489 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15520 | 134 | — | 0190-sliders.js |
| showPoint | 15654 | 22 | — | 0190-sliders.js |
| setItems | 15677 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15709 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15757 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15758 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15763 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15779 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15783 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15784 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15799 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15828 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15842 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15867 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15929 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15934 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15937 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15941 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15953 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15967 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15973 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15982 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16008 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16026 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16050 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16062 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16071 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16074 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16076 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16084 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16104 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16127 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16135 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16137 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16151 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16177 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16179 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16185 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16200 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16208 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16210 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16230 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16253 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16259 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16266 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16288 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16319 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16325 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16335 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16367 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16387 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16389 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16399 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16417 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16425 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16432 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16449 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16461 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16474 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16476 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16481 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16487 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16488 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16490 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16491 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16498 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16508 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16516 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16568 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16589 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16594 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16602 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16617 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16649 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16718 | 65 | — | 0230-area.js |
| syncAreaBox | 16784 | 8 | — | 0230-area.js |
| setAreaOpen | 16794 | 11 | — | 0230-area.js |
| revToggled | 16807 | 11 | — | 0230-area.js |
| revFailed | 16826 | 6 | — | 0230-area.js |
| revLit | 16832 | 1 | — | 0230-area.js |
| revTo3d | 16833 | 25 | — | 0230-area.js |
| revHint | 16860 | 13 | — | 0230-area.js |
| revReady | 16875 | 7 | — | 0230-area.js |
| buildShapes | 16886 | 27 | — | 0230-area.js |
| buildShapes2d | 16913 | 1 | — | 0230-area.js |
| drawShape2d | 16916 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16928 | 23 | — | 0230-area.js |
| areaG | 16951 | 1 | — | 0230-area.js |
| areaTyped | 16955 | 1 | — | 0230-area.js |
| areaPairChanged | 16956 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17028 | 16 | — | 0230-area.js |
| findCrossings | 17048 | 44 | — | 0230-area.js |
| crossingsOver | 17095 | 12 | — | 0230-area.js |
| short | 17108 | 1 | — | 0230-area.js |
| splitRoots | 17110 | 8 | — | 0230-area.js |
| computeArea | 17121 | 12 | — | 0230-area.js |
| areaNotDrawn | 17134 | 10 | — | 0230-area.js |
| areaKey | 17145 | 4 | — | 0230-area.js |
| showAreaMode | 17149 | 7 | — | 0230-area.js |
| setAreaMode | 17156 | 11 | — | 0230-area.js |
| revealArea | 17168 | 9 | — | 0230-area.js |
| computeAreaOnly | 17178 | 95 | — | 0230-area.js |
| seriesY | 17275 | 11 | — | 0230-area.js |
| drawArea | 17286 | 88 | — | 0230-area.js |
| fmtK | 17375 | 5 | — | 0230-area.js |
| revState | 17381 | 4 | — | 0230-area.js |
| revUndoable | 17385 | 12 | — | 0230-area.js |
| revRestore | 17397 | 7 | — | 0230-area.js |
| revOpen | 17405 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17424 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17425 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17427 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17432 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17444 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17447 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17460 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17475 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17524 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17531 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17538 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17549 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17572 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17593 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17607 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17617 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17621 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17676 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17678 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17824 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17851 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17942 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18088 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18120 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18133 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18149 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18150 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18152 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18164 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18177 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18184 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18188 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18199 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18405 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18422 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18588 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18606 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18609 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18633 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18653 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18660 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18685 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18698 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18764 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18877 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18912 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18925 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18955 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18977 | 1 | — | 0260-volume.js |
| shapeTo3d | 18979 | 7 | — | 0260-volume.js |
| buildVolume3d | 18986 | 146 | — | 0260-volume.js |
| volumeAuto | 19134 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19146 | 7 | — | 0260-volume.js |
| drawSphere | 19155 | 26 | — | 0260-volume.js |
| clearVolume | 19182 | 8 | — | 0260-volume.js |
| setVolumeShade | 19192 | 15 | — | 0260-volume.js |
| solidNow | 19215 | 7 | — | 0260-volume.js |
| showSolidValues | 19222 | 17 | — | 0260-volume.js |
| solidRefresh | 19240 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19245 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19252 | 30 | — | 0260-volume.js |
| volumeSetup | 19283 | 10 | — | 0260-volume.js |
| realRegion | 19303 | 10 | — | 0260-volume.js |
| findRealRegion | 19313 | 58 | — | 0260-volume.js |
| signChanges | 19372 | 9 | — | 0260-volume.js |
| polar | 19381 | 1 | — | 0260-volume.js |
| regionExpr | 19384 | 6 | — | 0260-volume.js |
| regionNumeric | 19392 | 10 | — | 0260-volume.js |
| regionDigits | 19403 | 1 | — | 0260-volume.js |
| regionExact | 19409 | 1 | — | 0260-volume.js |
| regionIntegral | 19412 | 8 | — | 0260-volume.js |
| aboutValue | 19421 | 1 | — | 0260-volume.js |
| computeVolume | 19424 | 32 | — | 0260-volume.js |
| encOffer | 19459 | 9 | — | 0260-volume.js |
| computeSurface | 19470 | 71 | — | 0260-volume.js |
| encD | 19564 | 1 | — | 0260-volume.js |
| encGrid | 19566 | 5 | — | 0260-volume.js |
| encParts | 19572 | 22 | — | 0260-volume.js |
| encEdge | 19596 | 14 | — | 0260-volume.js |
| nearSimples | 19611 | 12 | — | 0260-volume.js |
| nearSimple | 19623 | 1 | — | 0260-volume.js |
| shiftSq | 19625 | 1 | — | 0260-volume.js |
| encValues | 19627 | 1 | — | 0260-volume.js |
| encRound | 19629 | 39 | — | 0260-volume.js |
| encRect | 19670 | 33 | — | 0260-volume.js |
| encSum | 19705 | 28 | — | 0260-volume.js |
| encNumeric | 19735 | 6 | — | 0260-volume.js |
| encText | 19742 | 12 | — | 0260-volume.js |
| encExpr | 19756 | 13 | — | 0260-volume.js |
| encIntegral | 19771 | 20 | — | 0260-volume.js |
| encRegion | 19794 | 34 | — | 0260-volume.js |
| computeEnclosed | 19829 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19919 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19920 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19933 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19945 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19966 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19968 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20068 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20141 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20158 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20158 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20160 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20168 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20183 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20191 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20197 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20232 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20242 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20254 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20338 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20344 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20353 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20432 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20434 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20443 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20468 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20499 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20565 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20585 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20598 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20609 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20610 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20616 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20674 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20675 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20675 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20676 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20677 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20678 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20679 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20716 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20730 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20731 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20737 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20761 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20770 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20805 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20812 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20815 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20822 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20840 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20847 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20875 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20881 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20882 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21072 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21085 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21135 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21143 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21159 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21193 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21211 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21212 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21219 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21225 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21237 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21242 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21257 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21276 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21297 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21347 | 10 | — | 0290-3d-plot-1.js |
| labText | 21358 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21361 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21362 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21373 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21388 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21393 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21412 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21427 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21456 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21458 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21460 | 1 | — | 0290-3d-plot-1.js |
| digits | 21462 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21472 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21476 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21483 | 29 | — | 0290-3d-plot-1.js |
| digText | 21513 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21522 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21524 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21526 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21530 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21542 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21622 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21631 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21647 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21654 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21827 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21854 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21883 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21904 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21916 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21929 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21942 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22000 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22003 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22032 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22110 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22141 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22182 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22227 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22234 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22240 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22249 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22254 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22260 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22261 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22262 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22266 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22267 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22268 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22276 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22328 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22352 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22409 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22439 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22472 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22496 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22503 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22562 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22569 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22780 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22799 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22842 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22845 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22846 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22848 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22852 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22858 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22973 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23022 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23042 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23177 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23190 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23247 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23368 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23533 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23576 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23777 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23798 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23800 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23811 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23830 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23861 | 1 | — | 0310-3d-plot-3.js |
| pp | 23863 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23866 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23873 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23883 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23890 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23928 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23968 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23976 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23983 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24013 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24015 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24022 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24039 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24053 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24128 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24243 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24313 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24342 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24395 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24420 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24479 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24491 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24743 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24747 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25534 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25547 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25568 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25599 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25819 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25820 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25822 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25831 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25832 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25834 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25837 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25838 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25844 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25855 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25856 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25869 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25902 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25916 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25936 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25959 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25983 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26003 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26020 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26025 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26031 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26045 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26046 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26063 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26089 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26103 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26127 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26140 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26167 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26710 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26716 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26720 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26721 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26722 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26728 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26747 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26805 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26809 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26815 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26823 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26836 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27041 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27098 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27101 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27104 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27105 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27106 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27132 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27139 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27151 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27160 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27180 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27203 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27209 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27213 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27232 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27270 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27314 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27348 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27350 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27351 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27357 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27359 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27371 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27384 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27396 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27407 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27426 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27439 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27461 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27468 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27480 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27485 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27530 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27558 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27573 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27621 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27869 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27894 | 14 | — | 0380-user-definitions.js |
| noteNames | 27909 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27928 | 8 | — | 0380-user-definitions.js |
| noArgument | 27937 | 1 | — | 0380-user-definitions.js |
| savedForm | 27939 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27944 | 30 | — | 0380-user-definitions.js |
| renameDef | 27978 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27989 | 5 | — | 0380-user-definitions.js |
| defsNow | 28027 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28033 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28049 | 1 | — | 0380-user-definitions.js |
| openDefs | 28050 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28205 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28213 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28232 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28260 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28270 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28271 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28280 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28291 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28301 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28345 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28366 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28378 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28391 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28404 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28405 | 28 | — | 0400-history-search-selection.js |
| selKey | 28438 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28439 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28463 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28488 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28496 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28525 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28533 | 12 | — | 0400-history-search-selection.js |
| selMore | 28545 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28618 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28623 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28635 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28636 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28652 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28661 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28691 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28705 | 7 | — | 0410-memory-keys.js |
| showMemory | 28712 | 10 | — | 0410-memory-keys.js |
| memOp | 28728 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28747 | 1 | — | 0410-memory-keys.js |
| memRecall | 28756 | 3 | — | 0410-memory-keys.js |
| memAdd | 28761 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28831 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28845 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28862 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28867 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28884 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28894 | 5 | — | 0420-what-is-new.js |
| CARDS | 28901 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28909 | 5 | — | 0420-what-is-new.js |
| closeNews | 28916 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28917 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28961 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28984 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28985 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28988 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28999 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29001 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29029 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29035 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29043 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29048 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29057 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29107 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29109 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29125 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29135 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29145 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29153 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29155 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29176 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29198 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29216 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29225 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29242 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29245 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29251 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29260 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29270 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29281 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29306 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29310 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29317 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29338 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29339 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29353 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29359 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29365 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29380 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29484 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29491 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29519 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29525 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29534 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29541 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29548 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29554 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29559 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29564 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29565 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29566 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29575 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29580 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29591 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29598 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29622 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29625 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29642 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29673 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29683 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29688 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29691 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29694 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29698 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29709 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29728 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29950 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29967 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29969 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29977 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29981 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29988 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29997 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30004 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30011 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30034 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30035 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30039 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30051 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30065 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30127 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30160 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30247 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30260 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30297 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30299 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30301 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30304 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30311 | 1 | — | 0440-everyday-calculations.js |
| grown | 30314 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30316 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30395 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30397 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30436 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30443 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30445 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30461 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30462 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30463 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30467 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30480 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30484 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30485 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30489 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30548 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30558 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30568 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30666 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30740 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30789 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30866 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30910 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30920 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30980 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30987 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30989 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31010 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31011 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31017 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31063 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31078 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31082 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31088 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31094 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31141 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31157 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31159 | 5 | — | 0460-statistics-1.js |
| statNum | 31165 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31180 | 5 | — | 0460-statistics-1.js |
| statVal | 31189 | 4 | — | 0460-statistics-1.js |
| statPlain | 31201 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31212 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31224 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31236 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31249 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31256 | 4 | — | 0460-statistics-1.js |
| statMedian | 31266 | 1 | — | 0460-statistics-1.js |
| statSum | 31270 | 5 | — | 0460-statistics-1.js |
| statOne | 31276 | 17 | — | 0460-statistics-1.js |
| allSame | 31296 | 1 | — | 0460-statistics-1.js |
| statLine | 31299 | 17 | — | 0460-statistics-1.js |
| statR2 | 31318 | 10 | — | 0460-statistics-1.js |
| statModels | 31329 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31446 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31460 | 1 | — | 0460-statistics-1.js |
| notePut | 31461 | 1 | — | 0460-statistics-1.js |
| noteSum | 31462 | 1 | — | 0460-statistics-1.js |
| cellPut | 31465 | 1 | — | 0460-statistics-1.js |
| cellSum | 31466 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31467 | 21 | — | 0460-statistics-1.js |
| slipKey | 31516 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31518 | 155 | — | 0460-statistics-1.js |
| importDecode | 31690 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31708 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31729 | 7 | — | 0460-statistics-1.js |
| importParse | 31737 | 33 | — | 0460-statistics-1.js |
| importFailText | 31770 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31784 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31799 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31875 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31899 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31905 | 2 | — | 0460-statistics-1.js |
| noteWord | 31909 | 1 | — | 0460-statistics-1.js |
| noteUses | 31911 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31925 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32615 | 9 | — | 0470-statistics-2.js |
| DISTS | 32625 | 7 | — | 0470-statistics-2.js |
| distCheck | 32634 | 7 | — | 0470-statistics-2.js |
| distPdf | 32642 | 14 | — | 0470-statistics-2.js |
| distMoments | 32677 | 7 | — | 0470-statistics-2.js |
| distRange | 32684 | 8 | — | 0470-statistics-2.js |
| distExpr | 32698 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32713 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32733 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32776 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32804 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32820 | 8 | — | 0470-statistics-2.js |
| tickNum | 32828 | 1 | — | 0470-statistics-2.js |
| binStep | 32832 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32843 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32845 | 1 | — | 0470-statistics-2.js |
| statsNow | 32851 | 1 | — | 0470-statistics-2.js |
| statsWith | 32858 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32870 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32893 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32907 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33661 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33667 | 5 | — | 0470-statistics-2.js |
| unitKind | 33682 | 1 | — | 0470-statistics-2.js |
| convUnits | 33685 | 1 | — | 0470-statistics-2.js |
| unitShort | 33687 | 1 | — | 0470-statistics-2.js |
| unitName | 33689 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33691 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33692 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33694 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33696 | 4 | — | 0470-statistics-2.js |
| plainText | 33706 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33708 | 6 | — | 0470-statistics-2.js |
| currencySign | 33715 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33722 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33728 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33730 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33733 | 1 | — | 0470-statistics-2.js |
| unitParts | 33735 | 12 | — | 0470-statistics-2.js |
| unitWords | 33748 | 1 | — | 0470-statistics-2.js |
| unitFind | 33750 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33772 | 33 | — | 0470-statistics-2.js |
| openConverter | 33807 | 5 | — | 0470-statistics-2.js |
| convertPane | 33819 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33826 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34290 | 1 | — | 0480-tools-1.js |
| toolMatches | 34291 | 6 | — | 0480-tools-1.js |
| toolTexts | 34302 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34315 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34324 | 4 | — | 0480-tools-1.js |
| toolMoment | 34333 | 1 | — | 0480-tools-1.js |
| toolCopy | 34334 | 1 | — | 0480-tools-1.js |
| toolKeep | 34335 | 1 | — | 0480-tools-1.js |
| toolMemo | 34337 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34338 | 1 | — | 0480-tools-1.js |
| itApi | 34339 | 8 | — | 0480-tools-1.js |
| loadCAD | 34348 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34354 | 4 | — | 0480-tools-1.js |
| cadApi | 34358 | 12 | — | 0480-tools-1.js |
| openCAD | 34370 | 4 | — | 0480-tools-1.js |
| pickCad | 34376 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34401 | 8 | — | 0480-tools-1.js |
| cadArrived | 34409 | 26 | — | 0480-tools-1.js |
| loadAR | 34436 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34439 | 4 | — | 0480-tools-1.js |
| arApi | 34445 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34452 | 3 | — | 0480-tools-1.js |
| loadTech | 34458 | 4 | — | 0480-tools-1.js |
| jsonOf | 34462 | 1 | — | 0480-tools-1.js |
| techApi | 34463 | 23 | — | 0480-tools-1.js |
| openTech | 34486 | 3 | — | 0480-tools-1.js |
| openToolLine | 34490 | 1 | — | 0480-tools-1.js |
| itKindOf | 34495 | 17 | — | 0480-tools-1.js |
| itWork | 34512 | 4 | — | 0480-tools-1.js |
| itPreview | 34517 | 8 | — | 0480-tools-1.js |
| itCommit | 34526 | 13 | — | 0480-tools-1.js |
| updateItBand | 34542 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34558 | 3 | — | 0480-tools-1.js |
| useTool | 34561 | 11 | — | 0480-tools-1.js |
| toolRow | 34572 | 5 | — | 0480-tools-1.js |
| openTools | 34577 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34643 | 2 | — | 0480-tools-1.js |
| PV | 34646 | 23 | — | 0480-tools-1.js |
| PHYS | 34671 | 146 | — | 0480-tools-1.js |
| sigDigits | 34818 | 8 | — | 0480-tools-1.js |
| sigRound | 34830 | 17 | — | 0480-tools-1.js |
| unitShow | 34848 | 1 | — | 0480-tools-1.js |
| supNum | 34849 | 1 | — | 0480-tools-1.js |
| unitDim | 34852 | 8 | — | 0480-tools-1.js |
| closedExpr | 34863 | 1 | — | 0480-tools-1.js |
| physValue | 34864 | 16 | — | 0480-tools-1.js |
| physParse | 34881 | 6 | — | 0480-tools-1.js |
| physAsk | 34900 | 1 | — | 0480-tools-1.js |
| physGate | 34902 | 21 | — | 0480-tools-1.js |
| physSolve | 34923 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34975 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35172 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35173 | 1 | — | 0480-tools-1.js |
| prRng | 35176 | 5 | — | 0480-tools-1.js |
| prGcd | 35181 | 1 | — | 0480-tools-1.js |
| prQ | 35182 | 1 | — | 0480-tools-1.js |
| prQtext | 35183 | 1 | — | 0480-tools-1.js |
| prPoly | 35186 | 9 | — | 0480-tools-1.js |
| prMake | 35196 | 75 | — | 0480-tools-1.js |
| prSteps | 35272 | 1 | — | 0480-tools-1.js |
| prAsk | 35273 | 6 | — | 0480-tools-1.js |
| prAnswer | 35280 | 8 | — | 0480-tools-1.js |
| prParts | 35289 | 7 | — | 0480-tools-1.js |
| prJudge | 35297 | 23 | — | 0480-tools-1.js |
| prHint | 35321 | 11 | — | 0480-tools-1.js |
| prRedo | 35332 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35333 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35334 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35338 | 2 | — | 0480-tools-1.js |
| prIsIT | 35340 | 1 | — | 0480-tools-1.js |
| prSub | 35341 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35342 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35343 | 76 | — | 0480-tools-1.js |
| prAskIT | 35419 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35445 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35457 | 18 | — | 0480-tools-1.js |
| prHintIT | 35476 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35504 | 32 | — | 0480-tools-1.js |
| itGoName | 35652 | 6 | — | 0490-tools-2.js |
| itGo | 35658 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35663 | 23 | — | 0490-tools-2.js |
| openITIndex | 35686 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35700 | 13 | — | 0490-tools-2.js |
| prPrint | 35713 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35723 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35833 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35917 | 1 | — | 0490-tools-2.js |
| cardOf | 35926 | 1 | — | 0490-tools-2.js |
| levelName | 35927 | 1 | — | 0490-tools-2.js |
| openLearn | 35928 | 30 | — | 0490-tools-2.js |
| cardGraph | 35959 | 37 | — | 0490-tools-2.js |
| cardExample | 36000 | 18 | — | 0490-tools-2.js |
| cardSection | 36018 | 1 | — | 0490-tools-2.js |
| symLearned | 36035 | 1 | — | 0490-tools-2.js |
| symDictInto | 36036 | 25 | — | 0490-tools-2.js |
| symExample | 36065 | 7 | — | 0490-tools-2.js |
| symSlider | 36073 | 28 | — | 0490-tools-2.js |
| openSymCard | 36102 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36129 | 33 | — | 0490-tools-2.js |
| openCard | 36163 | 34 | — | 0490-tools-2.js |
| autoArgs | 36198 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36199 | 27 | — | 0490-tools-2.js |
| keyWhere | 36230 | 8 | — | 0490-tools-2.js |
| howShown | 36238 | 1 | — | 0490-tools-2.js |
| howGo | 36239 | 1 | — | 0490-tools-2.js |
| howRow | 36240 | 9 | — | 0490-tools-2.js |
| cardForLine | 36250 | 24 | — | 0490-tools-2.js |
| cardKeys | 36275 | 1 | — | 0490-tools-2.js |
| cardHow | 36280 | 7 | — | 0490-tools-2.js |
| lsE | 36288 | 1 | — | 0490-tools-2.js |
| lsS | 36289 | 1 | — | 0490-tools-2.js |
| ownText | 36291 | 1 | — | 0490-tools-2.js |
| lessonFill | 36302 | 10 | — | 0490-tools-2.js |
| prHow | 36314 | 1 | — | 0490-tools-2.js |
| unitSheet | 36317 | 10 | — | 0490-tools-2.js |
| newestLine | 36330 | 1 | — | 0490-tools-2.js |
| openToolId | 36331 | 1 | — | 0490-tools-2.js |
| open3dTry | 36332 | 7 | — | 0490-tools-2.js |
| needLine | 36339 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36340 | 36 | — | 0490-tools-2.js |
| openAppCard | 36376 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36395 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36400 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36408 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36420 | 8 | — | 0500-lists.js |
| openLists | 36428 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36452 | 2 | — | 0510-result-actions.js |
| copyActs | 36454 | 1 | — | 0510-result-actions.js |
| valueSheet | 36455 | 6 | — | 0510-result-actions.js |
| resultSheet | 36469 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36482 | 7 | — | 0510-result-actions.js |
| keepResult | 36497 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36507 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36683 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36891 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36933 | 1 | — | 0520-settings.js |
| updateChips | 36934 | 12 | — | 0520-settings.js |
| fitBar | 36954 | 6 | — | 0520-settings.js |
| fitEntry | 36979 | 27 | — | 0520-settings.js |
| fieldInSight | 37008 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37018 | 10 | — | 0520-settings.js |
| precisionOther | 37029 | 6 | — | 0520-settings.js |
| cycle | 37035 | 7 | — | 0520-settings.js |
| quickNow | 37046 | 1 | — | 0520-settings.js |
| quickSheet | 37047 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37069 | 6 | — | 0520-settings.js |
| saveSettings | 37080 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37098 | 5 | — | 0530-about.js |
| shareApp | 37104 | 6 | — | 0530-about.js |
| sendFeedback | 37112 | 9 | — | 0530-about.js |
| openAbout | 37121 | 51 | — | 0530-about.js |
| loadLicenses | 37173 | 10 | — | 0530-about.js |
| openLicenses | 37183 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37212 | 1 | — | 0540-pro.js |
| proPrompt | 37218 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37255 | 5 | — | 0540-pro.js |
| openTerms | 37263 | 1 | — | 0540-pro.js |
| cautionLine | 37269 | 4 | — | 0540-pro.js |
| joinSentences | 37274 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37279 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37291 | 1 | — | 0540-pro.js |
| PRO_LINE | 37293 | 24 | — | 0540-pro.js |
| PRO_INFO | 37318 | 32 | — | 0540-pro.js |
| proFeatures | 37354 | 7 | — | 0540-pro.js |
| proIco | 37384 | 6 | — | 0540-pro.js |
| freeFeatures | 37391 | 6 | — | 0540-pro.js |
| openPro | 37397 | 7 | — | 0540-pro.js |
| proStrip | 37408 | 18 | — | 0540-pro.js |
| fillPro | 37426 | 78 | — | 0540-pro.js |
| buyPro | 37504 | 4 | — | 0540-pro.js |
| restorePro | 37508 | 5 | — | 0540-pro.js |
| proChanged | 37514 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37530 | 30 | — | 0550-export.js |
| plainNumber | 37565 | 4 | — | 0550-export.js |
| clearHistImport | 37577 | 4 | histImport | 0550-export.js |
| importHistory | 37581 | 6 | histImport | 0550-export.js |
| csvContext | 37602 | 6 | — | 0550-export.js |
| readContext | 37608 | 13 | — | 0550-export.js |
| mapSnapshot | 37621 | 1 | — | 0550-export.js |
| fitFormOk | 37626 | 1 | — | 0550-export.js |
| histArith | 37627 | 1 | — | 0550-export.js |
| histValueOk | 37628 | 1 | — | 0550-export.js |
| saysExact | 37631 | 1 | — | 0550-export.js |
| keptValueOk | 37632 | 1 | — | 0550-export.js |
| histDec | 37640 | 1 | — | 0550-export.js |
| histKindCell | 37648 | 1 | — | 0550-export.js |
| histValueCell | 37656 | 1 | — | 0550-export.js |
| histSolFits | 37659 | 9 | — | 0550-export.js |
| histValueFits | 37671 | 21 | — | 0550-export.js |
| histToolFromFile | 37696 | 15 | — | 0550-export.js |
| exprForm | 37715 | 1 | — | 0550-export.js |
| histKeyExpr | 37716 | 1 | — | 0550-export.js |
| histFromComma | 37718 | 7 | — | 0550-export.js |
| histFromFile | 37729 | 6 | — | 0550-export.js |
| histExprFromFile | 37738 | 4 | — | 0550-export.js |
| histMinute | 37744 | 1 | — | 0550-export.js |
| histFileSame | 37757 | 23 | — | 0550-export.js |
| histAnswerKey | 37783 | 6 | — | 0550-export.js |
| histSameLine | 37792 | 2 | — | 0550-export.js |
| renumberRead | 37798 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37813 | 6 | — | 0550-export.js |
| parseHistoryFile | 37820 | 98 | — | 0550-export.js |
| histCsvKey | 37943 | 1 | — | 0550-export.js |
| readHistoryFile | 37952 | 85 | histPinned | 0550-export.js |
| historyFileText | 38041 | 1 | — | 0550-export.js |
| exportHistory | 38044 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38068 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38073 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38081 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38091 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38097 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38106 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38124 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38154 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38177 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38189 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38200 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38238 | 7 | — | 0570-back-pause.js |
| resetKeys | 38249 | 5 | — | 0570-back-pause.js |
| resetSheet | 38254 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38279 | 12 | — | 0570-back-pause.js |
| undoReady | 38293 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38297 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38299 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38302 | 7 | — | 0570-back-pause.js |
| resetAll | 38309 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38339 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38348 | 23 | — | 0570-back-pause.js |
| defsOf | 38371 | 1 | — | 0570-back-pause.js |
| namesGone | 38373 | 10 | — | 0570-back-pause.js |
| putBackLater | 38386 | 7 | — | 0570-back-pause.js |
| lostSheet | 38395 | 10 | — | 0570-back-pause.js |
| resetUndo | 38405 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38466 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38475 | 4 | — | 0570-back-pause.js |
| plainObj | 38479 | 1 | — | 0570-back-pause.js |
| keptInner | 38481 | 1 | — | 0570-back-pause.js |
| nameOk | 38483 | 1 | — | 0570-back-pause.js |
| textOk | 38484 | 1 | — | 0570-back-pause.js |
| defVarOk | 38485 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38486 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38489 | 2 | — | 0570-back-pause.js |
| backupValue | 38492 | 57 | — | 0570-back-pause.js |
| backupCheck | 38552 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38601 | 4 | — | 0570-back-pause.js |
| utf8Size | 38626 | 10 | — | 0570-back-pause.js |
| megabytes | 38636 | 1 | — | 0570-back-pause.js |
| groupedInt | 38637 | 1 | — | 0570-back-pause.js |
| backupOver | 38639 | 35 | — | 0570-back-pause.js |
| backupData | 38675 | 24 | — | 0570-back-pause.js |
| backupExport | 38699 | 31 | — | 0570-back-pause.js |
| backupSaved | 38731 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38745 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38763 | 13 | — | 0570-back-pause.js |
| backupArrived | 38777 | 7 | — | 0570-back-pause.js |
| backupSheet | 38785 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38815 | 1 | — | 0570-back-pause.js |
| defineEach | 38817 | 13 | — | 0570-back-pause.js |
| backupApply | 38830 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38881 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38882 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38915 | 3 | — | 0580-boot.js |
| activeSkin | 38918 | 1 | — | 0580-boot.js |
| skinFace | 38920 | 6 | — | 0580-boot.js |
| openSettingAt | 38927 | 8 | — | 0580-boot.js |
| openThemes | 38936 | 5 | — | 0580-boot.js |
| closeSkinTip | 38946 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38947 | 21 | skinTip | 0580-boot.js |
| tellBars | 38971 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38981 | 7 | — | 0580-boot.js |
| addKeyHint | 38989 | 4 | — | 0580-boot.js |
| syncKeyHints | 38993 | 6 | — | 0580-boot.js |
| fitKeyHints | 39001 | 13 | — | 0580-boot.js |
| applyTheme | 39015 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39046 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39071 | 19 | — | 0580-boot.js |
| chooseLanguage | 39093 | 5 | — | 0580-boot.js |
| langAutoLabel | 39099 | 5 | — | 0580-boot.js |
| langAutoNote | 39104 | 1 | — | 0580-boot.js |
| setLanguage | 39105 | 25 | — | 0580-boot.js |
| boot | 39154 | 29 | — | 0580-boot.js |
| startupMark | 39188 | 8 | — | 0580-boot.js |
| startEngine | 39196 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
