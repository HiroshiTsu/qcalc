# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,245、ページの関数の一番上の関数 1,802、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24740 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32900 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31918 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26160 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5744 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33813 | 257 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24484 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27614 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29721 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14809 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36669 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18192 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26829 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23569 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9716 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20875 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34961 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22562 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21647 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18415 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12231 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23361 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31511 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28043 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18979 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34657 | 146 | tools | 0480-tools-1.js |
| revShells | 17671 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17935 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5054 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15513 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12401 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1886 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2881 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1708 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11458 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1893 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2386 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28224 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8831 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2848 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28337 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31790 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1890 | 57 | 2 | keepLine, releaseKept |
| histSel | 1868 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1895 | 8 | 2 | liveCell, liveCellOff |
| page | 2177 | 8 | 2 | setPage, settingsChanged |
| sugData | 13551 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1870 | 5 | 2 | memAdd, memOp |
| backupTip | 38866 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1868 | 4 | 2 | closeNews, showNews |
| fromBand | 1896 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5673 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5673 | 3 | 2 | commit, commitWork |
| skinTip | 38931 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1868 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1895 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1966 | 2 | 2 | autoFold, foldKeys |
| refitT | 864 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 948 | 1 | 2 | openSettings, saveSettings |
| livePending | 1894 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3601 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5673 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12890 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13551 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37560 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38174 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29137 | 4 | 1 | digitsMark |
| histReveal | 1899 | 3 | 1 | revealHistLine |
| pinch | 2026 | 3 | 1 | bindPinch |
| engineName | 37074 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1894 | 2 | 1 | showPreview |
| progEl | 2558 | 2 | 1 | progBand |
| rpnEl | 2758 | 2 | 1 | rpnPaint |
| previewTimer | 3601 | 2 | 1 | exprChanged |
| busyTimer | 5673 | 2 | 1 | commitWork |
| flashTimer | 6037 | 2 | 1 | flashRecorded |
| iRad | 15924 | 2 | 1 | computeCurveSolid |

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
| unanswered | 5731 | 7 | — | 0100-giac-1.js |
| exactCame | 5741 | 3 | — | 0100-giac-1.js |
| commitWork | 5744 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6029 | 1 | — | 0100-giac-1.js |
| keptStale | 6030 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6034 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6038 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6048 | 12 | — | 0100-giac-1.js |
| keepLine | 6060 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6101 | 20 | — | 0100-giac-1.js |
| releaseKept | 6123 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6155 | 1 | — | 0100-giac-1.js |
| keptCut | 6162 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6213 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6238 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6271 | 16 | — | 0100-giac-1.js |
| definitionKept | 6289 | 23 | — | 0100-giac-1.js |
| definitionMade | 6312 | 11 | — | 0100-giac-1.js |
| setInput | 6323 | 12 | — | 0100-giac-1.js |
| hasAns | 6341 | 1 | — | 0110-giac-2.js |
| ansResolved | 6342 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6363 | 7 | — | 0110-giac-2.js |
| announce | 6395 | 7 | — | 0110-giac-2.js |
| formBoxes | 6428 | 1 | — | 0110-giac-2.js |
| cfRow | 6430 | 1 | — | 0110-giac-2.js |
| cfCol | 6431 | 1 | — | 0110-giac-2.js |
| cfOp | 6432 | 1 | — | 0110-giac-2.js |
| cfBig | 6433 | 1 | — | 0110-giac-2.js |
| cfT | 6434 | 1 | — | 0110-giac-2.js |
| cfLbl | 6435 | 1 | — | 0110-giac-2.js |
| textWidth | 6535 | 1 | — | 0110-giac-2.js |
| cfTeX | 6537 | 1 | — | 0110-giac-2.js |
| renderTeX | 6538 | 4 | — | 0110-giac-2.js |
| scanBox | 6546 | 11 | — | 0110-giac-2.js |
| boxText | 6558 | 5 | — | 0110-giac-2.js |
| asUnknown | 6566 | 5 | — | 0110-giac-2.js |
| formUnknown | 6574 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6576 | 9 | — | 0110-giac-2.js |
| formVar | 6586 | 5 | — | 0110-giac-2.js |
| formValue | 6591 | 10 | — | 0110-giac-2.js |
| eqNames | 6602 | 4 | — | 0110-giac-2.js |
| countEq | 6606 | 1 | — | 0110-giac-2.js |
| formProblems | 6608 | 36 | — | 0110-giac-2.js |
| formMissing | 6645 | 9 | — | 0110-giac-2.js |
| openForm | 6655 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6778 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6840 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6864 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6914 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6918 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6953 | 7 | — | 0110-giac-2.js |
| showCellPos | 6960 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6965 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6994 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7004 | 1 | — | 0110-giac-2.js |
| buildEquations | 7005 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7039 | 2 | — | 0110-giac-2.js |
| removeEquation | 7041 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7052 | 6 | — | 0110-giac-2.js |
| eqSide | 7059 | 5 | — | 0110-giac-2.js |
| solveExpr | 7064 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7078 | 4 | — | 0110-giac-2.js |
| closeForm | 7082 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7094 | 4 | — | 0110-giac-2.js |
| focusBox | 7101 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7110 | 11 | — | 0110-giac-2.js |
| formEnter | 7124 | 17 | — | 0110-giac-2.js |
| formChanged | 7141 | 68 | — | 0110-giac-2.js |
| revealResult | 7213 | 14 | — | 0110-giac-2.js |
| formInsert | 7228 | 17 | — | 0110-giac-2.js |
| formCalculate | 7245 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7278 | 8 | — | 0110-giac-2.js |
| formRestore | 7286 | 8 | — | 0110-giac-2.js |
| formRemember | 7295 | 19 | — | 0110-giac-2.js |
| keepDraft | 7317 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7322 | 5 | — | 0110-giac-2.js |
| formStep | 7328 | 14 | — | 0110-giac-2.js |
| formClear | 7342 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7353 | 23 | — | 0110-giac-2.js |
| matrixCells | 7377 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7387 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7400 | 8 | — | 0110-giac-2.js |
| tableIn | 7417 | 18 | — | 0110-giac-2.js |
| splitRow | 7435 | 1 | — | 0110-giac-2.js |
| pasteValue | 7451 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7459 | 10 | — | 0110-giac-2.js |
| pastedValues | 7470 | 7 | — | 0110-giac-2.js |
| pastedCells | 7478 | 8 | — | 0110-giac-2.js |
| pasteText | 7488 | 6 | — | 0110-giac-2.js |
| clipApi | 7497 | 1 | — | 0110-giac-2.js |
| clipShow | 7500 | 4 | — | 0110-giac-2.js |
| clipLook | 7504 | 8 | — | 0110-giac-2.js |
| clipPaste | 7512 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7525 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7594 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7603 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7632 | 27 | — | 0110-giac-2.js |
| parseBlock | 7660 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7674 | 21 | — | 0110-giac-2.js |
| formPaste | 7695 | 28 | — | 0110-giac-2.js |
| splitTop | 7725 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7736 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7779 | 9 | — | 0110-giac-2.js |
| hasX | 7794 | 1 | — | 0110-giac-2.js |
| r6 | 7795 | 1 | — | 0110-giac-2.js |
| eqVars | 7796 | 4 | — | 0110-giac-2.js |
| formGraphable | 7800 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7820 | 12 | — | 0110-giac-2.js |
| around | 7832 | 1 | — | 0110-giac-2.js |
| pairText | 7834 | 1 | — | 0110-giac-2.js |
| formGraph | 7835 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7919 | 11 | — | 0120-giac-3.js |
| plotSystem | 7931 | 15 | — | 0120-giac-3.js |
| matrixRows | 7957 | 15 | — | 0120-giac-3.js |
| graphRoute | 7972 | 39 | — | 0120-giac-3.js |
| graphOf | 8011 | 23 | — | 0120-giac-3.js |
| graphLabel | 8035 | 2 | — | 0120-giac-3.js |
| plottable | 8042 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8051 | 1 | — | 0120-giac-3.js |
| beforeClose | 8053 | 4 | — | 0120-giac-3.js |
| selectBox | 8059 | 17 | — | 0120-giac-3.js |
| firstPart | 8078 | 1 | — | 0120-giac-3.js |
| referenceParts | 8092 | 1 | — | 0120-giac-3.js |
| referenceText | 8093 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8094 | 1 | — | 0120-giac-3.js |
| lineRefs | 8096 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8097 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8124 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8146 | 1 | — | 0120-giac-3.js |
| asValue | 8149 | 1 | — | 0120-giac-3.js |
| refsPut | 8151 | 23 | — | 0120-giac-3.js |
| putAns | 8180 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8191 | 1 | — | 0120-giac-3.js |
| isOwnName | 8202 | 1 | — | 0120-giac-3.js |
| ansApart | 8203 | 1 | — | 0120-giac-3.js |
| ansFixed | 8204 | 12 | — | 0120-giac-3.js |
| ansNot | 8216 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8230 | 1 | — | 0120-giac-3.js |
| hasConstant | 8263 | 4 | — | 0120-giac-3.js |
| rowValue | 8268 | 9 | — | 0120-giac-3.js |
| insertText | 8281 | 1 | — | 0120-giac-3.js |
| wrapValue | 8282 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8285 | 7 | — | 0120-giac-3.js |
| roundHowText | 8293 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8299 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8305 | 1 | — | 0120-giac-3.js |
| sureZeros | 8310 | 5 | — | 0120-giac-3.js |
| farFrom | 8316 | 8 | — | 0120-giac-3.js |
| halfUlp | 8325 | 1 | — | 0120-giac-3.js |
| keptValue | 8333 | 10 | — | 0120-giac-3.js |
| applyUnc | 8345 | 1 | — | 0120-giac-3.js |
| settlePM | 8350 | 1 | — | 0120-giac-3.js |
| settleUnc | 8355 | 23 | — | 0120-giac-3.js |
| pmRight | 8395 | 1 | — | 0120-giac-3.js |
| lossKind | 8396 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8411 | 1 | — | 0120-giac-3.js |
| lossFound | 8415 | 18 | — | 0120-giac-3.js |
| settleLoss | 8435 | 35 | — | 0120-giac-3.js |
| lossPreview | 8472 | 6 | — | 0120-giac-3.js |
| decParts | 8480 | 1 | — | 0120-giac-3.js |
| sigDigits | 8482 | 1 | — | 0120-giac-3.js |
| roundSig | 8484 | 1 | — | 0120-giac-3.js |
| decAgree | 8486 | 1 | — | 0120-giac-3.js |
| curPrecision | 8488 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8492 | 1 | — | 0120-giac-3.js |
| ansBack | 8508 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8526 | 1 | — | 0120-giac-3.js |
| bigGet | 8532 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8535 | 1 | — | 0120-giac-3.js |
| bigTried | 8536 | 1 | — | 0120-giac-3.js |
| hpGet | 8537 | 1 | — | 0120-giac-3.js |
| selUnc | 8541 | 5 | — | 0120-giac-3.js |
| lineUsable | 8547 | 1 | — | 0120-giac-3.js |
| refApprox | 8549 | 7 | — | 0120-giac-3.js |
| refineRefs | 8560 | 36 | — | 0120-giac-3.js |
| askExact | 8606 | 8 | — | 0120-giac-3.js |
| askValue | 8614 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8630 | 23 | — | 0120-giac-3.js |
| knowSure | 8655 | 26 | — | 0120-giac-3.js |
| sureRefs | 8682 | 6 | — | 0120-giac-3.js |
| lineAgain | 8693 | 1 | — | 0120-giac-3.js |
| ungrouped | 8694 | 1 | — | 0120-giac-3.js |
| bigExact | 8695 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8736 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8748 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8754 | 4 | — | 0120-giac-3.js |
| insertResult | 8759 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8798 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8807 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8809 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8815 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8816 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8824 | 1 | — | 0120-giac-3.js |
| renderHistory | 8832 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8871 | 4 | — | 0120-giac-3.js |
| drawOlder | 8875 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8890 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8894 | 12 | — | 0120-giac-3.js |
| historyItem | 8907 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8970 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8996 | 16 | — | 0120-giac-3.js |
| oneItems | 9019 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9020 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9021 | 11 | — | 0120-giac-3.js |
| oneLines | 9032 | 14 | — | 0120-giac-3.js |
| edgeFade | 9048 | 6 | — | 0120-giac-3.js |
| fadeSel | 9058 | 1 | — | 0120-giac-3.js |
| fadesIn | 9059 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9072 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9084 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9115 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9167 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9168 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9176 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9211 | 1 | — | 0120-giac-3.js |
| historyMenu | 9212 | 93 | — | 0120-giac-3.js |
| functionOfX | 9308 | 8 | — | 0120-giac-3.js |
| outerParens | 9317 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9336 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9395 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9405 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9415 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9428 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9433 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9445 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9447 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9460 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9463 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9483 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9489 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9490 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9497 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9527 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9528 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9532 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9550 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9668 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9716 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9907 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9969 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10004 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10025 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11139 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11153 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11156 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11162 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11163 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11180 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11184 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11185 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11197 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11207 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11269 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11309 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11442 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11484 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11491 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11492 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11504 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11505 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11506 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11507 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11513 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11539 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11553 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11560 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11576 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11645 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11687 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11696 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11705 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11714 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11724 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11740 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11748 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11754 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11770 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11775 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11787 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11788 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11790 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11793 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11799 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11812 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11813 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11815 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11822 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11840 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11851 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11856 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11877 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11887 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11897 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11904 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11912 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11913 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11962 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11966 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11976 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12025 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12043 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12044 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12045 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12046 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12049 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12054 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12061 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12064 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12077 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12079 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12090 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12098 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12126 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12128 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12142 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12158 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12192 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12206 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12213 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12214 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12226 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12231 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12393 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12403 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12421 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12430 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12451 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12457 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12478 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12484 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12494 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12509 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12541 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12546 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12585 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12615 | 4 | — | 0150-a-line-of-the.js |
| layers | 12619 | 17 | — | 0150-a-line-of-the.js |
| panel | 12638 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12683 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12758 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12766 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12783 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12834 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12864 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12891 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12896 | 14 | — | 0160-examples.js |
| runStarter | 12910 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12920 | 1 | — | 0160-examples.js |
| useExample | 13062 | 4 | — | 0160-examples.js |
| openExamples | 13066 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13102 | 8 | — | 0170-catalogs.js |
| readCatalog | 13117 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13172 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13180 | 7 | — | 0170-catalogs.js |
| catName | 13228 | 1 | — | 0170-catalogs.js |
| openCatalog | 13390 | 68 | — | 0170-catalogs.js |
| localName | 13463 | 8 | — | 0170-catalogs.js |
| catalogRow | 13471 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13511 | 6 | — | 0170-catalogs.js |
| argSep | 13519 | 1 | — | 0170-catalogs.js |
| syntaxText | 13520 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13531 | 4 | — | 0170-catalogs.js |
| useItem | 13535 | 5 | — | 0170-catalogs.js |
| unitText | 13578 | 5 | — | 0170-catalogs.js |
| loadSugData | 13583 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13590 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13618 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13634 | 15 | — | 0170-catalogs.js |
| unitsIn | 13651 | 14 | — | 0170-catalogs.js |
| unitNote | 13665 | 1 | — | 0170-catalogs.js |
| conversionChips | 13703 | 13 | — | 0170-catalogs.js |
| nameChips | 13718 | 40 | — | 0170-catalogs.js |
| unitCategory | 13759 | 4 | — | 0170-catalogs.js |
| showSuggest | 13763 | 11 | — | 0170-catalogs.js |
| applySuggest | 13775 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13802 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13844 | 62 | — | 0170-catalogs.js |
| argContext | 13912 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13930 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13967 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13999 | 1 | — | 0180-plot.js |
| topParts | 14001 | 12 | — | 0180-plot.js |
| topEquals | 14014 | 9 | — | 0180-plot.js |
| polarText | 14024 | 1 | — | 0180-plot.js |
| lineItems | 14026 | 28 | — | 0180-plot.js |
| equal2dKey | 14058 | 1 | — | 0180-plot.js |
| equal2dFor | 14059 | 9 | — | 0180-plot.js |
| plotItems | 14068 | 7 | — | 0180-plot.js |
| itemDefines | 14078 | 1 | — | 0180-plot.js |
| boxKind | 14093 | 1 | — | 0180-plot.js |
| tRange | 14095 | 1 | — | 0180-plot.js |
| sampleCurve | 14097 | 28 | — | 0180-plot.js |
| marchCells | 14127 | 48 | — | 0180-plot.js |
| gridAxis | 14175 | 1 | — | 0180-plot.js |
| computeImplicit | 14177 | 50 | — | 0180-plot.js |
| implicitWindow | 14228 | 8 | — | 0180-plot.js |
| shownExpr | 14239 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14251 | 1 | — | 0190-sliders.js |
| fkLetters | 14254 | 4 | — | 0190-sliders.js |
| sliderLetters | 14258 | 10 | — | 0190-sliders.js |
| withSliders | 14269 | 4 | — | 0190-sliders.js |
| sliderOf | 14276 | 9 | — | 0190-sliders.js |
| sliderSet | 14285 | 5 | — | 0190-sliders.js |
| sliderValues | 14290 | 5 | — | 0190-sliders.js |
| sliderShown | 14295 | 1 | — | 0190-sliders.js |
| sliderBox | 14298 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14426 | 22 | — | 0190-sliders.js |
| sliderGif | 14450 | 39 | — | 0190-sliders.js |
| frameWithBand | 14490 | 12 | — | 0190-sliders.js |
| closedCurve | 14504 | 6 | — | 0190-sliders.js |
| selfCrossings | 14516 | 35 | — | 0190-sliders.js |
| crossesItself | 14551 | 40 | — | 0190-sliders.js |
| polarCover | 14600 | 42 | — | 0190-sliders.js |
| overlapShare | 14642 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14682 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14713 | 1 | — | 0190-sliders.js |
| curveValue | 14714 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14735 | 23 | — | 0190-sliders.js |
| computeCurves | 14758 | 12 | — | 0190-sliders.js |
| curvesBox | 14771 | 8 | — | 0190-sliders.js |
| drawCurves | 14779 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14799 | 10 | — | 0190-sliders.js |
| openPlot | 14809 | 213 | — | 0190-sliders.js |
| openPlotWith | 15030 | 30 | — | 0190-sliders.js |
| askEngine | 15065 | 4 | — | 0190-sliders.js |
| askNumber | 15074 | 4 | — | 0190-sliders.js |
| askText | 15080 | 1 | — | 0190-sliders.js |
| withoutC | 15084 | 8 | — | 0190-sliders.js |
| applyPending | 15093 | 45 | — | 0190-sliders.js |
| compute | 15138 | 98 | — | 0190-sliders.js |
| autoView | 15236 | 50 | — | 0190-sliders.js |
| ctlRoom | 15287 | 4 | — | 0190-sliders.js |
| withoutRoom | 15292 | 5 | — | 0190-sliders.js |
| gifRoom | 15298 | 5 | — | 0190-sliders.js |
| niceStep | 15303 | 6 | — | 0190-sliders.js |
| fmt | 15310 | 7 | — | 0190-sliders.js |
| gridValues | 15319 | 8 | — | 0190-sliders.js |
| viewOk | 15328 | 4 | — | 0190-sliders.js |
| draw | 15332 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15443 | 27 | — | 0190-sliders.js |
| shortValue | 15472 | 10 | — | 0190-sliders.js |
| zoom | 15482 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15513 | 134 | — | 0190-sliders.js |
| showPoint | 15647 | 22 | — | 0190-sliders.js |
| setItems | 15670 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15702 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15750 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15751 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15756 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15772 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15776 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15777 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15792 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15821 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15835 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15860 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15922 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15927 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15928 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15930 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15934 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15946 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15960 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15966 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15975 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16001 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16019 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16043 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16055 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16064 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16067 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16069 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16077 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16097 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16120 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16128 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16130 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16144 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16170 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16172 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16178 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16193 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16201 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16203 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16223 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16246 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16252 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16259 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16281 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16312 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16318 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16328 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16360 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16380 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16382 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16392 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16410 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16418 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16425 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16442 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16454 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16467 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16469 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16474 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16480 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16481 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16483 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16484 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16491 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16501 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16509 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16561 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16582 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16587 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16595 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16610 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16642 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16711 | 65 | — | 0230-area.js |
| syncAreaBox | 16777 | 8 | — | 0230-area.js |
| setAreaOpen | 16787 | 11 | — | 0230-area.js |
| revToggled | 16800 | 11 | — | 0230-area.js |
| revFailed | 16819 | 6 | — | 0230-area.js |
| revLit | 16825 | 1 | — | 0230-area.js |
| revTo3d | 16826 | 25 | — | 0230-area.js |
| revHint | 16853 | 13 | — | 0230-area.js |
| revReady | 16868 | 7 | — | 0230-area.js |
| buildShapes | 16879 | 27 | — | 0230-area.js |
| buildShapes2d | 16906 | 1 | — | 0230-area.js |
| drawShape2d | 16909 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16921 | 23 | — | 0230-area.js |
| areaG | 16944 | 1 | — | 0230-area.js |
| areaTyped | 16948 | 1 | — | 0230-area.js |
| areaPairChanged | 16949 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17021 | 16 | — | 0230-area.js |
| findCrossings | 17041 | 44 | — | 0230-area.js |
| crossingsOver | 17088 | 12 | — | 0230-area.js |
| short | 17101 | 1 | — | 0230-area.js |
| splitRoots | 17103 | 8 | — | 0230-area.js |
| computeArea | 17114 | 12 | — | 0230-area.js |
| areaNotDrawn | 17127 | 10 | — | 0230-area.js |
| areaKey | 17138 | 4 | — | 0230-area.js |
| showAreaMode | 17142 | 7 | — | 0230-area.js |
| setAreaMode | 17149 | 11 | — | 0230-area.js |
| revealArea | 17161 | 9 | — | 0230-area.js |
| computeAreaOnly | 17171 | 95 | — | 0230-area.js |
| seriesY | 17268 | 11 | — | 0230-area.js |
| drawArea | 17279 | 88 | — | 0230-area.js |
| fmtK | 17368 | 5 | — | 0230-area.js |
| revState | 17374 | 4 | — | 0230-area.js |
| revUndoable | 17378 | 12 | — | 0230-area.js |
| revRestore | 17390 | 7 | — | 0230-area.js |
| revOpen | 17398 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17417 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17418 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17420 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17425 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17437 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17440 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17453 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17468 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17517 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17524 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17531 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17542 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17565 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17586 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17600 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17610 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17614 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17669 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17671 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17817 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17844 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17935 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18081 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18113 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18126 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18142 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18143 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18145 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18157 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18170 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18177 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18181 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18192 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18398 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18415 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18581 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18599 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18602 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18626 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18646 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18653 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18678 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18691 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18757 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18870 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18905 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18918 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18948 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18970 | 1 | — | 0260-volume.js |
| shapeTo3d | 18972 | 7 | — | 0260-volume.js |
| buildVolume3d | 18979 | 146 | — | 0260-volume.js |
| volumeAuto | 19127 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19139 | 7 | — | 0260-volume.js |
| drawSphere | 19148 | 26 | — | 0260-volume.js |
| clearVolume | 19175 | 8 | — | 0260-volume.js |
| setVolumeShade | 19185 | 15 | — | 0260-volume.js |
| solidNow | 19208 | 7 | — | 0260-volume.js |
| showSolidValues | 19215 | 17 | — | 0260-volume.js |
| solidRefresh | 19233 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19238 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19245 | 30 | — | 0260-volume.js |
| volumeSetup | 19276 | 10 | — | 0260-volume.js |
| realRegion | 19296 | 10 | — | 0260-volume.js |
| findRealRegion | 19306 | 58 | — | 0260-volume.js |
| signChanges | 19365 | 9 | — | 0260-volume.js |
| polar | 19374 | 1 | — | 0260-volume.js |
| regionExpr | 19377 | 6 | — | 0260-volume.js |
| regionNumeric | 19385 | 10 | — | 0260-volume.js |
| regionDigits | 19396 | 1 | — | 0260-volume.js |
| regionExact | 19402 | 1 | — | 0260-volume.js |
| regionIntegral | 19405 | 8 | — | 0260-volume.js |
| aboutValue | 19414 | 1 | — | 0260-volume.js |
| computeVolume | 19417 | 32 | — | 0260-volume.js |
| encOffer | 19452 | 9 | — | 0260-volume.js |
| computeSurface | 19463 | 71 | — | 0260-volume.js |
| encD | 19557 | 1 | — | 0260-volume.js |
| encGrid | 19559 | 5 | — | 0260-volume.js |
| encParts | 19565 | 22 | — | 0260-volume.js |
| encEdge | 19589 | 14 | — | 0260-volume.js |
| nearSimples | 19604 | 12 | — | 0260-volume.js |
| nearSimple | 19616 | 1 | — | 0260-volume.js |
| shiftSq | 19618 | 1 | — | 0260-volume.js |
| encValues | 19620 | 1 | — | 0260-volume.js |
| encRound | 19622 | 39 | — | 0260-volume.js |
| encRect | 19663 | 33 | — | 0260-volume.js |
| encSum | 19698 | 28 | — | 0260-volume.js |
| encNumeric | 19728 | 6 | — | 0260-volume.js |
| encText | 19735 | 12 | — | 0260-volume.js |
| encExpr | 19749 | 13 | — | 0260-volume.js |
| encIntegral | 19764 | 20 | — | 0260-volume.js |
| encRegion | 19787 | 34 | — | 0260-volume.js |
| computeEnclosed | 19822 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19912 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19913 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19926 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19938 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19959 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19961 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20061 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20134 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20151 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20151 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20153 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20161 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20176 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20184 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20190 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20225 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20235 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20247 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20331 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20337 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20346 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20425 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20427 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20436 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20461 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20492 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20558 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20578 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20591 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20602 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20603 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20609 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20667 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20668 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20668 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20669 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20670 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20671 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20672 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20709 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20723 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20724 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20730 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20754 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20763 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20798 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20805 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20808 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20815 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20833 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20840 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20868 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20874 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20875 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21065 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21078 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21128 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21136 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21152 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21186 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21204 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21205 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21212 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21218 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21230 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21235 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21250 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21269 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21290 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21340 | 10 | — | 0290-3d-plot-1.js |
| labText | 21351 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21354 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21355 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21366 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21381 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21386 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21405 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21420 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21449 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21451 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21453 | 1 | — | 0290-3d-plot-1.js |
| digits | 21455 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21465 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21469 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21476 | 29 | — | 0290-3d-plot-1.js |
| digText | 21506 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21515 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21517 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21519 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21523 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21535 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21615 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21624 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21640 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21647 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21820 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21847 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21876 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21897 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21909 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21922 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21935 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21993 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21996 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22025 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22103 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22134 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22175 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22220 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22227 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22233 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22242 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22247 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22253 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22254 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22255 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22259 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22260 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22261 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22269 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22321 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22345 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22402 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22432 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22465 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22489 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22496 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22555 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22562 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22773 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22792 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22835 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22838 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22839 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22841 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22845 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22851 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22966 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23015 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23035 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23170 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23183 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23240 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23361 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23526 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23569 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23770 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23791 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23793 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23804 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23823 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23854 | 1 | — | 0310-3d-plot-3.js |
| pp | 23856 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23859 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23866 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23876 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23883 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23921 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23961 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23969 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23976 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24006 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24008 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24015 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24032 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24046 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24121 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24236 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24306 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24335 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24388 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24413 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24472 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24484 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24736 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24740 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25527 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25540 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25561 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25592 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25812 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25813 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25815 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25824 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25825 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25827 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25830 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25831 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25837 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25848 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25849 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25862 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25895 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25909 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25929 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25952 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25976 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25996 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26013 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26018 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26024 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26038 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26039 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26056 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26082 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26096 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26120 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26133 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26160 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26703 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26709 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26713 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26714 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26715 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26721 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26740 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26798 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26802 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26808 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26816 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26829 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27034 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27091 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27094 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27097 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27098 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27099 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27125 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27132 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27144 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27153 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27173 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27196 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27202 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27206 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27225 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27263 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27307 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27341 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27343 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27344 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27350 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27352 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27364 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27377 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27389 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27400 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27419 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27432 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27454 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27461 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27473 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27478 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27523 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27551 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27566 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27614 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27862 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27887 | 14 | — | 0380-user-definitions.js |
| noteNames | 27902 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27921 | 8 | — | 0380-user-definitions.js |
| noArgument | 27930 | 1 | — | 0380-user-definitions.js |
| savedForm | 27932 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27937 | 30 | — | 0380-user-definitions.js |
| renameDef | 27971 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27982 | 5 | — | 0380-user-definitions.js |
| defsNow | 28020 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28026 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28042 | 1 | — | 0380-user-definitions.js |
| openDefs | 28043 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28198 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28206 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28225 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28253 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28263 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28264 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28273 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28284 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28294 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28338 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28359 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28371 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28384 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28397 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28398 | 28 | — | 0400-history-search-selection.js |
| selKey | 28431 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28432 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28456 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28481 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28489 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28518 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28526 | 12 | — | 0400-history-search-selection.js |
| selMore | 28538 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28611 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28616 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28628 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28629 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28645 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28654 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28684 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28698 | 7 | — | 0410-memory-keys.js |
| showMemory | 28705 | 10 | — | 0410-memory-keys.js |
| memOp | 28721 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28740 | 1 | — | 0410-memory-keys.js |
| memRecall | 28749 | 3 | — | 0410-memory-keys.js |
| memAdd | 28754 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28824 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28838 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28855 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28860 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28877 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28887 | 5 | — | 0420-what-is-new.js |
| CARDS | 28894 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28902 | 5 | — | 0420-what-is-new.js |
| closeNews | 28909 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28910 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28954 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28977 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28978 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28981 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28992 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28994 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29022 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29028 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29036 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29041 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29050 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29100 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29102 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29118 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29128 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29138 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29146 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29148 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29169 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29191 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29209 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29218 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29235 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29238 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29244 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29253 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29263 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29274 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29299 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29303 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29310 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29331 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29332 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29346 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29352 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29358 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29373 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29477 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29484 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29512 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29518 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29527 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29534 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29541 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29547 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29552 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29557 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29558 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29559 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29568 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29573 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29584 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29591 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29615 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29618 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29635 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29666 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29676 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29681 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29684 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29687 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29691 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29702 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29721 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29943 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29960 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29962 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29970 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29974 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29981 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29990 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29997 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30004 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30027 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30028 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30032 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30044 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30058 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30120 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30153 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30240 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30253 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30290 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30292 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30294 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30297 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30304 | 1 | — | 0440-everyday-calculations.js |
| grown | 30307 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30309 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30388 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30390 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30429 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30441 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30441 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30443 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30445 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30456 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30458 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30460 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30473 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30477 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30478 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30482 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30541 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30551 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30561 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30659 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30733 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30782 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30859 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30903 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30913 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30973 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30980 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30982 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31002 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31003 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31004 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31006 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31010 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31056 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31075 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31081 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31087 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31134 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31150 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31152 | 5 | — | 0460-statistics-1.js |
| statNum | 31158 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31173 | 5 | — | 0460-statistics-1.js |
| statVal | 31182 | 4 | — | 0460-statistics-1.js |
| statPlain | 31194 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31205 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31217 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31229 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31242 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31249 | 4 | — | 0460-statistics-1.js |
| statMedian | 31259 | 1 | — | 0460-statistics-1.js |
| statSum | 31263 | 5 | — | 0460-statistics-1.js |
| statOne | 31269 | 17 | — | 0460-statistics-1.js |
| allSame | 31289 | 1 | — | 0460-statistics-1.js |
| statLine | 31292 | 17 | — | 0460-statistics-1.js |
| statR2 | 31311 | 10 | — | 0460-statistics-1.js |
| statModels | 31322 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31439 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31453 | 1 | — | 0460-statistics-1.js |
| notePut | 31454 | 1 | — | 0460-statistics-1.js |
| noteSum | 31455 | 1 | — | 0460-statistics-1.js |
| cellPut | 31458 | 1 | — | 0460-statistics-1.js |
| cellSum | 31459 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31460 | 21 | — | 0460-statistics-1.js |
| slipKey | 31509 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31511 | 155 | — | 0460-statistics-1.js |
| importDecode | 31683 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31701 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31722 | 7 | — | 0460-statistics-1.js |
| importParse | 31730 | 33 | — | 0460-statistics-1.js |
| importFailText | 31763 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31777 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31792 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31868 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31892 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31898 | 2 | — | 0460-statistics-1.js |
| noteWord | 31902 | 1 | — | 0460-statistics-1.js |
| noteUses | 31904 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31918 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32608 | 9 | — | 0470-statistics-2.js |
| DISTS | 32618 | 7 | — | 0470-statistics-2.js |
| distCheck | 32627 | 7 | — | 0470-statistics-2.js |
| distPdf | 32635 | 14 | — | 0470-statistics-2.js |
| distMoments | 32670 | 7 | — | 0470-statistics-2.js |
| distRange | 32677 | 8 | — | 0470-statistics-2.js |
| distExpr | 32691 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32706 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32726 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32769 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32797 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32813 | 8 | — | 0470-statistics-2.js |
| tickNum | 32821 | 1 | — | 0470-statistics-2.js |
| binStep | 32825 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32836 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32838 | 1 | — | 0470-statistics-2.js |
| statsNow | 32844 | 1 | — | 0470-statistics-2.js |
| statsWith | 32851 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32863 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32886 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32900 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33654 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33660 | 5 | — | 0470-statistics-2.js |
| unitKind | 33675 | 1 | — | 0470-statistics-2.js |
| convUnits | 33678 | 1 | — | 0470-statistics-2.js |
| unitShort | 33680 | 1 | — | 0470-statistics-2.js |
| unitName | 33682 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33684 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33685 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33687 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33689 | 4 | — | 0470-statistics-2.js |
| plainText | 33699 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33701 | 6 | — | 0470-statistics-2.js |
| currencySign | 33708 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33715 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33717 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33720 | 1 | — | 0470-statistics-2.js |
| unitParts | 33722 | 12 | — | 0470-statistics-2.js |
| unitWords | 33735 | 1 | — | 0470-statistics-2.js |
| unitFind | 33737 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33759 | 33 | — | 0470-statistics-2.js |
| openConverter | 33794 | 5 | — | 0470-statistics-2.js |
| convertPane | 33806 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33813 | 257 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34276 | 1 | — | 0480-tools-1.js |
| toolMatches | 34277 | 6 | — | 0480-tools-1.js |
| toolTexts | 34288 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34301 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34310 | 4 | — | 0480-tools-1.js |
| toolMoment | 34319 | 1 | — | 0480-tools-1.js |
| toolCopy | 34320 | 1 | — | 0480-tools-1.js |
| toolKeep | 34321 | 1 | — | 0480-tools-1.js |
| toolMemo | 34323 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34324 | 1 | — | 0480-tools-1.js |
| itApi | 34325 | 8 | — | 0480-tools-1.js |
| loadCAD | 34334 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34340 | 4 | — | 0480-tools-1.js |
| cadApi | 34344 | 12 | — | 0480-tools-1.js |
| openCAD | 34356 | 4 | — | 0480-tools-1.js |
| pickCad | 34362 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34387 | 8 | — | 0480-tools-1.js |
| cadArrived | 34395 | 26 | — | 0480-tools-1.js |
| loadAR | 34422 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34425 | 4 | — | 0480-tools-1.js |
| arApi | 34431 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34438 | 3 | — | 0480-tools-1.js |
| loadTech | 34444 | 4 | — | 0480-tools-1.js |
| jsonOf | 34448 | 1 | — | 0480-tools-1.js |
| techApi | 34449 | 23 | — | 0480-tools-1.js |
| openTech | 34472 | 3 | — | 0480-tools-1.js |
| openToolLine | 34476 | 1 | — | 0480-tools-1.js |
| itKindOf | 34481 | 17 | — | 0480-tools-1.js |
| itWork | 34498 | 4 | — | 0480-tools-1.js |
| itPreview | 34503 | 8 | — | 0480-tools-1.js |
| itCommit | 34512 | 13 | — | 0480-tools-1.js |
| updateItBand | 34528 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34544 | 3 | — | 0480-tools-1.js |
| useTool | 34547 | 11 | — | 0480-tools-1.js |
| toolRow | 34558 | 5 | — | 0480-tools-1.js |
| openTools | 34563 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34629 | 2 | — | 0480-tools-1.js |
| PV | 34632 | 23 | — | 0480-tools-1.js |
| PHYS | 34657 | 146 | — | 0480-tools-1.js |
| sigDigits | 34804 | 8 | — | 0480-tools-1.js |
| sigRound | 34816 | 17 | — | 0480-tools-1.js |
| unitShow | 34834 | 1 | — | 0480-tools-1.js |
| supNum | 34835 | 1 | — | 0480-tools-1.js |
| unitDim | 34838 | 8 | — | 0480-tools-1.js |
| closedExpr | 34849 | 1 | — | 0480-tools-1.js |
| physValue | 34850 | 16 | — | 0480-tools-1.js |
| physParse | 34867 | 6 | — | 0480-tools-1.js |
| physAsk | 34886 | 1 | — | 0480-tools-1.js |
| physGate | 34888 | 21 | — | 0480-tools-1.js |
| physSolve | 34909 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34961 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35158 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35159 | 1 | — | 0480-tools-1.js |
| prRng | 35162 | 5 | — | 0480-tools-1.js |
| prGcd | 35167 | 1 | — | 0480-tools-1.js |
| prQ | 35168 | 1 | — | 0480-tools-1.js |
| prQtext | 35169 | 1 | — | 0480-tools-1.js |
| prPoly | 35172 | 9 | — | 0480-tools-1.js |
| prMake | 35182 | 75 | — | 0480-tools-1.js |
| prSteps | 35258 | 1 | — | 0480-tools-1.js |
| prAsk | 35259 | 6 | — | 0480-tools-1.js |
| prAnswer | 35266 | 8 | — | 0480-tools-1.js |
| prParts | 35275 | 7 | — | 0480-tools-1.js |
| prJudge | 35283 | 23 | — | 0480-tools-1.js |
| prHint | 35307 | 11 | — | 0480-tools-1.js |
| prRedo | 35318 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35319 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35320 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35324 | 2 | — | 0480-tools-1.js |
| prIsIT | 35326 | 1 | — | 0480-tools-1.js |
| prSub | 35327 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35328 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35329 | 76 | — | 0480-tools-1.js |
| prAskIT | 35405 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35431 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35443 | 18 | — | 0480-tools-1.js |
| prHintIT | 35462 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35490 | 32 | — | 0480-tools-1.js |
| itGoName | 35638 | 6 | — | 0490-tools-2.js |
| itGo | 35644 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35649 | 23 | — | 0490-tools-2.js |
| openITIndex | 35672 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35686 | 13 | — | 0490-tools-2.js |
| prPrint | 35699 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35709 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35819 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35903 | 1 | — | 0490-tools-2.js |
| cardOf | 35912 | 1 | — | 0490-tools-2.js |
| levelName | 35913 | 1 | — | 0490-tools-2.js |
| openLearn | 35914 | 30 | — | 0490-tools-2.js |
| cardGraph | 35945 | 37 | — | 0490-tools-2.js |
| cardExample | 35986 | 18 | — | 0490-tools-2.js |
| cardSection | 36004 | 1 | — | 0490-tools-2.js |
| symLearned | 36021 | 1 | — | 0490-tools-2.js |
| symDictInto | 36022 | 25 | — | 0490-tools-2.js |
| symExample | 36051 | 7 | — | 0490-tools-2.js |
| symSlider | 36059 | 28 | — | 0490-tools-2.js |
| openSymCard | 36088 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36115 | 33 | — | 0490-tools-2.js |
| openCard | 36149 | 34 | — | 0490-tools-2.js |
| autoArgs | 36184 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36185 | 27 | — | 0490-tools-2.js |
| keyWhere | 36216 | 8 | — | 0490-tools-2.js |
| howShown | 36224 | 1 | — | 0490-tools-2.js |
| howGo | 36225 | 1 | — | 0490-tools-2.js |
| howRow | 36226 | 9 | — | 0490-tools-2.js |
| cardForLine | 36236 | 24 | — | 0490-tools-2.js |
| cardKeys | 36261 | 1 | — | 0490-tools-2.js |
| cardHow | 36266 | 7 | — | 0490-tools-2.js |
| lsE | 36274 | 1 | — | 0490-tools-2.js |
| lsS | 36275 | 1 | — | 0490-tools-2.js |
| ownText | 36277 | 1 | — | 0490-tools-2.js |
| lessonFill | 36288 | 10 | — | 0490-tools-2.js |
| prHow | 36300 | 1 | — | 0490-tools-2.js |
| unitSheet | 36303 | 10 | — | 0490-tools-2.js |
| newestLine | 36316 | 1 | — | 0490-tools-2.js |
| openToolId | 36317 | 1 | — | 0490-tools-2.js |
| open3dTry | 36318 | 7 | — | 0490-tools-2.js |
| needLine | 36325 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36326 | 36 | — | 0490-tools-2.js |
| openAppCard | 36362 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36381 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36386 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36394 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36406 | 8 | — | 0500-lists.js |
| openLists | 36414 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36438 | 2 | — | 0510-result-actions.js |
| copyActs | 36440 | 1 | — | 0510-result-actions.js |
| valueSheet | 36441 | 6 | — | 0510-result-actions.js |
| resultSheet | 36455 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36468 | 7 | — | 0510-result-actions.js |
| keepResult | 36483 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36493 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36669 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36877 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36919 | 1 | — | 0520-settings.js |
| updateChips | 36920 | 12 | — | 0520-settings.js |
| fitBar | 36940 | 6 | — | 0520-settings.js |
| fitEntry | 36965 | 27 | — | 0520-settings.js |
| fieldInSight | 36994 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37004 | 10 | — | 0520-settings.js |
| precisionOther | 37015 | 6 | — | 0520-settings.js |
| cycle | 37021 | 7 | — | 0520-settings.js |
| quickNow | 37032 | 1 | — | 0520-settings.js |
| quickSheet | 37033 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37055 | 6 | — | 0520-settings.js |
| saveSettings | 37066 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37084 | 5 | — | 0530-about.js |
| shareApp | 37090 | 6 | — | 0530-about.js |
| sendFeedback | 37098 | 9 | — | 0530-about.js |
| openAbout | 37107 | 51 | — | 0530-about.js |
| loadLicenses | 37159 | 10 | — | 0530-about.js |
| openLicenses | 37169 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37198 | 1 | — | 0540-pro.js |
| proPrompt | 37204 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37241 | 5 | — | 0540-pro.js |
| openTerms | 37249 | 1 | — | 0540-pro.js |
| cautionLine | 37255 | 4 | — | 0540-pro.js |
| joinSentences | 37260 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37265 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37277 | 1 | — | 0540-pro.js |
| PRO_LINE | 37279 | 24 | — | 0540-pro.js |
| PRO_INFO | 37304 | 32 | — | 0540-pro.js |
| proFeatures | 37340 | 7 | — | 0540-pro.js |
| proIco | 37370 | 6 | — | 0540-pro.js |
| freeFeatures | 37377 | 6 | — | 0540-pro.js |
| openPro | 37383 | 7 | — | 0540-pro.js |
| proStrip | 37394 | 18 | — | 0540-pro.js |
| fillPro | 37412 | 78 | — | 0540-pro.js |
| buyPro | 37490 | 4 | — | 0540-pro.js |
| restorePro | 37494 | 5 | — | 0540-pro.js |
| proChanged | 37500 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37516 | 30 | — | 0550-export.js |
| plainNumber | 37551 | 4 | — | 0550-export.js |
| clearHistImport | 37563 | 4 | histImport | 0550-export.js |
| importHistory | 37567 | 6 | histImport | 0550-export.js |
| csvContext | 37588 | 6 | — | 0550-export.js |
| readContext | 37594 | 13 | — | 0550-export.js |
| mapSnapshot | 37607 | 1 | — | 0550-export.js |
| fitFormOk | 37612 | 1 | — | 0550-export.js |
| histArith | 37613 | 1 | — | 0550-export.js |
| histValueOk | 37614 | 1 | — | 0550-export.js |
| saysExact | 37617 | 1 | — | 0550-export.js |
| keptValueOk | 37618 | 1 | — | 0550-export.js |
| histDec | 37626 | 1 | — | 0550-export.js |
| histKindCell | 37634 | 1 | — | 0550-export.js |
| histValueCell | 37642 | 1 | — | 0550-export.js |
| histSolFits | 37645 | 9 | — | 0550-export.js |
| histValueFits | 37657 | 21 | — | 0550-export.js |
| histToolFromFile | 37682 | 15 | — | 0550-export.js |
| exprForm | 37701 | 1 | — | 0550-export.js |
| histKeyExpr | 37702 | 1 | — | 0550-export.js |
| histFromComma | 37704 | 7 | — | 0550-export.js |
| histFromFile | 37715 | 6 | — | 0550-export.js |
| histExprFromFile | 37724 | 4 | — | 0550-export.js |
| histMinute | 37730 | 1 | — | 0550-export.js |
| histFileSame | 37743 | 23 | — | 0550-export.js |
| histAnswerKey | 37769 | 6 | — | 0550-export.js |
| histSameLine | 37778 | 2 | — | 0550-export.js |
| renumberRead | 37784 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37799 | 6 | — | 0550-export.js |
| parseHistoryFile | 37806 | 98 | — | 0550-export.js |
| histCsvKey | 37929 | 1 | — | 0550-export.js |
| readHistoryFile | 37938 | 85 | histPinned | 0550-export.js |
| historyFileText | 38027 | 1 | — | 0550-export.js |
| exportHistory | 38030 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38054 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38059 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38067 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38077 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38083 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38092 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38110 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38140 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38163 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38175 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38186 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38224 | 7 | — | 0570-back-pause.js |
| resetKeys | 38235 | 5 | — | 0570-back-pause.js |
| resetSheet | 38240 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38265 | 12 | — | 0570-back-pause.js |
| undoReady | 38279 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38283 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38285 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38288 | 7 | — | 0570-back-pause.js |
| resetAll | 38295 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38325 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38334 | 23 | — | 0570-back-pause.js |
| defsOf | 38357 | 1 | — | 0570-back-pause.js |
| namesGone | 38359 | 10 | — | 0570-back-pause.js |
| putBackLater | 38372 | 7 | — | 0570-back-pause.js |
| lostSheet | 38381 | 10 | — | 0570-back-pause.js |
| resetUndo | 38391 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38452 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38461 | 4 | — | 0570-back-pause.js |
| plainObj | 38465 | 1 | — | 0570-back-pause.js |
| keptInner | 38467 | 1 | — | 0570-back-pause.js |
| nameOk | 38469 | 1 | — | 0570-back-pause.js |
| textOk | 38470 | 1 | — | 0570-back-pause.js |
| defVarOk | 38471 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38472 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38475 | 2 | — | 0570-back-pause.js |
| backupValue | 38478 | 57 | — | 0570-back-pause.js |
| backupCheck | 38538 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38587 | 4 | — | 0570-back-pause.js |
| utf8Size | 38612 | 10 | — | 0570-back-pause.js |
| megabytes | 38622 | 1 | — | 0570-back-pause.js |
| groupedInt | 38623 | 1 | — | 0570-back-pause.js |
| backupOver | 38625 | 35 | — | 0570-back-pause.js |
| backupData | 38661 | 24 | — | 0570-back-pause.js |
| backupExport | 38685 | 31 | — | 0570-back-pause.js |
| backupSaved | 38717 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38731 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38749 | 13 | — | 0570-back-pause.js |
| backupArrived | 38763 | 7 | — | 0570-back-pause.js |
| backupSheet | 38771 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38801 | 1 | — | 0570-back-pause.js |
| defineEach | 38803 | 13 | — | 0570-back-pause.js |
| backupApply | 38816 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38867 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38868 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38901 | 3 | — | 0580-boot.js |
| activeSkin | 38904 | 1 | — | 0580-boot.js |
| skinFace | 38906 | 6 | — | 0580-boot.js |
| openSettingAt | 38913 | 8 | — | 0580-boot.js |
| openThemes | 38922 | 5 | — | 0580-boot.js |
| closeSkinTip | 38932 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38933 | 21 | skinTip | 0580-boot.js |
| tellBars | 38957 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38967 | 7 | — | 0580-boot.js |
| addKeyHint | 38975 | 4 | — | 0580-boot.js |
| syncKeyHints | 38979 | 6 | — | 0580-boot.js |
| fitKeyHints | 38987 | 13 | — | 0580-boot.js |
| applyTheme | 39001 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39032 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39057 | 19 | — | 0580-boot.js |
| chooseLanguage | 39079 | 5 | — | 0580-boot.js |
| langAutoLabel | 39085 | 5 | — | 0580-boot.js |
| langAutoNote | 39090 | 1 | — | 0580-boot.js |
| setLanguage | 39091 | 25 | — | 0580-boot.js |
| boot | 39140 | 29 | — | 0580-boot.js |
| startupMark | 39174 | 8 | — | 0580-boot.js |
| startEngine | 39182 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
