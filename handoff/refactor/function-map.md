# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,222、ページの関数の一番上の関数 1,800、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24717 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32877 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31895 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26137 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5742 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33790 | 257 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24461 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27591 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29698 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14807 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36646 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18169 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26806 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23546 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9714 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20852 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34938 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22539 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21624 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18392 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12229 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23338 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31488 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28020 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18956 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34634 | 146 | tools | 0480-tools-1.js |
| revShells | 17648 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17912 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5052 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15511 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12399 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1886 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2881 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1708 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11456 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1893 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2386 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28201 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8829 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2848 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28314 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31767 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1890 | 57 | 2 | keepLine, releaseKept |
| histSel | 1868 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1895 | 8 | 2 | liveCell, liveCellOff |
| page | 2177 | 8 | 2 | setPage, settingsChanged |
| sugData | 13549 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1870 | 5 | 2 | memAdd, memOp |
| backupTip | 38843 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1868 | 4 | 2 | closeNews, showNews |
| fromBand | 1896 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5671 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5671 | 3 | 2 | commit, commitWork |
| skinTip | 38908 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1868 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1895 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1966 | 2 | 2 | autoFold, foldKeys |
| refitT | 864 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 948 | 1 | 2 | openSettings, saveSettings |
| livePending | 1894 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3601 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5671 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12888 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13549 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37537 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38151 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29114 | 4 | 1 | digitsMark |
| histReveal | 1899 | 3 | 1 | revealHistLine |
| pinch | 2026 | 3 | 1 | bindPinch |
| engineName | 37051 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1894 | 2 | 1 | showPreview |
| progEl | 2558 | 2 | 1 | progBand |
| rpnEl | 2758 | 2 | 1 | rpnPaint |
| previewTimer | 3601 | 2 | 1 | exprChanged |
| busyTimer | 5671 | 2 | 1 | commitWork |
| flashTimer | 6035 | 2 | 1 | flashRecorded |
| iRad | 15922 | 2 | 1 | computeCurveSolid |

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
| inputNotes | 3815 | 77 | — | 0090-elements-2.js |
| withNotes | 3894 | 10 | — | 0090-elements-2.js |
| previewFor | 3906 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3931 | 9 | — | 0090-elements-2.js |
| previewRefs | 3943 | 9 | — | 0090-elements-2.js |
| stopPreview | 3954 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3955 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3994 | 17 | — | 0090-elements-2.js |
| resultOf | 4013 | 1 | — | 0090-elements-2.js |
| shownText | 4014 | 6 | — | 0090-elements-2.js |
| displayResult | 4020 | 7 | — | 0090-elements-2.js |
| copyResultText | 4029 | 5 | — | 0090-elements-2.js |
| latexOf | 4037 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4071 | 20 | — | 0090-elements-2.js |
| ungroupText | 4093 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4099 | 4 | — | 0090-elements-2.js |
| resultText | 4103 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4114 | 40 | — | 0090-elements-2.js |
| supText | 4167 | 1 | — | 0090-elements-2.js |
| topApprox | 4169 | 13 | — | 0090-elements-2.js |
| answerWords | 4185 | 6 | — | 0090-elements-2.js |
| resultLines | 4192 | 7 | — | 0090-elements-2.js |
| hasUnits | 4200 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4206 | 7 | — | 0090-elements-2.js |
| numberNodes | 4216 | 41 | — | 0090-elements-2.js |
| plainInto | 4258 | 14 | — | 0090-elements-2.js |
| groupText | 4278 | 14 | — | 0090-elements-2.js |
| mathWords | 4296 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4360 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4391 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4428 | 7 | — | 0090-elements-2.js |
| showResult | 4435 | 20 | — | 0090-elements-2.js |
| showReply | 4455 | 1 | — | 0090-elements-2.js |
| fitLines | 4458 | 34 | — | 0090-elements-2.js |
| isMathWord | 4495 | 1 | — | 0090-elements-2.js |
| mathResult | 4498 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4709 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4710 | 6 | — | 0090-elements-2.js |
| argName | 4796 | 8 | — | 0090-elements-2.js |
| argNames | 4804 | 1 | — | 0090-elements-2.js |
| kindText | 4805 | 7 | — | 0090-elements-2.js |
| localMessage | 4814 | 16 | — | 0090-elements-2.js |
| sayable | 4838 | 1 | — | 0090-elements-2.js |
| POLE | 4839 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4840 | 1 | — | 0090-elements-2.js |
| typedCall | 4842 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4846 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4857 | 1 | — | 0100-giac-1.js |
| casKind | 4861 | 4 | — | 0100-giac-1.js |
| lateReply | 4865 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4867 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4880 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4881 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4891 | 7 | — | 0100-giac-1.js |
| casHint | 4899 | 13 | — | 0100-giac-1.js |
| casLoad | 4915 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4919 | 9 | — | 0100-giac-1.js |
| casFailText | 4930 | 1 | — | 0100-giac-1.js |
| casPlain | 4937 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4938 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4943 | 6 | — | 0100-giac-1.js |
| casChecks | 4952 | 1 | — | 0100-giac-1.js |
| casSame | 4953 | 1 | — | 0100-giac-1.js |
| casClose | 4953 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4954 | 1 | — | 0100-giac-1.js |
| casCheck | 4954 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4961 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4991 | 21 | — | 0100-giac-1.js |
| casAngled | 5017 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5023 | 16 | — | 0100-giac-1.js |
| casSigned | 5042 | 9 | — | 0100-giac-1.js |
| casTry | 5052 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5200 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5223 | 64 | — | 0100-giac-1.js |
| whyNone | 5288 | 6 | — | 0100-giac-1.js |
| topArgs | 5295 | 10 | — | 0100-giac-1.js |
| orderNote | 5307 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5310 | 1 | — | 0100-giac-1.js |
| engineForm | 5311 | 1 | — | 0100-giac-1.js |
| exactAgain | 5322 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5333 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5371 | 15 | — | 0100-giac-1.js |
| quantityName | 5386 | 1 | — | 0100-giac-1.js |
| dimText | 5388 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5400 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5410 | 11 | — | 0100-giac-1.js |
| targetOf | 5422 | 19 | — | 0100-giac-1.js |
| dimSum | 5442 | 1 | — | 0100-giac-1.js |
| powersOf | 5443 | 1 | — | 0100-giac-1.js |
| sourceOf | 5445 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5464 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5465 | 1 | — | 0100-giac-1.js |
| otherKind | 5466 | 1 | — | 0100-giac-1.js |
| nearKind | 5469 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5521 | 25 | — | 0100-giac-1.js |
| showPreview | 5554 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5566 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5567 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5568 | 39 | — | 0100-giac-1.js |
| inchHint | 5610 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5624 | 1 | — | 0100-giac-1.js |
| symbolNote | 5627 | 21 | — | 0100-giac-1.js |
| inNote | 5649 | 4 | — | 0100-giac-1.js |
| inchNote | 5653 | 10 | — | 0100-giac-1.js |
| cutMessage | 5664 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5686 | 1 | — | 0100-giac-1.js |
| fieldStep | 5687 | 1 | — | 0100-giac-1.js |
| later | 5688 | 1 | — | 0100-giac-1.js |
| waits | 5689 | 1 | — | 0100-giac-1.js |
| commit | 5710 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5729 | 7 | — | 0100-giac-1.js |
| exactCame | 5739 | 3 | — | 0100-giac-1.js |
| commitWork | 5742 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6027 | 1 | — | 0100-giac-1.js |
| keptStale | 6028 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6032 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6036 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6046 | 12 | — | 0100-giac-1.js |
| keepLine | 6058 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6099 | 20 | — | 0100-giac-1.js |
| releaseKept | 6121 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6153 | 1 | — | 0100-giac-1.js |
| keptCut | 6160 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6211 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6236 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6269 | 16 | — | 0100-giac-1.js |
| definitionKept | 6287 | 23 | — | 0100-giac-1.js |
| definitionMade | 6310 | 11 | — | 0100-giac-1.js |
| setInput | 6321 | 12 | — | 0100-giac-1.js |
| hasAns | 6339 | 1 | — | 0110-giac-2.js |
| ansResolved | 6340 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6361 | 7 | — | 0110-giac-2.js |
| announce | 6393 | 7 | — | 0110-giac-2.js |
| formBoxes | 6426 | 1 | — | 0110-giac-2.js |
| cfRow | 6428 | 1 | — | 0110-giac-2.js |
| cfCol | 6429 | 1 | — | 0110-giac-2.js |
| cfOp | 6430 | 1 | — | 0110-giac-2.js |
| cfBig | 6431 | 1 | — | 0110-giac-2.js |
| cfT | 6432 | 1 | — | 0110-giac-2.js |
| cfLbl | 6433 | 1 | — | 0110-giac-2.js |
| textWidth | 6533 | 1 | — | 0110-giac-2.js |
| cfTeX | 6535 | 1 | — | 0110-giac-2.js |
| renderTeX | 6536 | 4 | — | 0110-giac-2.js |
| scanBox | 6544 | 11 | — | 0110-giac-2.js |
| boxText | 6556 | 5 | — | 0110-giac-2.js |
| asUnknown | 6564 | 5 | — | 0110-giac-2.js |
| formUnknown | 6572 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6574 | 9 | — | 0110-giac-2.js |
| formVar | 6584 | 5 | — | 0110-giac-2.js |
| formValue | 6589 | 10 | — | 0110-giac-2.js |
| eqNames | 6600 | 4 | — | 0110-giac-2.js |
| countEq | 6604 | 1 | — | 0110-giac-2.js |
| formProblems | 6606 | 36 | — | 0110-giac-2.js |
| formMissing | 6643 | 9 | — | 0110-giac-2.js |
| openForm | 6653 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6776 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6838 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6862 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6912 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6916 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6951 | 7 | — | 0110-giac-2.js |
| showCellPos | 6958 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6963 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6992 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7002 | 1 | — | 0110-giac-2.js |
| buildEquations | 7003 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7037 | 2 | — | 0110-giac-2.js |
| removeEquation | 7039 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7050 | 6 | — | 0110-giac-2.js |
| eqSide | 7057 | 5 | — | 0110-giac-2.js |
| solveExpr | 7062 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7076 | 4 | — | 0110-giac-2.js |
| closeForm | 7080 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7092 | 4 | — | 0110-giac-2.js |
| focusBox | 7099 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7108 | 11 | — | 0110-giac-2.js |
| formEnter | 7122 | 17 | — | 0110-giac-2.js |
| formChanged | 7139 | 68 | — | 0110-giac-2.js |
| revealResult | 7211 | 14 | — | 0110-giac-2.js |
| formInsert | 7226 | 17 | — | 0110-giac-2.js |
| formCalculate | 7243 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7276 | 8 | — | 0110-giac-2.js |
| formRestore | 7284 | 8 | — | 0110-giac-2.js |
| formRemember | 7293 | 19 | — | 0110-giac-2.js |
| keepDraft | 7315 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7320 | 5 | — | 0110-giac-2.js |
| formStep | 7326 | 14 | — | 0110-giac-2.js |
| formClear | 7340 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7351 | 23 | — | 0110-giac-2.js |
| matrixCells | 7375 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7385 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7398 | 8 | — | 0110-giac-2.js |
| tableIn | 7415 | 18 | — | 0110-giac-2.js |
| splitRow | 7433 | 1 | — | 0110-giac-2.js |
| pasteValue | 7449 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7457 | 10 | — | 0110-giac-2.js |
| pastedValues | 7468 | 7 | — | 0110-giac-2.js |
| pastedCells | 7476 | 8 | — | 0110-giac-2.js |
| pasteText | 7486 | 6 | — | 0110-giac-2.js |
| clipApi | 7495 | 1 | — | 0110-giac-2.js |
| clipShow | 7498 | 4 | — | 0110-giac-2.js |
| clipLook | 7502 | 8 | — | 0110-giac-2.js |
| clipPaste | 7510 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7523 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7592 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7601 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7630 | 27 | — | 0110-giac-2.js |
| parseBlock | 7658 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7672 | 21 | — | 0110-giac-2.js |
| formPaste | 7693 | 28 | — | 0110-giac-2.js |
| splitTop | 7723 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7734 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7777 | 9 | — | 0110-giac-2.js |
| hasX | 7792 | 1 | — | 0110-giac-2.js |
| r6 | 7793 | 1 | — | 0110-giac-2.js |
| eqVars | 7794 | 4 | — | 0110-giac-2.js |
| formGraphable | 7798 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7818 | 12 | — | 0110-giac-2.js |
| around | 7830 | 1 | — | 0110-giac-2.js |
| pairText | 7832 | 1 | — | 0110-giac-2.js |
| formGraph | 7833 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7917 | 11 | — | 0120-giac-3.js |
| plotSystem | 7929 | 15 | — | 0120-giac-3.js |
| matrixRows | 7955 | 15 | — | 0120-giac-3.js |
| graphRoute | 7970 | 39 | — | 0120-giac-3.js |
| graphOf | 8009 | 23 | — | 0120-giac-3.js |
| graphLabel | 8033 | 2 | — | 0120-giac-3.js |
| plottable | 8040 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8049 | 1 | — | 0120-giac-3.js |
| beforeClose | 8051 | 4 | — | 0120-giac-3.js |
| selectBox | 8057 | 17 | — | 0120-giac-3.js |
| firstPart | 8076 | 1 | — | 0120-giac-3.js |
| referenceParts | 8090 | 1 | — | 0120-giac-3.js |
| referenceText | 8091 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8092 | 1 | — | 0120-giac-3.js |
| lineRefs | 8094 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8095 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8122 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8144 | 1 | — | 0120-giac-3.js |
| asValue | 8147 | 1 | — | 0120-giac-3.js |
| refsPut | 8149 | 23 | — | 0120-giac-3.js |
| putAns | 8178 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8189 | 1 | — | 0120-giac-3.js |
| isOwnName | 8200 | 1 | — | 0120-giac-3.js |
| ansApart | 8201 | 1 | — | 0120-giac-3.js |
| ansFixed | 8202 | 12 | — | 0120-giac-3.js |
| ansNot | 8214 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8228 | 1 | — | 0120-giac-3.js |
| hasConstant | 8261 | 4 | — | 0120-giac-3.js |
| rowValue | 8266 | 9 | — | 0120-giac-3.js |
| insertText | 8279 | 1 | — | 0120-giac-3.js |
| wrapValue | 8280 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8283 | 7 | — | 0120-giac-3.js |
| roundHowText | 8291 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8297 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8303 | 1 | — | 0120-giac-3.js |
| sureZeros | 8308 | 5 | — | 0120-giac-3.js |
| farFrom | 8314 | 8 | — | 0120-giac-3.js |
| halfUlp | 8323 | 1 | — | 0120-giac-3.js |
| keptValue | 8331 | 10 | — | 0120-giac-3.js |
| applyUnc | 8343 | 1 | — | 0120-giac-3.js |
| settlePM | 8348 | 1 | — | 0120-giac-3.js |
| settleUnc | 8353 | 23 | — | 0120-giac-3.js |
| pmRight | 8393 | 1 | — | 0120-giac-3.js |
| lossKind | 8394 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8409 | 1 | — | 0120-giac-3.js |
| lossFound | 8413 | 18 | — | 0120-giac-3.js |
| settleLoss | 8433 | 35 | — | 0120-giac-3.js |
| lossPreview | 8470 | 6 | — | 0120-giac-3.js |
| decParts | 8478 | 1 | — | 0120-giac-3.js |
| sigDigits | 8480 | 1 | — | 0120-giac-3.js |
| roundSig | 8482 | 1 | — | 0120-giac-3.js |
| decAgree | 8484 | 1 | — | 0120-giac-3.js |
| curPrecision | 8486 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8490 | 1 | — | 0120-giac-3.js |
| ansBack | 8506 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8524 | 1 | — | 0120-giac-3.js |
| bigGet | 8530 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8533 | 1 | — | 0120-giac-3.js |
| bigTried | 8534 | 1 | — | 0120-giac-3.js |
| hpGet | 8535 | 1 | — | 0120-giac-3.js |
| selUnc | 8539 | 5 | — | 0120-giac-3.js |
| lineUsable | 8545 | 1 | — | 0120-giac-3.js |
| refApprox | 8547 | 7 | — | 0120-giac-3.js |
| refineRefs | 8558 | 36 | — | 0120-giac-3.js |
| askExact | 8604 | 8 | — | 0120-giac-3.js |
| askValue | 8612 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8628 | 23 | — | 0120-giac-3.js |
| knowSure | 8653 | 26 | — | 0120-giac-3.js |
| sureRefs | 8680 | 6 | — | 0120-giac-3.js |
| lineAgain | 8691 | 1 | — | 0120-giac-3.js |
| ungrouped | 8692 | 1 | — | 0120-giac-3.js |
| bigExact | 8693 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8734 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8746 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8752 | 4 | — | 0120-giac-3.js |
| insertResult | 8757 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8796 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8805 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8807 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8813 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8814 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8822 | 1 | — | 0120-giac-3.js |
| renderHistory | 8830 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8869 | 4 | — | 0120-giac-3.js |
| drawOlder | 8873 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8888 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8892 | 12 | — | 0120-giac-3.js |
| historyItem | 8905 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8968 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8994 | 16 | — | 0120-giac-3.js |
| oneItems | 9017 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9018 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9019 | 11 | — | 0120-giac-3.js |
| oneLines | 9030 | 14 | — | 0120-giac-3.js |
| edgeFade | 9046 | 6 | — | 0120-giac-3.js |
| fadeSel | 9056 | 1 | — | 0120-giac-3.js |
| fadesIn | 9057 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9070 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9082 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9113 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9165 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9166 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9174 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9209 | 1 | — | 0120-giac-3.js |
| historyMenu | 9210 | 93 | — | 0120-giac-3.js |
| functionOfX | 9306 | 8 | — | 0120-giac-3.js |
| outerParens | 9315 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9334 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9393 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9403 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9413 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9426 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9431 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9443 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9445 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9458 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9461 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9481 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9487 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9488 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9495 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9525 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9526 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9530 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9548 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9666 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9714 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9905 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9967 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10002 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10023 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11137 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11151 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11154 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11160 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11161 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11178 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11182 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11183 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11195 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11205 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11267 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11307 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11440 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11482 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11489 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11490 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11502 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11503 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11504 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11505 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11511 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11537 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11551 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11558 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11574 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11643 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11685 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11694 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11703 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11712 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11722 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11738 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11746 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11752 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11768 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11773 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11785 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11786 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11788 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11791 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11797 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11810 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11811 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11813 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11820 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11838 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11849 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11854 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11875 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11885 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11895 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11902 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11910 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11911 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11960 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11964 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11974 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12023 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12041 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12042 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12043 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12044 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12047 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12052 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12059 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12062 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12075 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12077 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12088 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12096 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12124 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12126 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12140 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12156 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12190 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12204 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12211 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12212 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12224 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12229 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12391 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12401 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12419 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12428 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12449 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12455 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12476 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12482 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12492 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12507 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12539 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12544 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12583 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12613 | 4 | — | 0150-a-line-of-the.js |
| layers | 12617 | 17 | — | 0150-a-line-of-the.js |
| panel | 12636 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12681 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12756 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12764 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12781 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12832 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12862 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12889 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12894 | 14 | — | 0160-examples.js |
| runStarter | 12908 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12918 | 1 | — | 0160-examples.js |
| useExample | 13060 | 4 | — | 0160-examples.js |
| openExamples | 13064 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13100 | 8 | — | 0170-catalogs.js |
| readCatalog | 13115 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13170 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13178 | 7 | — | 0170-catalogs.js |
| catName | 13226 | 1 | — | 0170-catalogs.js |
| openCatalog | 13388 | 68 | — | 0170-catalogs.js |
| localName | 13461 | 8 | — | 0170-catalogs.js |
| catalogRow | 13469 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13509 | 6 | — | 0170-catalogs.js |
| argSep | 13517 | 1 | — | 0170-catalogs.js |
| syntaxText | 13518 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13529 | 4 | — | 0170-catalogs.js |
| useItem | 13533 | 5 | — | 0170-catalogs.js |
| unitText | 13576 | 5 | — | 0170-catalogs.js |
| loadSugData | 13581 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13588 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13616 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13632 | 15 | — | 0170-catalogs.js |
| unitsIn | 13649 | 14 | — | 0170-catalogs.js |
| unitNote | 13663 | 1 | — | 0170-catalogs.js |
| conversionChips | 13701 | 13 | — | 0170-catalogs.js |
| nameChips | 13716 | 40 | — | 0170-catalogs.js |
| unitCategory | 13757 | 4 | — | 0170-catalogs.js |
| showSuggest | 13761 | 11 | — | 0170-catalogs.js |
| applySuggest | 13773 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13800 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13842 | 62 | — | 0170-catalogs.js |
| argContext | 13910 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13928 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13965 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13997 | 1 | — | 0180-plot.js |
| topParts | 13999 | 12 | — | 0180-plot.js |
| topEquals | 14012 | 9 | — | 0180-plot.js |
| polarText | 14022 | 1 | — | 0180-plot.js |
| lineItems | 14024 | 28 | — | 0180-plot.js |
| equal2dKey | 14056 | 1 | — | 0180-plot.js |
| equal2dFor | 14057 | 9 | — | 0180-plot.js |
| plotItems | 14066 | 7 | — | 0180-plot.js |
| itemDefines | 14076 | 1 | — | 0180-plot.js |
| boxKind | 14091 | 1 | — | 0180-plot.js |
| tRange | 14093 | 1 | — | 0180-plot.js |
| sampleCurve | 14095 | 28 | — | 0180-plot.js |
| marchCells | 14125 | 48 | — | 0180-plot.js |
| gridAxis | 14173 | 1 | — | 0180-plot.js |
| computeImplicit | 14175 | 50 | — | 0180-plot.js |
| implicitWindow | 14226 | 8 | — | 0180-plot.js |
| shownExpr | 14237 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14249 | 1 | — | 0190-sliders.js |
| fkLetters | 14252 | 4 | — | 0190-sliders.js |
| sliderLetters | 14256 | 10 | — | 0190-sliders.js |
| withSliders | 14267 | 4 | — | 0190-sliders.js |
| sliderOf | 14274 | 9 | — | 0190-sliders.js |
| sliderSet | 14283 | 5 | — | 0190-sliders.js |
| sliderValues | 14288 | 5 | — | 0190-sliders.js |
| sliderShown | 14293 | 1 | — | 0190-sliders.js |
| sliderBox | 14296 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14424 | 22 | — | 0190-sliders.js |
| sliderGif | 14448 | 39 | — | 0190-sliders.js |
| frameWithBand | 14488 | 12 | — | 0190-sliders.js |
| closedCurve | 14502 | 6 | — | 0190-sliders.js |
| selfCrossings | 14514 | 35 | — | 0190-sliders.js |
| crossesItself | 14549 | 40 | — | 0190-sliders.js |
| polarCover | 14598 | 42 | — | 0190-sliders.js |
| overlapShare | 14640 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14680 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14711 | 1 | — | 0190-sliders.js |
| curveValue | 14712 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14733 | 23 | — | 0190-sliders.js |
| computeCurves | 14756 | 12 | — | 0190-sliders.js |
| curvesBox | 14769 | 8 | — | 0190-sliders.js |
| drawCurves | 14777 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14797 | 10 | — | 0190-sliders.js |
| openPlot | 14807 | 213 | — | 0190-sliders.js |
| openPlotWith | 15028 | 30 | — | 0190-sliders.js |
| askEngine | 15063 | 4 | — | 0190-sliders.js |
| askNumber | 15072 | 4 | — | 0190-sliders.js |
| askText | 15078 | 1 | — | 0190-sliders.js |
| withoutC | 15082 | 8 | — | 0190-sliders.js |
| applyPending | 15091 | 45 | — | 0190-sliders.js |
| compute | 15136 | 98 | — | 0190-sliders.js |
| autoView | 15234 | 50 | — | 0190-sliders.js |
| ctlRoom | 15285 | 4 | — | 0190-sliders.js |
| withoutRoom | 15290 | 5 | — | 0190-sliders.js |
| gifRoom | 15296 | 5 | — | 0190-sliders.js |
| niceStep | 15301 | 6 | — | 0190-sliders.js |
| fmt | 15308 | 7 | — | 0190-sliders.js |
| gridValues | 15317 | 8 | — | 0190-sliders.js |
| viewOk | 15326 | 4 | — | 0190-sliders.js |
| draw | 15330 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15441 | 27 | — | 0190-sliders.js |
| shortValue | 15470 | 10 | — | 0190-sliders.js |
| zoom | 15480 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15511 | 134 | — | 0190-sliders.js |
| showPoint | 15645 | 22 | — | 0190-sliders.js |
| setItems | 15668 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15700 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15748 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15749 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15754 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15770 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15774 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15775 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15790 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15819 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15833 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15858 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15920 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15925 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15926 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15932 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15944 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15958 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15964 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15973 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15999 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16017 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16041 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16053 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16062 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16065 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16067 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16075 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16095 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16118 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16126 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16128 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16142 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16168 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16170 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16176 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16191 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16199 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16201 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16221 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16244 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16250 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16257 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16279 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16310 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16316 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16326 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16358 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16378 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16380 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16390 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16408 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16416 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16423 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16440 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16452 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16465 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16467 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16472 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16478 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16479 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16481 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16482 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16489 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16499 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16507 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16559 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16564 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16572 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16587 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16619 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16688 | 65 | — | 0230-area.js |
| syncAreaBox | 16754 | 8 | — | 0230-area.js |
| setAreaOpen | 16764 | 11 | — | 0230-area.js |
| revToggled | 16777 | 11 | — | 0230-area.js |
| revFailed | 16796 | 6 | — | 0230-area.js |
| revLit | 16802 | 1 | — | 0230-area.js |
| revTo3d | 16803 | 25 | — | 0230-area.js |
| revHint | 16830 | 13 | — | 0230-area.js |
| revReady | 16845 | 7 | — | 0230-area.js |
| buildShapes | 16856 | 27 | — | 0230-area.js |
| buildShapes2d | 16883 | 1 | — | 0230-area.js |
| drawShape2d | 16886 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16898 | 23 | — | 0230-area.js |
| areaG | 16921 | 1 | — | 0230-area.js |
| areaTyped | 16925 | 1 | — | 0230-area.js |
| areaPairChanged | 16926 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16998 | 16 | — | 0230-area.js |
| findCrossings | 17018 | 44 | — | 0230-area.js |
| crossingsOver | 17065 | 12 | — | 0230-area.js |
| short | 17078 | 1 | — | 0230-area.js |
| splitRoots | 17080 | 8 | — | 0230-area.js |
| computeArea | 17091 | 12 | — | 0230-area.js |
| areaNotDrawn | 17104 | 10 | — | 0230-area.js |
| areaKey | 17115 | 4 | — | 0230-area.js |
| showAreaMode | 17119 | 7 | — | 0230-area.js |
| setAreaMode | 17126 | 11 | — | 0230-area.js |
| revealArea | 17138 | 9 | — | 0230-area.js |
| computeAreaOnly | 17148 | 95 | — | 0230-area.js |
| seriesY | 17245 | 11 | — | 0230-area.js |
| drawArea | 17256 | 88 | — | 0230-area.js |
| fmtK | 17345 | 5 | — | 0230-area.js |
| revState | 17351 | 4 | — | 0230-area.js |
| revUndoable | 17355 | 12 | — | 0230-area.js |
| revRestore | 17367 | 7 | — | 0230-area.js |
| revOpen | 17375 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17394 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17395 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17397 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17402 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17414 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17417 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17430 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17445 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17494 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17501 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17508 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17519 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17542 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17563 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17577 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17587 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17591 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17646 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17648 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17794 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17821 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17912 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18058 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18090 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18103 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18119 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18120 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18122 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18134 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18147 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18154 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18158 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18169 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18375 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18392 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18558 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18576 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18579 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18603 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18623 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18630 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18655 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18668 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18734 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18847 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18882 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18895 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18925 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18947 | 1 | — | 0260-volume.js |
| shapeTo3d | 18949 | 7 | — | 0260-volume.js |
| buildVolume3d | 18956 | 146 | — | 0260-volume.js |
| volumeAuto | 19104 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19116 | 7 | — | 0260-volume.js |
| drawSphere | 19125 | 26 | — | 0260-volume.js |
| clearVolume | 19152 | 8 | — | 0260-volume.js |
| setVolumeShade | 19162 | 15 | — | 0260-volume.js |
| solidNow | 19185 | 7 | — | 0260-volume.js |
| showSolidValues | 19192 | 17 | — | 0260-volume.js |
| solidRefresh | 19210 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19215 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19222 | 30 | — | 0260-volume.js |
| volumeSetup | 19253 | 10 | — | 0260-volume.js |
| realRegion | 19273 | 10 | — | 0260-volume.js |
| findRealRegion | 19283 | 58 | — | 0260-volume.js |
| signChanges | 19342 | 9 | — | 0260-volume.js |
| polar | 19351 | 1 | — | 0260-volume.js |
| regionExpr | 19354 | 6 | — | 0260-volume.js |
| regionNumeric | 19362 | 10 | — | 0260-volume.js |
| regionDigits | 19373 | 1 | — | 0260-volume.js |
| regionExact | 19379 | 1 | — | 0260-volume.js |
| regionIntegral | 19382 | 8 | — | 0260-volume.js |
| aboutValue | 19391 | 1 | — | 0260-volume.js |
| computeVolume | 19394 | 32 | — | 0260-volume.js |
| encOffer | 19429 | 9 | — | 0260-volume.js |
| computeSurface | 19440 | 71 | — | 0260-volume.js |
| encD | 19534 | 1 | — | 0260-volume.js |
| encGrid | 19536 | 5 | — | 0260-volume.js |
| encParts | 19542 | 22 | — | 0260-volume.js |
| encEdge | 19566 | 14 | — | 0260-volume.js |
| nearSimples | 19581 | 12 | — | 0260-volume.js |
| nearSimple | 19593 | 1 | — | 0260-volume.js |
| shiftSq | 19595 | 1 | — | 0260-volume.js |
| encValues | 19597 | 1 | — | 0260-volume.js |
| encRound | 19599 | 39 | — | 0260-volume.js |
| encRect | 19640 | 33 | — | 0260-volume.js |
| encSum | 19675 | 28 | — | 0260-volume.js |
| encNumeric | 19705 | 6 | — | 0260-volume.js |
| encText | 19712 | 12 | — | 0260-volume.js |
| encExpr | 19726 | 13 | — | 0260-volume.js |
| encIntegral | 19741 | 20 | — | 0260-volume.js |
| encRegion | 19764 | 34 | — | 0260-volume.js |
| computeEnclosed | 19799 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19889 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19890 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19903 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19915 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19936 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19938 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20038 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20111 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20128 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20128 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20130 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20138 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20153 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20161 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20167 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20202 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20212 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20224 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20308 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20314 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20323 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20402 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20404 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20413 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20438 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20469 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20535 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20555 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20568 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20579 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20580 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20586 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20644 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20645 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20645 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20646 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20647 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20648 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20649 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20686 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20700 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20701 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20707 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20731 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20740 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20775 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20782 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20785 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20792 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20810 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20817 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20845 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20851 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20852 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21042 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21055 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21105 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21113 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21129 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21163 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21181 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21182 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21189 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21195 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21207 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21212 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21227 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21246 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21267 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21317 | 10 | — | 0290-3d-plot-1.js |
| labText | 21328 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21331 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21332 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21343 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21358 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21363 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21382 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21397 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21426 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21428 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21430 | 1 | — | 0290-3d-plot-1.js |
| digits | 21432 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21442 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21446 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21453 | 29 | — | 0290-3d-plot-1.js |
| digText | 21483 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21492 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21494 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21496 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21500 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21512 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21592 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21601 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21617 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21624 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21797 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21824 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21853 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21874 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21886 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21899 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21912 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21970 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21973 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22002 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22080 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22111 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22152 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22197 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22204 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22210 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22219 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22224 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22230 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22231 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22232 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22236 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22237 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22238 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22246 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22298 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22322 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22379 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22409 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22442 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22466 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22473 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22532 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22539 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22750 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22769 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22812 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22815 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22816 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22818 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22822 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22828 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22943 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22992 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23012 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23147 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23160 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23217 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23338 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23503 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23546 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23747 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23768 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23770 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23781 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23800 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23831 | 1 | — | 0310-3d-plot-3.js |
| pp | 23833 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23836 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23843 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23853 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23860 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23898 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23938 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23946 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23953 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23983 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23985 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23992 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24009 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24023 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24098 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24213 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24283 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24312 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24365 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24390 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24449 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24461 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24713 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24717 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25504 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25517 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25538 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25569 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25789 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25790 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25792 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25801 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25802 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25804 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25807 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25808 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25814 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25825 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25826 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25839 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25872 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25886 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25906 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25929 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25953 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25973 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25990 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25995 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26001 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26015 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26016 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26033 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26059 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26073 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26097 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26110 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26137 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26680 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26686 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26690 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26691 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26692 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26698 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26717 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26775 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26779 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26785 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26793 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26806 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27011 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27068 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27071 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27074 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27075 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27076 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27102 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27109 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27121 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27130 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27150 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27173 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27179 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27183 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27202 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27240 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27284 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27318 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27320 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27321 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27327 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27329 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27341 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27354 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27366 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27377 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27396 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27409 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27431 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27438 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27450 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27455 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27500 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27528 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27543 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27591 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27839 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27864 | 14 | — | 0380-user-definitions.js |
| noteNames | 27879 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27898 | 8 | — | 0380-user-definitions.js |
| noArgument | 27907 | 1 | — | 0380-user-definitions.js |
| savedForm | 27909 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27914 | 30 | — | 0380-user-definitions.js |
| renameDef | 27948 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27959 | 5 | — | 0380-user-definitions.js |
| defsNow | 27997 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28003 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28019 | 1 | — | 0380-user-definitions.js |
| openDefs | 28020 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28175 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28183 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28202 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28230 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28240 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28241 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28250 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28261 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28271 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28315 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28336 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28348 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28361 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28374 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28375 | 28 | — | 0400-history-search-selection.js |
| selKey | 28408 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28409 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28433 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28458 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28466 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28495 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28503 | 12 | — | 0400-history-search-selection.js |
| selMore | 28515 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28588 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28593 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28605 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28606 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28622 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28631 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28661 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28675 | 7 | — | 0410-memory-keys.js |
| showMemory | 28682 | 10 | — | 0410-memory-keys.js |
| memOp | 28698 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28717 | 1 | — | 0410-memory-keys.js |
| memRecall | 28726 | 3 | — | 0410-memory-keys.js |
| memAdd | 28731 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28801 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28815 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28832 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28837 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28854 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28864 | 5 | — | 0420-what-is-new.js |
| CARDS | 28871 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28879 | 5 | — | 0420-what-is-new.js |
| closeNews | 28886 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28887 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28931 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28954 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28955 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28958 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28969 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28971 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 28999 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29005 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29013 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29018 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29027 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29077 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29079 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29095 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29105 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29115 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29123 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29125 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29146 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29168 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29186 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29195 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29212 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29215 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29221 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29230 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29240 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29251 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29276 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29280 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29287 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29308 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29309 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29323 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29329 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29335 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29350 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29454 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29461 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29489 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29495 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29504 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29511 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29518 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29524 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29529 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29534 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29535 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29536 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29545 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29550 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29561 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29568 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29592 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29595 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29612 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29643 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29653 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29658 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29661 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29664 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29668 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29679 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29698 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29920 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29937 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29939 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29947 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29951 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29958 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29967 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29974 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29981 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30004 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30005 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30009 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30021 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30035 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30097 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30130 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30217 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30230 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30267 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30269 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30271 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30274 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30281 | 1 | — | 0440-everyday-calculations.js |
| grown | 30284 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30286 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30365 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30367 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30406 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30413 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30415 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30416 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30418 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30418 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30425 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30432 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30437 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30459 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30518 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30528 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30538 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30636 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30710 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30759 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30836 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30880 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30890 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30950 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30957 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30959 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30979 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30980 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30981 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30983 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30986 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30987 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31033 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31048 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31052 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31058 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31064 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31111 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31127 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31129 | 5 | — | 0460-statistics-1.js |
| statNum | 31135 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31150 | 5 | — | 0460-statistics-1.js |
| statVal | 31159 | 4 | — | 0460-statistics-1.js |
| statPlain | 31171 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31182 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31194 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31206 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31219 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31226 | 4 | — | 0460-statistics-1.js |
| statMedian | 31236 | 1 | — | 0460-statistics-1.js |
| statSum | 31240 | 5 | — | 0460-statistics-1.js |
| statOne | 31246 | 17 | — | 0460-statistics-1.js |
| allSame | 31266 | 1 | — | 0460-statistics-1.js |
| statLine | 31269 | 17 | — | 0460-statistics-1.js |
| statR2 | 31288 | 10 | — | 0460-statistics-1.js |
| statModels | 31299 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31416 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31430 | 1 | — | 0460-statistics-1.js |
| notePut | 31431 | 1 | — | 0460-statistics-1.js |
| noteSum | 31432 | 1 | — | 0460-statistics-1.js |
| cellPut | 31435 | 1 | — | 0460-statistics-1.js |
| cellSum | 31436 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31437 | 21 | — | 0460-statistics-1.js |
| slipKey | 31486 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31488 | 155 | — | 0460-statistics-1.js |
| importDecode | 31660 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31678 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31699 | 7 | — | 0460-statistics-1.js |
| importParse | 31707 | 33 | — | 0460-statistics-1.js |
| importFailText | 31740 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31754 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31769 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31845 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31869 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31875 | 2 | — | 0460-statistics-1.js |
| noteWord | 31879 | 1 | — | 0460-statistics-1.js |
| noteUses | 31881 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31895 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32585 | 9 | — | 0470-statistics-2.js |
| DISTS | 32595 | 7 | — | 0470-statistics-2.js |
| distCheck | 32604 | 7 | — | 0470-statistics-2.js |
| distPdf | 32612 | 14 | — | 0470-statistics-2.js |
| distMoments | 32647 | 7 | — | 0470-statistics-2.js |
| distRange | 32654 | 8 | — | 0470-statistics-2.js |
| distExpr | 32668 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32683 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32703 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32746 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32774 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32790 | 8 | — | 0470-statistics-2.js |
| tickNum | 32798 | 1 | — | 0470-statistics-2.js |
| binStep | 32802 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32813 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32815 | 1 | — | 0470-statistics-2.js |
| statsNow | 32821 | 1 | — | 0470-statistics-2.js |
| statsWith | 32828 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32840 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32863 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32877 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33631 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33637 | 5 | — | 0470-statistics-2.js |
| unitKind | 33652 | 1 | — | 0470-statistics-2.js |
| convUnits | 33655 | 1 | — | 0470-statistics-2.js |
| unitShort | 33657 | 1 | — | 0470-statistics-2.js |
| unitName | 33659 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33661 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33662 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33664 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33666 | 4 | — | 0470-statistics-2.js |
| plainText | 33676 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33678 | 6 | — | 0470-statistics-2.js |
| currencySign | 33685 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33692 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33694 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33697 | 1 | — | 0470-statistics-2.js |
| unitParts | 33699 | 12 | — | 0470-statistics-2.js |
| unitWords | 33712 | 1 | — | 0470-statistics-2.js |
| unitFind | 33714 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33736 | 33 | — | 0470-statistics-2.js |
| openConverter | 33771 | 5 | — | 0470-statistics-2.js |
| convertPane | 33783 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33790 | 257 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34253 | 1 | — | 0480-tools-1.js |
| toolMatches | 34254 | 6 | — | 0480-tools-1.js |
| toolTexts | 34265 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34278 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34287 | 4 | — | 0480-tools-1.js |
| toolMoment | 34296 | 1 | — | 0480-tools-1.js |
| toolCopy | 34297 | 1 | — | 0480-tools-1.js |
| toolKeep | 34298 | 1 | — | 0480-tools-1.js |
| toolMemo | 34300 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34301 | 1 | — | 0480-tools-1.js |
| itApi | 34302 | 8 | — | 0480-tools-1.js |
| loadCAD | 34311 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34317 | 4 | — | 0480-tools-1.js |
| cadApi | 34321 | 12 | — | 0480-tools-1.js |
| openCAD | 34333 | 4 | — | 0480-tools-1.js |
| pickCad | 34339 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34364 | 8 | — | 0480-tools-1.js |
| cadArrived | 34372 | 26 | — | 0480-tools-1.js |
| loadAR | 34399 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34402 | 4 | — | 0480-tools-1.js |
| arApi | 34408 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34415 | 3 | — | 0480-tools-1.js |
| loadTech | 34421 | 4 | — | 0480-tools-1.js |
| jsonOf | 34425 | 1 | — | 0480-tools-1.js |
| techApi | 34426 | 23 | — | 0480-tools-1.js |
| openTech | 34449 | 3 | — | 0480-tools-1.js |
| openToolLine | 34453 | 1 | — | 0480-tools-1.js |
| itKindOf | 34458 | 17 | — | 0480-tools-1.js |
| itWork | 34475 | 4 | — | 0480-tools-1.js |
| itPreview | 34480 | 8 | — | 0480-tools-1.js |
| itCommit | 34489 | 13 | — | 0480-tools-1.js |
| updateItBand | 34505 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34521 | 3 | — | 0480-tools-1.js |
| useTool | 34524 | 11 | — | 0480-tools-1.js |
| toolRow | 34535 | 5 | — | 0480-tools-1.js |
| openTools | 34540 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34606 | 2 | — | 0480-tools-1.js |
| PV | 34609 | 23 | — | 0480-tools-1.js |
| PHYS | 34634 | 146 | — | 0480-tools-1.js |
| sigDigits | 34781 | 8 | — | 0480-tools-1.js |
| sigRound | 34793 | 17 | — | 0480-tools-1.js |
| unitShow | 34811 | 1 | — | 0480-tools-1.js |
| supNum | 34812 | 1 | — | 0480-tools-1.js |
| unitDim | 34815 | 8 | — | 0480-tools-1.js |
| closedExpr | 34826 | 1 | — | 0480-tools-1.js |
| physValue | 34827 | 16 | — | 0480-tools-1.js |
| physParse | 34844 | 6 | — | 0480-tools-1.js |
| physAsk | 34863 | 1 | — | 0480-tools-1.js |
| physGate | 34865 | 21 | — | 0480-tools-1.js |
| physSolve | 34886 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34938 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35135 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35136 | 1 | — | 0480-tools-1.js |
| prRng | 35139 | 5 | — | 0480-tools-1.js |
| prGcd | 35144 | 1 | — | 0480-tools-1.js |
| prQ | 35145 | 1 | — | 0480-tools-1.js |
| prQtext | 35146 | 1 | — | 0480-tools-1.js |
| prPoly | 35149 | 9 | — | 0480-tools-1.js |
| prMake | 35159 | 75 | — | 0480-tools-1.js |
| prSteps | 35235 | 1 | — | 0480-tools-1.js |
| prAsk | 35236 | 6 | — | 0480-tools-1.js |
| prAnswer | 35243 | 8 | — | 0480-tools-1.js |
| prParts | 35252 | 7 | — | 0480-tools-1.js |
| prJudge | 35260 | 23 | — | 0480-tools-1.js |
| prHint | 35284 | 11 | — | 0480-tools-1.js |
| prRedo | 35295 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35296 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35297 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35301 | 2 | — | 0480-tools-1.js |
| prIsIT | 35303 | 1 | — | 0480-tools-1.js |
| prSub | 35304 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35305 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35306 | 76 | — | 0480-tools-1.js |
| prAskIT | 35382 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35408 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35420 | 18 | — | 0480-tools-1.js |
| prHintIT | 35439 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35467 | 32 | — | 0480-tools-1.js |
| itGoName | 35615 | 6 | — | 0490-tools-2.js |
| itGo | 35621 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35626 | 23 | — | 0490-tools-2.js |
| openITIndex | 35649 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35663 | 13 | — | 0490-tools-2.js |
| prPrint | 35676 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35686 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35796 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35880 | 1 | — | 0490-tools-2.js |
| cardOf | 35889 | 1 | — | 0490-tools-2.js |
| levelName | 35890 | 1 | — | 0490-tools-2.js |
| openLearn | 35891 | 30 | — | 0490-tools-2.js |
| cardGraph | 35922 | 37 | — | 0490-tools-2.js |
| cardExample | 35963 | 18 | — | 0490-tools-2.js |
| cardSection | 35981 | 1 | — | 0490-tools-2.js |
| symLearned | 35998 | 1 | — | 0490-tools-2.js |
| symDictInto | 35999 | 25 | — | 0490-tools-2.js |
| symExample | 36028 | 7 | — | 0490-tools-2.js |
| symSlider | 36036 | 28 | — | 0490-tools-2.js |
| openSymCard | 36065 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36092 | 33 | — | 0490-tools-2.js |
| openCard | 36126 | 34 | — | 0490-tools-2.js |
| autoArgs | 36161 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36162 | 27 | — | 0490-tools-2.js |
| keyWhere | 36193 | 8 | — | 0490-tools-2.js |
| howShown | 36201 | 1 | — | 0490-tools-2.js |
| howGo | 36202 | 1 | — | 0490-tools-2.js |
| howRow | 36203 | 9 | — | 0490-tools-2.js |
| cardForLine | 36213 | 24 | — | 0490-tools-2.js |
| cardKeys | 36238 | 1 | — | 0490-tools-2.js |
| cardHow | 36243 | 7 | — | 0490-tools-2.js |
| lsE | 36251 | 1 | — | 0490-tools-2.js |
| lsS | 36252 | 1 | — | 0490-tools-2.js |
| ownText | 36254 | 1 | — | 0490-tools-2.js |
| lessonFill | 36265 | 10 | — | 0490-tools-2.js |
| prHow | 36277 | 1 | — | 0490-tools-2.js |
| unitSheet | 36280 | 10 | — | 0490-tools-2.js |
| newestLine | 36293 | 1 | — | 0490-tools-2.js |
| openToolId | 36294 | 1 | — | 0490-tools-2.js |
| open3dTry | 36295 | 7 | — | 0490-tools-2.js |
| needLine | 36302 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36303 | 36 | — | 0490-tools-2.js |
| openAppCard | 36339 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36358 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36363 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36371 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36383 | 8 | — | 0500-lists.js |
| openLists | 36391 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36415 | 2 | — | 0510-result-actions.js |
| copyActs | 36417 | 1 | — | 0510-result-actions.js |
| valueSheet | 36418 | 6 | — | 0510-result-actions.js |
| resultSheet | 36432 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36445 | 7 | — | 0510-result-actions.js |
| keepResult | 36460 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36470 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36646 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36854 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36896 | 1 | — | 0520-settings.js |
| updateChips | 36897 | 12 | — | 0520-settings.js |
| fitBar | 36917 | 6 | — | 0520-settings.js |
| fitEntry | 36942 | 27 | — | 0520-settings.js |
| fieldInSight | 36971 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36981 | 10 | — | 0520-settings.js |
| precisionOther | 36992 | 6 | — | 0520-settings.js |
| cycle | 36998 | 7 | — | 0520-settings.js |
| quickNow | 37009 | 1 | — | 0520-settings.js |
| quickSheet | 37010 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37032 | 6 | — | 0520-settings.js |
| saveSettings | 37043 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37061 | 5 | — | 0530-about.js |
| shareApp | 37067 | 6 | — | 0530-about.js |
| sendFeedback | 37075 | 9 | — | 0530-about.js |
| openAbout | 37084 | 51 | — | 0530-about.js |
| loadLicenses | 37136 | 10 | — | 0530-about.js |
| openLicenses | 37146 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37175 | 1 | — | 0540-pro.js |
| proPrompt | 37181 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37218 | 5 | — | 0540-pro.js |
| openTerms | 37226 | 1 | — | 0540-pro.js |
| cautionLine | 37232 | 4 | — | 0540-pro.js |
| joinSentences | 37237 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37242 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37254 | 1 | — | 0540-pro.js |
| PRO_LINE | 37256 | 24 | — | 0540-pro.js |
| PRO_INFO | 37281 | 32 | — | 0540-pro.js |
| proFeatures | 37317 | 7 | — | 0540-pro.js |
| proIco | 37347 | 6 | — | 0540-pro.js |
| freeFeatures | 37354 | 6 | — | 0540-pro.js |
| openPro | 37360 | 7 | — | 0540-pro.js |
| proStrip | 37371 | 18 | — | 0540-pro.js |
| fillPro | 37389 | 78 | — | 0540-pro.js |
| buyPro | 37467 | 4 | — | 0540-pro.js |
| restorePro | 37471 | 5 | — | 0540-pro.js |
| proChanged | 37477 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37493 | 30 | — | 0550-export.js |
| plainNumber | 37528 | 4 | — | 0550-export.js |
| clearHistImport | 37540 | 4 | histImport | 0550-export.js |
| importHistory | 37544 | 6 | histImport | 0550-export.js |
| csvContext | 37565 | 6 | — | 0550-export.js |
| readContext | 37571 | 13 | — | 0550-export.js |
| mapSnapshot | 37584 | 1 | — | 0550-export.js |
| fitFormOk | 37589 | 1 | — | 0550-export.js |
| histArith | 37590 | 1 | — | 0550-export.js |
| histValueOk | 37591 | 1 | — | 0550-export.js |
| saysExact | 37594 | 1 | — | 0550-export.js |
| keptValueOk | 37595 | 1 | — | 0550-export.js |
| histDec | 37603 | 1 | — | 0550-export.js |
| histKindCell | 37611 | 1 | — | 0550-export.js |
| histValueCell | 37619 | 1 | — | 0550-export.js |
| histSolFits | 37622 | 9 | — | 0550-export.js |
| histValueFits | 37634 | 21 | — | 0550-export.js |
| histToolFromFile | 37659 | 15 | — | 0550-export.js |
| exprForm | 37678 | 1 | — | 0550-export.js |
| histKeyExpr | 37679 | 1 | — | 0550-export.js |
| histFromComma | 37681 | 7 | — | 0550-export.js |
| histFromFile | 37692 | 6 | — | 0550-export.js |
| histExprFromFile | 37701 | 4 | — | 0550-export.js |
| histMinute | 37707 | 1 | — | 0550-export.js |
| histFileSame | 37720 | 23 | — | 0550-export.js |
| histAnswerKey | 37746 | 6 | — | 0550-export.js |
| histSameLine | 37755 | 2 | — | 0550-export.js |
| renumberRead | 37761 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37776 | 6 | — | 0550-export.js |
| parseHistoryFile | 37783 | 98 | — | 0550-export.js |
| histCsvKey | 37906 | 1 | — | 0550-export.js |
| readHistoryFile | 37915 | 85 | histPinned | 0550-export.js |
| historyFileText | 38004 | 1 | — | 0550-export.js |
| exportHistory | 38007 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38031 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38036 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38044 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38054 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38060 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38069 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38087 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38117 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38140 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38152 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38163 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38201 | 7 | — | 0570-back-pause.js |
| resetKeys | 38212 | 5 | — | 0570-back-pause.js |
| resetSheet | 38217 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38242 | 12 | — | 0570-back-pause.js |
| undoReady | 38256 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38260 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38262 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38265 | 7 | — | 0570-back-pause.js |
| resetAll | 38272 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38302 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38311 | 23 | — | 0570-back-pause.js |
| defsOf | 38334 | 1 | — | 0570-back-pause.js |
| namesGone | 38336 | 10 | — | 0570-back-pause.js |
| putBackLater | 38349 | 7 | — | 0570-back-pause.js |
| lostSheet | 38358 | 10 | — | 0570-back-pause.js |
| resetUndo | 38368 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38429 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38438 | 4 | — | 0570-back-pause.js |
| plainObj | 38442 | 1 | — | 0570-back-pause.js |
| keptInner | 38444 | 1 | — | 0570-back-pause.js |
| nameOk | 38446 | 1 | — | 0570-back-pause.js |
| textOk | 38447 | 1 | — | 0570-back-pause.js |
| defVarOk | 38448 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38449 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38452 | 2 | — | 0570-back-pause.js |
| backupValue | 38455 | 57 | — | 0570-back-pause.js |
| backupCheck | 38515 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38564 | 4 | — | 0570-back-pause.js |
| utf8Size | 38589 | 10 | — | 0570-back-pause.js |
| megabytes | 38599 | 1 | — | 0570-back-pause.js |
| groupedInt | 38600 | 1 | — | 0570-back-pause.js |
| backupOver | 38602 | 35 | — | 0570-back-pause.js |
| backupData | 38638 | 24 | — | 0570-back-pause.js |
| backupExport | 38662 | 31 | — | 0570-back-pause.js |
| backupSaved | 38694 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38708 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38726 | 13 | — | 0570-back-pause.js |
| backupArrived | 38740 | 7 | — | 0570-back-pause.js |
| backupSheet | 38748 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38778 | 1 | — | 0570-back-pause.js |
| defineEach | 38780 | 13 | — | 0570-back-pause.js |
| backupApply | 38793 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38844 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38845 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38878 | 3 | — | 0580-boot.js |
| activeSkin | 38881 | 1 | — | 0580-boot.js |
| skinFace | 38883 | 6 | — | 0580-boot.js |
| openSettingAt | 38890 | 8 | — | 0580-boot.js |
| openThemes | 38899 | 5 | — | 0580-boot.js |
| closeSkinTip | 38909 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38910 | 21 | skinTip | 0580-boot.js |
| tellBars | 38934 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38944 | 7 | — | 0580-boot.js |
| addKeyHint | 38952 | 4 | — | 0580-boot.js |
| syncKeyHints | 38956 | 6 | — | 0580-boot.js |
| fitKeyHints | 38964 | 13 | — | 0580-boot.js |
| applyTheme | 38978 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39009 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39034 | 19 | — | 0580-boot.js |
| chooseLanguage | 39056 | 5 | — | 0580-boot.js |
| langAutoLabel | 39062 | 5 | — | 0580-boot.js |
| langAutoNote | 39067 | 1 | — | 0580-boot.js |
| setLanguage | 39068 | 25 | — | 0580-boot.js |
| boot | 39117 | 29 | — | 0580-boot.js |
| startupMark | 39151 | 8 | — | 0580-boot.js |
| startEngine | 39159 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
