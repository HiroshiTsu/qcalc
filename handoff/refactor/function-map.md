# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,218、ページの関数の一番上の関数 1,801、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24721 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32878 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31896 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26141 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5735 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33791 | 256 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24465 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27595 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29702 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14799 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36646 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18167 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26810 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23550 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9706 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20856 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34938 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22543 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21628 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18390 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12221 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23342 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31492 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28024 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18954 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34634 | 146 | tools | 0480-tools-1.js |
| revShells | 17646 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17910 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5045 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15503 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12391 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1886 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2881 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1708 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11448 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1893 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2386 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28205 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8821 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2848 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28318 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31768 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1890 | 57 | 2 | keepLine, releaseKept |
| histSel | 1868 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1895 | 8 | 2 | liveCell, liveCellOff |
| page | 2177 | 8 | 2 | setPage, settingsChanged |
| sugData | 13541 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1870 | 5 | 2 | memAdd, memOp |
| backupTip | 38839 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1868 | 4 | 2 | closeNews, showNews |
| fromBand | 1896 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5664 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5664 | 3 | 2 | commit, commitWork |
| skinTip | 38904 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1868 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1895 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1966 | 2 | 2 | autoFold, foldKeys |
| refitT | 864 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 948 | 1 | 2 | openSettings, saveSettings |
| livePending | 1894 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3601 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5664 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12880 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13541 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37537 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38147 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29118 | 4 | 1 | digitsMark |
| histReveal | 1899 | 3 | 1 | revealHistLine |
| pinch | 2026 | 3 | 1 | bindPinch |
| engineName | 37051 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1894 | 2 | 1 | showPreview |
| progEl | 2558 | 2 | 1 | progBand |
| rpnEl | 2758 | 2 | 1 | rpnPaint |
| previewTimer | 3601 | 2 | 1 | exprChanged |
| busyTimer | 5664 | 2 | 1 | commitWork |
| flashTimer | 6028 | 2 | 1 | flashRecorded |
| iRad | 15914 | 2 | 1 | computeCurveSolid |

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
| naturalSource | 3743 | 8 | — | 0090-elements-2.js |
| revealAt | 3751 | 10 | — | 0090-elements-2.js |
| revealIn | 3762 | 5 | — | 0090-elements-2.js |
| inputNotes | 3813 | 72 | — | 0090-elements-2.js |
| withNotes | 3887 | 10 | — | 0090-elements-2.js |
| previewFor | 3899 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3924 | 9 | — | 0090-elements-2.js |
| previewRefs | 3936 | 9 | — | 0090-elements-2.js |
| stopPreview | 3947 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3948 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3987 | 17 | — | 0090-elements-2.js |
| resultOf | 4006 | 1 | — | 0090-elements-2.js |
| shownText | 4007 | 6 | — | 0090-elements-2.js |
| displayResult | 4013 | 7 | — | 0090-elements-2.js |
| copyResultText | 4022 | 5 | — | 0090-elements-2.js |
| latexOf | 4030 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4064 | 20 | — | 0090-elements-2.js |
| ungroupText | 4086 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4092 | 4 | — | 0090-elements-2.js |
| resultText | 4096 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4107 | 40 | — | 0090-elements-2.js |
| supText | 4160 | 1 | — | 0090-elements-2.js |
| topApprox | 4162 | 13 | — | 0090-elements-2.js |
| answerWords | 4178 | 6 | — | 0090-elements-2.js |
| resultLines | 4185 | 7 | — | 0090-elements-2.js |
| hasUnits | 4193 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4199 | 7 | — | 0090-elements-2.js |
| numberNodes | 4209 | 41 | — | 0090-elements-2.js |
| plainInto | 4251 | 14 | — | 0090-elements-2.js |
| groupText | 4271 | 14 | — | 0090-elements-2.js |
| mathWords | 4289 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4353 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4384 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4421 | 7 | — | 0090-elements-2.js |
| showResult | 4428 | 20 | — | 0090-elements-2.js |
| showReply | 4448 | 1 | — | 0090-elements-2.js |
| fitLines | 4451 | 34 | — | 0090-elements-2.js |
| isMathWord | 4488 | 1 | — | 0090-elements-2.js |
| mathResult | 4491 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4702 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4703 | 6 | — | 0090-elements-2.js |
| argName | 4789 | 8 | — | 0090-elements-2.js |
| argNames | 4797 | 1 | — | 0090-elements-2.js |
| kindText | 4798 | 7 | — | 0090-elements-2.js |
| localMessage | 4807 | 16 | — | 0090-elements-2.js |
| sayable | 4831 | 1 | — | 0090-elements-2.js |
| POLE | 4832 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4833 | 1 | — | 0090-elements-2.js |
| typedCall | 4835 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4839 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4850 | 1 | — | 0100-giac-1.js |
| casKind | 4854 | 4 | — | 0100-giac-1.js |
| lateReply | 4858 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4860 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4873 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4874 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4884 | 7 | — | 0100-giac-1.js |
| casHint | 4892 | 13 | — | 0100-giac-1.js |
| casLoad | 4908 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4912 | 9 | — | 0100-giac-1.js |
| casFailText | 4923 | 1 | — | 0100-giac-1.js |
| casPlain | 4930 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4931 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4936 | 6 | — | 0100-giac-1.js |
| casChecks | 4945 | 1 | — | 0100-giac-1.js |
| casSame | 4946 | 1 | — | 0100-giac-1.js |
| casClose | 4946 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4947 | 1 | — | 0100-giac-1.js |
| casCheck | 4947 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4954 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4984 | 21 | — | 0100-giac-1.js |
| casAngled | 5010 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5016 | 16 | — | 0100-giac-1.js |
| casSigned | 5035 | 9 | — | 0100-giac-1.js |
| casTry | 5045 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5193 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5216 | 64 | — | 0100-giac-1.js |
| whyNone | 5281 | 6 | — | 0100-giac-1.js |
| topArgs | 5288 | 10 | — | 0100-giac-1.js |
| orderNote | 5300 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5303 | 1 | — | 0100-giac-1.js |
| engineForm | 5304 | 1 | — | 0100-giac-1.js |
| exactAgain | 5315 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5326 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5364 | 15 | — | 0100-giac-1.js |
| quantityName | 5379 | 1 | — | 0100-giac-1.js |
| dimText | 5381 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5393 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5403 | 11 | — | 0100-giac-1.js |
| targetOf | 5415 | 19 | — | 0100-giac-1.js |
| dimSum | 5435 | 1 | — | 0100-giac-1.js |
| powersOf | 5436 | 1 | — | 0100-giac-1.js |
| sourceOf | 5438 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5457 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5458 | 1 | — | 0100-giac-1.js |
| otherKind | 5459 | 1 | — | 0100-giac-1.js |
| nearKind | 5462 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5514 | 25 | — | 0100-giac-1.js |
| showPreview | 5547 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5559 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5560 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5561 | 39 | — | 0100-giac-1.js |
| inchHint | 5603 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5617 | 1 | — | 0100-giac-1.js |
| symbolNote | 5620 | 21 | — | 0100-giac-1.js |
| inNote | 5642 | 4 | — | 0100-giac-1.js |
| inchNote | 5646 | 10 | — | 0100-giac-1.js |
| cutMessage | 5657 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5679 | 1 | — | 0100-giac-1.js |
| fieldStep | 5680 | 1 | — | 0100-giac-1.js |
| later | 5681 | 1 | — | 0100-giac-1.js |
| waits | 5682 | 1 | — | 0100-giac-1.js |
| commit | 5703 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5722 | 7 | — | 0100-giac-1.js |
| exactCame | 5732 | 3 | — | 0100-giac-1.js |
| commitWork | 5735 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6020 | 1 | — | 0100-giac-1.js |
| keptStale | 6021 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6025 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6029 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6039 | 12 | — | 0100-giac-1.js |
| keepLine | 6051 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6092 | 20 | — | 0100-giac-1.js |
| releaseKept | 6114 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6146 | 1 | — | 0100-giac-1.js |
| keptCut | 6153 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6204 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6229 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6262 | 16 | — | 0100-giac-1.js |
| definitionKept | 6280 | 23 | — | 0100-giac-1.js |
| definitionMade | 6303 | 11 | — | 0100-giac-1.js |
| setInput | 6314 | 12 | — | 0100-giac-1.js |
| hasAns | 6332 | 1 | — | 0110-giac-2.js |
| ansResolved | 6333 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6354 | 7 | — | 0110-giac-2.js |
| announce | 6386 | 7 | — | 0110-giac-2.js |
| formBoxes | 6419 | 1 | — | 0110-giac-2.js |
| cfRow | 6421 | 1 | — | 0110-giac-2.js |
| cfCol | 6422 | 1 | — | 0110-giac-2.js |
| cfOp | 6423 | 1 | — | 0110-giac-2.js |
| cfBig | 6424 | 1 | — | 0110-giac-2.js |
| cfT | 6425 | 1 | — | 0110-giac-2.js |
| cfLbl | 6426 | 1 | — | 0110-giac-2.js |
| textWidth | 6526 | 1 | — | 0110-giac-2.js |
| cfTeX | 6528 | 1 | — | 0110-giac-2.js |
| renderTeX | 6529 | 4 | — | 0110-giac-2.js |
| scanBox | 6537 | 11 | — | 0110-giac-2.js |
| boxText | 6549 | 5 | — | 0110-giac-2.js |
| asUnknown | 6557 | 5 | — | 0110-giac-2.js |
| formUnknown | 6565 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6567 | 9 | — | 0110-giac-2.js |
| formVar | 6577 | 5 | — | 0110-giac-2.js |
| formValue | 6582 | 10 | — | 0110-giac-2.js |
| eqNames | 6593 | 4 | — | 0110-giac-2.js |
| countEq | 6597 | 1 | — | 0110-giac-2.js |
| formProblems | 6599 | 36 | — | 0110-giac-2.js |
| formMissing | 6636 | 9 | — | 0110-giac-2.js |
| openForm | 6646 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6769 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6831 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6855 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6905 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6909 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6944 | 7 | — | 0110-giac-2.js |
| showCellPos | 6951 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6956 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6985 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6995 | 1 | — | 0110-giac-2.js |
| buildEquations | 6996 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7030 | 2 | — | 0110-giac-2.js |
| removeEquation | 7032 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7043 | 6 | — | 0110-giac-2.js |
| eqSide | 7050 | 5 | — | 0110-giac-2.js |
| solveExpr | 7055 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7069 | 4 | — | 0110-giac-2.js |
| closeForm | 7073 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7085 | 4 | — | 0110-giac-2.js |
| focusBox | 7092 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7101 | 11 | — | 0110-giac-2.js |
| formEnter | 7115 | 17 | — | 0110-giac-2.js |
| formChanged | 7132 | 68 | — | 0110-giac-2.js |
| revealResult | 7204 | 14 | — | 0110-giac-2.js |
| formInsert | 7219 | 17 | — | 0110-giac-2.js |
| formCalculate | 7236 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7269 | 8 | — | 0110-giac-2.js |
| formRestore | 7277 | 8 | — | 0110-giac-2.js |
| formRemember | 7286 | 19 | — | 0110-giac-2.js |
| keepDraft | 7308 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7313 | 5 | — | 0110-giac-2.js |
| formStep | 7319 | 14 | — | 0110-giac-2.js |
| formClear | 7333 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7344 | 23 | — | 0110-giac-2.js |
| matrixCells | 7368 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7378 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7391 | 8 | — | 0110-giac-2.js |
| tableIn | 7408 | 18 | — | 0110-giac-2.js |
| splitRow | 7426 | 1 | — | 0110-giac-2.js |
| pasteValue | 7442 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7450 | 10 | — | 0110-giac-2.js |
| pastedValues | 7461 | 7 | — | 0110-giac-2.js |
| pastedCells | 7469 | 8 | — | 0110-giac-2.js |
| pasteText | 7479 | 6 | — | 0110-giac-2.js |
| clipApi | 7488 | 1 | — | 0110-giac-2.js |
| clipShow | 7491 | 4 | — | 0110-giac-2.js |
| clipLook | 7495 | 8 | — | 0110-giac-2.js |
| clipPaste | 7503 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7516 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7585 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7594 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7623 | 27 | — | 0110-giac-2.js |
| parseBlock | 7651 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7665 | 21 | — | 0110-giac-2.js |
| formPaste | 7686 | 28 | — | 0110-giac-2.js |
| splitTop | 7716 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7727 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7770 | 9 | — | 0110-giac-2.js |
| hasX | 7785 | 1 | — | 0110-giac-2.js |
| r6 | 7786 | 1 | — | 0110-giac-2.js |
| eqVars | 7787 | 4 | — | 0110-giac-2.js |
| formGraphable | 7791 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7811 | 12 | — | 0110-giac-2.js |
| around | 7823 | 1 | — | 0110-giac-2.js |
| pairText | 7824 | 1 | — | 0110-giac-2.js |
| formGraph | 7825 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7909 | 11 | — | 0120-giac-3.js |
| plotSystem | 7921 | 15 | — | 0120-giac-3.js |
| matrixRows | 7947 | 15 | — | 0120-giac-3.js |
| graphRoute | 7962 | 39 | — | 0120-giac-3.js |
| graphOf | 8001 | 23 | — | 0120-giac-3.js |
| graphLabel | 8025 | 2 | — | 0120-giac-3.js |
| plottable | 8032 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8041 | 1 | — | 0120-giac-3.js |
| beforeClose | 8043 | 4 | — | 0120-giac-3.js |
| selectBox | 8049 | 17 | — | 0120-giac-3.js |
| firstPart | 8068 | 1 | — | 0120-giac-3.js |
| referenceParts | 8082 | 1 | — | 0120-giac-3.js |
| referenceText | 8083 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8084 | 1 | — | 0120-giac-3.js |
| lineRefs | 8086 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8087 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8114 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8136 | 1 | — | 0120-giac-3.js |
| asValue | 8139 | 1 | — | 0120-giac-3.js |
| refsPut | 8141 | 23 | — | 0120-giac-3.js |
| putAns | 8170 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8181 | 1 | — | 0120-giac-3.js |
| isOwnName | 8192 | 1 | — | 0120-giac-3.js |
| ansApart | 8193 | 1 | — | 0120-giac-3.js |
| ansFixed | 8194 | 12 | — | 0120-giac-3.js |
| ansNot | 8206 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8220 | 1 | — | 0120-giac-3.js |
| hasConstant | 8253 | 4 | — | 0120-giac-3.js |
| rowValue | 8258 | 9 | — | 0120-giac-3.js |
| insertText | 8271 | 1 | — | 0120-giac-3.js |
| wrapValue | 8272 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8275 | 7 | — | 0120-giac-3.js |
| roundHowText | 8283 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8289 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8295 | 1 | — | 0120-giac-3.js |
| sureZeros | 8300 | 5 | — | 0120-giac-3.js |
| farFrom | 8306 | 8 | — | 0120-giac-3.js |
| halfUlp | 8315 | 1 | — | 0120-giac-3.js |
| keptValue | 8323 | 10 | — | 0120-giac-3.js |
| applyUnc | 8335 | 1 | — | 0120-giac-3.js |
| settlePM | 8340 | 1 | — | 0120-giac-3.js |
| settleUnc | 8345 | 23 | — | 0120-giac-3.js |
| pmRight | 8385 | 1 | — | 0120-giac-3.js |
| lossKind | 8386 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8401 | 1 | — | 0120-giac-3.js |
| lossFound | 8405 | 18 | — | 0120-giac-3.js |
| settleLoss | 8425 | 35 | — | 0120-giac-3.js |
| lossPreview | 8462 | 6 | — | 0120-giac-3.js |
| decParts | 8470 | 1 | — | 0120-giac-3.js |
| sigDigits | 8472 | 1 | — | 0120-giac-3.js |
| roundSig | 8474 | 1 | — | 0120-giac-3.js |
| decAgree | 8476 | 1 | — | 0120-giac-3.js |
| curPrecision | 8478 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8482 | 1 | — | 0120-giac-3.js |
| ansBack | 8498 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8516 | 1 | — | 0120-giac-3.js |
| bigGet | 8522 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8525 | 1 | — | 0120-giac-3.js |
| bigTried | 8526 | 1 | — | 0120-giac-3.js |
| hpGet | 8527 | 1 | — | 0120-giac-3.js |
| selUnc | 8531 | 5 | — | 0120-giac-3.js |
| lineUsable | 8537 | 1 | — | 0120-giac-3.js |
| refApprox | 8539 | 7 | — | 0120-giac-3.js |
| refineRefs | 8550 | 36 | — | 0120-giac-3.js |
| askExact | 8596 | 8 | — | 0120-giac-3.js |
| askValue | 8604 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8620 | 23 | — | 0120-giac-3.js |
| knowSure | 8645 | 26 | — | 0120-giac-3.js |
| sureRefs | 8672 | 6 | — | 0120-giac-3.js |
| lineAgain | 8683 | 1 | — | 0120-giac-3.js |
| ungrouped | 8684 | 1 | — | 0120-giac-3.js |
| bigExact | 8685 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8726 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8738 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8744 | 4 | — | 0120-giac-3.js |
| insertResult | 8749 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8788 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8797 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8799 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8805 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8806 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8814 | 1 | — | 0120-giac-3.js |
| renderHistory | 8822 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8861 | 4 | — | 0120-giac-3.js |
| drawOlder | 8865 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8880 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8884 | 12 | — | 0120-giac-3.js |
| historyItem | 8897 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8960 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8986 | 16 | — | 0120-giac-3.js |
| oneItems | 9009 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9010 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9011 | 11 | — | 0120-giac-3.js |
| oneLines | 9022 | 14 | — | 0120-giac-3.js |
| edgeFade | 9038 | 6 | — | 0120-giac-3.js |
| fadeSel | 9048 | 1 | — | 0120-giac-3.js |
| fadesIn | 9049 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9062 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9074 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9105 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9157 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9158 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9166 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9201 | 1 | — | 0120-giac-3.js |
| historyMenu | 9202 | 93 | — | 0120-giac-3.js |
| functionOfX | 9298 | 8 | — | 0120-giac-3.js |
| outerParens | 9307 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9326 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9385 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9395 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9405 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9418 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9423 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9435 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9437 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9450 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9453 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9473 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9479 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9480 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9487 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9517 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9518 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9522 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9540 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9658 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9706 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9897 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9959 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9994 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10015 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11129 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11143 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11146 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11152 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11153 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11170 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11174 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11175 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11187 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11197 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11259 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11299 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11432 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11474 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11481 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11482 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11494 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11495 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11496 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11497 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11503 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11529 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11543 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11550 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11566 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11635 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11677 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11686 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11695 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11704 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11714 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11730 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11738 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11744 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11760 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11765 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11777 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11778 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11780 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11783 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11789 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11802 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11803 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11805 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11812 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11830 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11841 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11846 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11867 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11877 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11887 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11894 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11902 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11903 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11952 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11956 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11966 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12015 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12033 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12034 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12035 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12036 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12039 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12044 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12051 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12054 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12067 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12069 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12080 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12088 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12116 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12118 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12132 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12148 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12182 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12196 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12203 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12204 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12216 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12221 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12383 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12393 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12411 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12420 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12441 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12447 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12468 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12474 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12484 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12499 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12531 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12536 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12575 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12605 | 4 | — | 0150-a-line-of-the.js |
| layers | 12609 | 17 | — | 0150-a-line-of-the.js |
| panel | 12628 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12673 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12748 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12756 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12773 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12824 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12854 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12881 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12886 | 14 | — | 0160-examples.js |
| runStarter | 12900 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12910 | 1 | — | 0160-examples.js |
| useExample | 13052 | 4 | — | 0160-examples.js |
| openExamples | 13056 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13092 | 8 | — | 0170-catalogs.js |
| readCatalog | 13107 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13162 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13170 | 7 | — | 0170-catalogs.js |
| catName | 13218 | 1 | — | 0170-catalogs.js |
| openCatalog | 13380 | 68 | — | 0170-catalogs.js |
| localName | 13453 | 8 | — | 0170-catalogs.js |
| catalogRow | 13461 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13501 | 6 | — | 0170-catalogs.js |
| argSep | 13509 | 1 | — | 0170-catalogs.js |
| syntaxText | 13510 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13521 | 4 | — | 0170-catalogs.js |
| useItem | 13525 | 5 | — | 0170-catalogs.js |
| unitText | 13568 | 5 | — | 0170-catalogs.js |
| loadSugData | 13573 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13580 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13608 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13624 | 15 | — | 0170-catalogs.js |
| unitsIn | 13641 | 14 | — | 0170-catalogs.js |
| unitNote | 13655 | 1 | — | 0170-catalogs.js |
| conversionChips | 13693 | 13 | — | 0170-catalogs.js |
| nameChips | 13708 | 40 | — | 0170-catalogs.js |
| unitCategory | 13749 | 4 | — | 0170-catalogs.js |
| showSuggest | 13753 | 11 | — | 0170-catalogs.js |
| applySuggest | 13765 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13792 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13834 | 62 | — | 0170-catalogs.js |
| argContext | 13902 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13920 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13957 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13989 | 1 | — | 0180-plot.js |
| topParts | 13991 | 12 | — | 0180-plot.js |
| topEquals | 14004 | 9 | — | 0180-plot.js |
| polarText | 14014 | 1 | — | 0180-plot.js |
| lineItems | 14016 | 28 | — | 0180-plot.js |
| equal2dKey | 14048 | 1 | — | 0180-plot.js |
| equal2dFor | 14049 | 9 | — | 0180-plot.js |
| plotItems | 14058 | 7 | — | 0180-plot.js |
| itemDefines | 14068 | 1 | — | 0180-plot.js |
| boxKind | 14083 | 1 | — | 0180-plot.js |
| tRange | 14085 | 1 | — | 0180-plot.js |
| sampleCurve | 14087 | 28 | — | 0180-plot.js |
| marchCells | 14117 | 48 | — | 0180-plot.js |
| gridAxis | 14165 | 1 | — | 0180-plot.js |
| computeImplicit | 14167 | 50 | — | 0180-plot.js |
| implicitWindow | 14218 | 8 | — | 0180-plot.js |
| shownExpr | 14229 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14241 | 1 | — | 0190-sliders.js |
| fkLetters | 14244 | 4 | — | 0190-sliders.js |
| sliderLetters | 14248 | 10 | — | 0190-sliders.js |
| withSliders | 14259 | 4 | — | 0190-sliders.js |
| sliderOf | 14266 | 9 | — | 0190-sliders.js |
| sliderSet | 14275 | 5 | — | 0190-sliders.js |
| sliderValues | 14280 | 5 | — | 0190-sliders.js |
| sliderShown | 14285 | 1 | — | 0190-sliders.js |
| sliderBox | 14288 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14416 | 22 | — | 0190-sliders.js |
| sliderGif | 14440 | 39 | — | 0190-sliders.js |
| frameWithBand | 14480 | 12 | — | 0190-sliders.js |
| closedCurve | 14494 | 6 | — | 0190-sliders.js |
| selfCrossings | 14506 | 35 | — | 0190-sliders.js |
| crossesItself | 14541 | 40 | — | 0190-sliders.js |
| polarCover | 14590 | 42 | — | 0190-sliders.js |
| overlapShare | 14632 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14672 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14703 | 1 | — | 0190-sliders.js |
| curveValue | 14704 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14725 | 23 | — | 0190-sliders.js |
| computeCurves | 14748 | 12 | — | 0190-sliders.js |
| curvesBox | 14761 | 8 | — | 0190-sliders.js |
| drawCurves | 14769 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14789 | 10 | — | 0190-sliders.js |
| openPlot | 14799 | 213 | — | 0190-sliders.js |
| openPlotWith | 15020 | 30 | — | 0190-sliders.js |
| askEngine | 15055 | 4 | — | 0190-sliders.js |
| askNumber | 15064 | 4 | — | 0190-sliders.js |
| askText | 15070 | 1 | — | 0190-sliders.js |
| withoutC | 15074 | 8 | — | 0190-sliders.js |
| applyPending | 15083 | 45 | — | 0190-sliders.js |
| compute | 15128 | 98 | — | 0190-sliders.js |
| autoView | 15226 | 50 | — | 0190-sliders.js |
| ctlRoom | 15277 | 4 | — | 0190-sliders.js |
| withoutRoom | 15282 | 5 | — | 0190-sliders.js |
| gifRoom | 15288 | 5 | — | 0190-sliders.js |
| niceStep | 15293 | 6 | — | 0190-sliders.js |
| fmt | 15300 | 7 | — | 0190-sliders.js |
| gridValues | 15309 | 8 | — | 0190-sliders.js |
| viewOk | 15318 | 4 | — | 0190-sliders.js |
| draw | 15322 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15433 | 27 | — | 0190-sliders.js |
| shortValue | 15462 | 10 | — | 0190-sliders.js |
| zoom | 15472 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15503 | 134 | — | 0190-sliders.js |
| showPoint | 15637 | 22 | — | 0190-sliders.js |
| setItems | 15660 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15692 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15740 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15741 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15746 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15762 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15766 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15767 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15782 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15811 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15825 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15850 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15912 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15917 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15918 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15920 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15924 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15935 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15946 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15956 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15982 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16000 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16024 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16036 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16045 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16048 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16050 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16058 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16078 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16101 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16109 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16111 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16125 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16151 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16153 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16159 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16174 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16184 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16204 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16227 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16233 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16240 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16262 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16293 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16299 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16309 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16341 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16361 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16363 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16373 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16391 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16399 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16406 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16423 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16435 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16448 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16450 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16455 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16461 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16462 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16464 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16465 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16472 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16482 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16490 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16542 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16547 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16555 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16570 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16602 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16671 | 65 | — | 0230-area.js |
| syncAreaBox | 16737 | 8 | — | 0230-area.js |
| setAreaOpen | 16747 | 11 | — | 0230-area.js |
| revToggled | 16760 | 11 | — | 0230-area.js |
| revFailed | 16779 | 6 | — | 0230-area.js |
| revLit | 16785 | 1 | — | 0230-area.js |
| revTo3d | 16786 | 25 | — | 0230-area.js |
| revHint | 16813 | 13 | — | 0230-area.js |
| revReady | 16828 | 7 | — | 0230-area.js |
| buildShapes | 16839 | 27 | — | 0230-area.js |
| buildShapes2d | 16866 | 1 | — | 0230-area.js |
| drawShape2d | 16869 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16881 | 23 | — | 0230-area.js |
| areaG | 16904 | 1 | — | 0230-area.js |
| areaTyped | 16908 | 1 | — | 0230-area.js |
| areaPairChanged | 16909 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16981 | 16 | — | 0230-area.js |
| findCrossings | 17001 | 44 | — | 0230-area.js |
| crossingsOver | 17048 | 12 | — | 0230-area.js |
| niceNumber | 17062 | 14 | — | 0230-area.js |
| short | 17076 | 1 | — | 0230-area.js |
| splitRoots | 17078 | 8 | — | 0230-area.js |
| computeArea | 17089 | 12 | — | 0230-area.js |
| areaNotDrawn | 17102 | 10 | — | 0230-area.js |
| areaKey | 17113 | 4 | — | 0230-area.js |
| showAreaMode | 17117 | 7 | — | 0230-area.js |
| setAreaMode | 17124 | 11 | — | 0230-area.js |
| revealArea | 17136 | 9 | — | 0230-area.js |
| computeAreaOnly | 17146 | 95 | — | 0230-area.js |
| seriesY | 17243 | 11 | — | 0230-area.js |
| drawArea | 17254 | 88 | — | 0230-area.js |
| fmtK | 17343 | 5 | — | 0230-area.js |
| revState | 17349 | 4 | — | 0230-area.js |
| revUndoable | 17353 | 12 | — | 0230-area.js |
| revRestore | 17365 | 7 | — | 0230-area.js |
| revOpen | 17373 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17392 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17393 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17395 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17400 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17412 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17415 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17428 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17443 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17492 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17499 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17506 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17517 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17540 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17561 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17575 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17585 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17589 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17644 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17646 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17792 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17819 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17910 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18056 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18088 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18101 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18117 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18118 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18120 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18132 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18145 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18152 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18156 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18167 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18373 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18390 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18556 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18574 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18577 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18601 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18621 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18628 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18653 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18666 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18732 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18845 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18880 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18893 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18923 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18945 | 1 | — | 0260-volume.js |
| shapeTo3d | 18947 | 7 | — | 0260-volume.js |
| buildVolume3d | 18954 | 146 | — | 0260-volume.js |
| volumeAuto | 19102 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19114 | 7 | — | 0260-volume.js |
| drawSphere | 19123 | 26 | — | 0260-volume.js |
| clearVolume | 19150 | 8 | — | 0260-volume.js |
| setVolumeShade | 19160 | 15 | — | 0260-volume.js |
| solidNow | 19183 | 7 | — | 0260-volume.js |
| showSolidValues | 19190 | 17 | — | 0260-volume.js |
| solidRefresh | 19208 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19213 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19220 | 30 | — | 0260-volume.js |
| volumeSetup | 19251 | 10 | — | 0260-volume.js |
| realRegion | 19271 | 10 | — | 0260-volume.js |
| findRealRegion | 19281 | 58 | — | 0260-volume.js |
| signChanges | 19340 | 9 | — | 0260-volume.js |
| polar | 19349 | 1 | — | 0260-volume.js |
| regionExpr | 19352 | 6 | — | 0260-volume.js |
| regionNumeric | 19360 | 10 | — | 0260-volume.js |
| regionDigits | 19371 | 1 | — | 0260-volume.js |
| regionExact | 19377 | 1 | — | 0260-volume.js |
| regionIntegral | 19380 | 8 | — | 0260-volume.js |
| aboutValue | 19389 | 1 | — | 0260-volume.js |
| computeVolume | 19392 | 32 | — | 0260-volume.js |
| encOffer | 19427 | 9 | — | 0260-volume.js |
| computeSurface | 19438 | 71 | — | 0260-volume.js |
| encD | 19532 | 1 | — | 0260-volume.js |
| encGrid | 19534 | 5 | — | 0260-volume.js |
| encParts | 19540 | 22 | — | 0260-volume.js |
| encEdge | 19564 | 14 | — | 0260-volume.js |
| nearSimples | 19579 | 12 | — | 0260-volume.js |
| nearSimple | 19591 | 1 | — | 0260-volume.js |
| shiftSq | 19593 | 1 | — | 0260-volume.js |
| encValues | 19595 | 1 | — | 0260-volume.js |
| encRound | 19597 | 39 | — | 0260-volume.js |
| encRect | 19638 | 33 | — | 0260-volume.js |
| encSum | 19673 | 28 | — | 0260-volume.js |
| encNumeric | 19703 | 6 | — | 0260-volume.js |
| encText | 19710 | 12 | — | 0260-volume.js |
| encExpr | 19724 | 13 | — | 0260-volume.js |
| encIntegral | 19739 | 20 | — | 0260-volume.js |
| encRegion | 19762 | 34 | — | 0260-volume.js |
| computeEnclosed | 19797 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19887 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19888 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19901 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19913 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19934 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19936 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20036 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20109 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20126 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20126 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20128 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20136 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20151 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20159 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20165 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20200 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20210 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20222 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20306 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20312 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20321 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20400 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20402 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20411 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20436 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20467 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20533 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20553 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20566 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20577 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20578 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20584 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20642 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20643 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20643 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20644 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20645 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20646 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20647 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20684 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20698 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20699 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20705 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20729 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20738 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20773 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20780 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20783 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20790 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20808 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20815 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20843 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20850 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20855 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20856 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21046 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21059 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21109 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21117 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21133 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21167 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21185 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21186 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21193 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21199 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21211 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21216 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21231 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21250 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21271 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21321 | 10 | — | 0290-3d-plot-1.js |
| labText | 21332 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21335 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21336 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21347 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21362 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21367 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21386 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21401 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21430 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21432 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21434 | 1 | — | 0290-3d-plot-1.js |
| digits | 21436 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21446 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21450 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21457 | 29 | — | 0290-3d-plot-1.js |
| digText | 21487 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21496 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21498 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21500 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21504 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21516 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21596 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21605 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21621 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21628 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21801 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21828 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21857 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21878 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21890 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21903 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21916 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21974 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21977 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22006 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22084 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22115 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22156 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22201 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22208 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22214 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22223 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22228 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22234 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22235 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22236 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22240 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22241 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22242 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22250 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22302 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22326 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22383 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22413 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22446 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22470 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22477 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22536 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22543 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22754 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22773 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22816 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22819 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22820 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22822 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22826 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22832 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22947 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22996 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23016 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23151 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23164 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23221 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23342 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23507 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23550 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23751 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23772 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23774 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23785 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23804 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23835 | 1 | — | 0310-3d-plot-3.js |
| pp | 23837 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23840 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23847 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23857 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23864 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23902 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23942 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23950 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23957 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23987 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23989 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23996 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24013 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24027 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24102 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24217 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24287 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24316 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24369 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24394 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24453 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24465 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24717 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24721 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25508 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25521 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25542 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25573 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25793 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25794 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25796 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25805 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25806 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25808 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25811 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25812 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25818 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25829 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25830 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25843 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25876 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25890 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25910 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25933 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25957 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25977 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25994 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25999 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26005 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26019 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26020 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26037 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26063 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26077 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26101 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26114 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26141 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26684 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26690 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26694 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26695 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26696 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26702 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26721 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26779 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26783 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26789 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26797 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26810 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27015 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27072 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27075 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27078 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27079 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27080 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27106 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27113 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27125 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27134 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27154 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27177 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27183 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27187 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27206 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27244 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27288 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27322 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27324 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27325 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27331 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27333 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27345 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27358 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27370 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27381 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27400 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27413 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27435 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27442 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27454 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27459 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27504 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27532 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27547 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27595 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27843 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27868 | 14 | — | 0380-user-definitions.js |
| noteNames | 27883 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27902 | 8 | — | 0380-user-definitions.js |
| noArgument | 27911 | 1 | — | 0380-user-definitions.js |
| savedForm | 27913 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27918 | 30 | — | 0380-user-definitions.js |
| renameDef | 27952 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27963 | 5 | — | 0380-user-definitions.js |
| defsNow | 28001 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28007 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28023 | 1 | — | 0380-user-definitions.js |
| openDefs | 28024 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28179 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28187 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28206 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28234 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28244 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28245 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28254 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28265 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28275 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28319 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28340 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28352 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28365 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28378 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28379 | 28 | — | 0400-history-search-selection.js |
| selKey | 28412 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28413 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28437 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28462 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28470 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28499 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28507 | 12 | — | 0400-history-search-selection.js |
| selMore | 28519 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28592 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28597 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28609 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28610 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28626 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28635 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28665 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28679 | 7 | — | 0410-memory-keys.js |
| showMemory | 28686 | 10 | — | 0410-memory-keys.js |
| memOp | 28702 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28721 | 1 | — | 0410-memory-keys.js |
| memRecall | 28730 | 3 | — | 0410-memory-keys.js |
| memAdd | 28735 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28805 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28819 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28836 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28841 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28858 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28868 | 5 | — | 0420-what-is-new.js |
| CARDS | 28875 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28883 | 5 | — | 0420-what-is-new.js |
| closeNews | 28890 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28891 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28935 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28958 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28959 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28962 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28973 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28975 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29003 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29009 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29017 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29022 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29031 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29081 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29083 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29099 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29109 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29119 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29127 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29129 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29150 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29172 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29190 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29199 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29216 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29219 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29225 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29234 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29244 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29255 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29280 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29284 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29291 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29312 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29313 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29327 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29333 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29339 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29354 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29458 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29465 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29493 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29499 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29508 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29515 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29522 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29528 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29533 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29538 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29539 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29540 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29549 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29554 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29565 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29572 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29596 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29599 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29616 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29647 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29657 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29662 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29665 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29668 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29672 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29683 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29702 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29924 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29941 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29943 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29951 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29955 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29962 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29971 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29978 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29985 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30008 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30009 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30013 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30025 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30039 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30101 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30134 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30221 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30234 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30271 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30273 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30275 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30278 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30285 | 1 | — | 0440-everyday-calculations.js |
| grown | 30288 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30290 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30369 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30371 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30410 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30417 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30419 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30426 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30441 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30458 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30463 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30522 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30532 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30542 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30640 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30714 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30763 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30840 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30884 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30894 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30954 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30961 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30963 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30983 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30984 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30985 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30987 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30991 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31037 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31052 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31056 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31062 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31068 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31115 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31131 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31133 | 5 | — | 0460-statistics-1.js |
| statNum | 31139 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31154 | 5 | — | 0460-statistics-1.js |
| statVal | 31163 | 4 | — | 0460-statistics-1.js |
| statPlain | 31175 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31186 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31198 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31210 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31223 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31230 | 4 | — | 0460-statistics-1.js |
| statMedian | 31240 | 1 | — | 0460-statistics-1.js |
| statSum | 31244 | 5 | — | 0460-statistics-1.js |
| statOne | 31250 | 17 | — | 0460-statistics-1.js |
| allSame | 31270 | 1 | — | 0460-statistics-1.js |
| statLine | 31273 | 17 | — | 0460-statistics-1.js |
| statR2 | 31292 | 10 | — | 0460-statistics-1.js |
| statModels | 31303 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31420 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31434 | 1 | — | 0460-statistics-1.js |
| notePut | 31435 | 1 | — | 0460-statistics-1.js |
| noteSum | 31436 | 1 | — | 0460-statistics-1.js |
| cellPut | 31439 | 1 | — | 0460-statistics-1.js |
| cellSum | 31440 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31441 | 21 | — | 0460-statistics-1.js |
| slipKey | 31490 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31492 | 155 | — | 0460-statistics-1.js |
| importDecode | 31662 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31680 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31701 | 7 | — | 0460-statistics-1.js |
| importParse | 31709 | 33 | — | 0460-statistics-1.js |
| importFailText | 31742 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31755 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31770 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31846 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31870 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31876 | 2 | — | 0460-statistics-1.js |
| noteWord | 31880 | 1 | — | 0460-statistics-1.js |
| noteUses | 31882 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31896 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32586 | 9 | — | 0470-statistics-2.js |
| DISTS | 32596 | 7 | — | 0470-statistics-2.js |
| distCheck | 32605 | 7 | — | 0470-statistics-2.js |
| distPdf | 32613 | 14 | — | 0470-statistics-2.js |
| distMoments | 32648 | 7 | — | 0470-statistics-2.js |
| distRange | 32655 | 8 | — | 0470-statistics-2.js |
| distExpr | 32669 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32684 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32704 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32747 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32775 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32791 | 8 | — | 0470-statistics-2.js |
| tickNum | 32799 | 1 | — | 0470-statistics-2.js |
| binStep | 32803 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32814 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32816 | 1 | — | 0470-statistics-2.js |
| statsNow | 32822 | 1 | — | 0470-statistics-2.js |
| statsWith | 32829 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32841 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32864 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32878 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33632 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33638 | 5 | — | 0470-statistics-2.js |
| unitKind | 33653 | 1 | — | 0470-statistics-2.js |
| convUnits | 33656 | 1 | — | 0470-statistics-2.js |
| unitShort | 33658 | 1 | — | 0470-statistics-2.js |
| unitName | 33660 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33662 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33663 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33665 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33667 | 4 | — | 0470-statistics-2.js |
| plainText | 33677 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33679 | 6 | — | 0470-statistics-2.js |
| currencySign | 33686 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33693 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33695 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33698 | 1 | — | 0470-statistics-2.js |
| unitParts | 33700 | 12 | — | 0470-statistics-2.js |
| unitWords | 33713 | 1 | — | 0470-statistics-2.js |
| unitFind | 33715 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33737 | 33 | — | 0470-statistics-2.js |
| openConverter | 33772 | 5 | — | 0470-statistics-2.js |
| convertPane | 33784 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33791 | 256 | — | 0470-statistics-2.js |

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
| parseHistoryFile | 37783 | 94 | — | 0550-export.js |
| histCsvKey | 37902 | 1 | — | 0550-export.js |
| readHistoryFile | 37911 | 85 | histPinned | 0550-export.js |
| historyFileText | 38000 | 1 | — | 0550-export.js |
| exportHistory | 38003 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38027 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38032 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38040 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38050 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38056 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38065 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38083 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38113 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38136 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38148 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38159 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38197 | 7 | — | 0570-back-pause.js |
| resetKeys | 38208 | 5 | — | 0570-back-pause.js |
| resetSheet | 38213 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38238 | 12 | — | 0570-back-pause.js |
| undoReady | 38252 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38256 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38258 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38261 | 7 | — | 0570-back-pause.js |
| resetAll | 38268 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38298 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38307 | 23 | — | 0570-back-pause.js |
| defsOf | 38330 | 1 | — | 0570-back-pause.js |
| namesGone | 38332 | 10 | — | 0570-back-pause.js |
| putBackLater | 38345 | 7 | — | 0570-back-pause.js |
| lostSheet | 38354 | 10 | — | 0570-back-pause.js |
| resetUndo | 38364 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38425 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38434 | 4 | — | 0570-back-pause.js |
| plainObj | 38438 | 1 | — | 0570-back-pause.js |
| keptInner | 38440 | 1 | — | 0570-back-pause.js |
| nameOk | 38442 | 1 | — | 0570-back-pause.js |
| textOk | 38443 | 1 | — | 0570-back-pause.js |
| defVarOk | 38444 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38445 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38448 | 2 | — | 0570-back-pause.js |
| backupValue | 38451 | 57 | — | 0570-back-pause.js |
| backupCheck | 38511 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38560 | 4 | — | 0570-back-pause.js |
| utf8Size | 38585 | 10 | — | 0570-back-pause.js |
| megabytes | 38595 | 1 | — | 0570-back-pause.js |
| groupedInt | 38596 | 1 | — | 0570-back-pause.js |
| backupOver | 38598 | 35 | — | 0570-back-pause.js |
| backupData | 38634 | 24 | — | 0570-back-pause.js |
| backupExport | 38658 | 31 | — | 0570-back-pause.js |
| backupSaved | 38690 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38704 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38722 | 13 | — | 0570-back-pause.js |
| backupArrived | 38736 | 7 | — | 0570-back-pause.js |
| backupSheet | 38744 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38774 | 1 | — | 0570-back-pause.js |
| defineEach | 38776 | 13 | — | 0570-back-pause.js |
| backupApply | 38789 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38840 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38841 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38874 | 3 | — | 0580-boot.js |
| activeSkin | 38877 | 1 | — | 0580-boot.js |
| skinFace | 38879 | 6 | — | 0580-boot.js |
| openSettingAt | 38886 | 8 | — | 0580-boot.js |
| openThemes | 38895 | 5 | — | 0580-boot.js |
| closeSkinTip | 38905 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38906 | 21 | skinTip | 0580-boot.js |
| tellBars | 38930 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38940 | 7 | — | 0580-boot.js |
| addKeyHint | 38948 | 4 | — | 0580-boot.js |
| syncKeyHints | 38952 | 6 | — | 0580-boot.js |
| fitKeyHints | 38960 | 13 | — | 0580-boot.js |
| applyTheme | 38974 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39005 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39030 | 19 | — | 0580-boot.js |
| chooseLanguage | 39052 | 5 | — | 0580-boot.js |
| langAutoLabel | 39058 | 5 | — | 0580-boot.js |
| langAutoNote | 39063 | 1 | — | 0580-boot.js |
| setLanguage | 39064 | 25 | — | 0580-boot.js |
| boot | 39113 | 29 | — | 0580-boot.js |
| startupMark | 39147 | 8 | — | 0580-boot.js |
| startEngine | 39155 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
