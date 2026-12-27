# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,307、ページの関数の一番上の関数 1,804、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24779 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32957 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31975 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26199 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5762 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33874 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24523 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27654 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29778 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14848 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36731 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18231 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26869 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23608 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9736 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20914 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35023 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22601 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21686 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18454 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12251 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23400 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31568 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28083 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19018 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34719 | 146 | tools | 0480-tools-1.js |
| revShells | 17710 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17974 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5061 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15552 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12421 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1891 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2886 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1712 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11478 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1898 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2391 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28264 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8851 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2853 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28377 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31847 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1895 | 57 | 2 | keepLine, releaseKept |
| histSel | 1872 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1900 | 8 | 2 | liveCell, liveCellOff |
| page | 2182 | 8 | 2 | setPage, settingsChanged |
| sugData | 13590 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1874 | 5 | 2 | memAdd, memOp |
| backupTip | 38928 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1872 | 4 | 2 | closeNews, showNews |
| fromBand | 1901 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5684 | 4 | 2 | commit, commitWork |
| stopping | 5684 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38993 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1872 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1900 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1971 | 2 | 2 | autoFold, foldKeys |
| refitT | 867 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 951 | 1 | 2 | openSettings, saveSettings |
| livePending | 1899 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3606 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5684 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12910 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13590 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37622 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38236 | 1 | 2 | fileSaved, saveText |
| S | 916 | 81 | 1 | openSettings |
| NF | 983 | 46 | 1 | applyNumFmt |
| commaMode | 983 | 30 | 1 | applyNumFmt |
| engineReady | 3606 | 11 | 1 | startEngine |
| ansNos | 1730 | 10 | 1 | setAnsNos |
| PRO | 1270 | 6 | 1 | proChanged |
| dualKeys | 2391 | 6 | 1 | applyDualKeys |
| keysFolded | 2435 | 6 | 1 | foldKeys |
| rpnKeys | 2346 | 5 | 1 | buildKeypad |
| histTouching | 1914 | 4 | 1 | histTouchEnd |
| digitsSeen | 29194 | 4 | 1 | digitsMark |
| histReveal | 1904 | 3 | 1 | revealHistLine |
| pinch | 2031 | 3 | 1 | bindPinch |
| engineName | 37136 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1899 | 2 | 1 | showPreview |
| progEl | 2563 | 2 | 1 | progBand |
| rpnEl | 2763 | 2 | 1 | rpnPaint |
| previewTimer | 3606 | 2 | 1 | exprChanged |
| busyTimer | 5684 | 2 | 1 | commitWork |
| flashTimer | 6055 | 2 | 1 | flashRecorded |
| iRad | 15963 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 587 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 845 | 1 | — | 0040-settings.js |
| clampText | 846 | 1 | — | 0040-settings.js |
| textFactor | 847 | 1 | — | 0040-settings.js |
| textScale | 848 | 1 | — | 0040-settings.js |
| histScale | 849 | 1 | — | 0040-settings.js |
| wrapMode | 857 | 1 | — | 0040-settings.js |
| wrapChars | 858 | 1 | — | 0040-settings.js |
| applyWrap | 859 | 5 | — | 0040-settings.js |
| applyTextSize | 868 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 884 | 5 | refitT | 0040-settings.js |
| setTextFactor | 891 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 965 | 4 | — | 0050-number-format.js |
| localeFormat | 972 | 11 | — | 0050-number-format.js |
| groupLike | 990 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1005 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1045 | 14 | — | 0050-number-format.js |
| isDigit | 1059 | 1 | — | 0050-number-format.js |
| ungroupDots | 1065 | 5 | — | 0050-number-format.js |
| unApart | 1073 | 1 | — | 0050-number-format.js |
| toInternal | 1074 | 12 | — | 0050-number-format.js |
| basedPoint | 1087 | 1 | — | 0050-number-format.js |
| toDisplay | 1092 | 1 | — | 0050-number-format.js |
| answerDisplay | 1094 | 1 | — | 0050-number-format.js |
| withSigns | 1095 | 7 | — | 0050-number-format.js |
| displayed | 1102 | 8 | — | 0050-number-format.js |
| mathSource | 1127 | 13 | — | 0050-number-format.js |
| commaMath | 1141 | 17 | — | 0050-number-format.js |
| decSign | 1159 | 1 | — | 0050-number-format.js |
| digitSpaces | 1171 | 27 | — | 0050-number-format.js |
| groupedRun | 1201 | 11 | — | 0050-number-format.js |
| barsProblem | 1215 | 5 | — | 0050-number-format.js |
| formatProblem | 1221 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1271 | 8 | — | 0060-pro.js |
| proOffered | 1279 | 1 | — | 0060-pro.js |
| hasPro | 1280 | 1 | — | 0060-pro.js |
| proGate | 1351 | 6 | — | 0060-pro.js |
| maxPrecision | 1357 | 1 | — | 0060-pro.js |
| try3dLeft | 1367 | 4 | — | 0060-pro.js |
| can3d | 1371 | 1 | — | 0060-pro.js |
| may3d | 1373 | 1 | — | 0060-pro.js |
| open3dOk | 1375 | 6 | — | 0060-pro.js |
| startTry3d | 1381 | 6 | — | 0060-pro.js |
| endTry3d | 1388 | 7 | — | 0060-pro.js |
| showTry3d | 1395 | 1 | — | 0060-pro.js |
| trycadLeft | 1400 | 1 | — | 0060-pro.js |
| trycadMark | 1404 | 1 | — | 0060-pro.js |
| trycadWasOn | 1405 | 1 | — | 0060-pro.js |
| cadOk | 1406 | 12 | — | 0060-pro.js |
| endTrycad | 1418 | 6 | — | 0060-pro.js |
| left3d | 1426 | 6 | — | 0060-pro.js |
| reviewApi | 1456 | 4 | — | 0060-pro.js |
| reviewRec | 1460 | 1 | — | 0060-pro.js |
| installTime | 1468 | 6 | — | 0060-pro.js |
| reviewWhy | 1475 | 22 | — | 0060-pro.js |
| reviewMoment | 1498 | 6 | — | 0060-pro.js |
| askReview | 1504 | 6 | — | 0060-pro.js |
| reviewNote | 1510 | 1 | — | 0060-pro.js |
| noteUse | 1516 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1521 | 9 | — | 0060-pro.js |
| reviewDone | 1531 | 7 | — | 0060-pro.js |
| decimalsOnly | 1545 | 1 | — | 0060-pro.js |
| withFraction | 1547 | 1 | — | 0060-pro.js |
| optsFor | 1548 | 4 | — | 0060-pro.js |
| addNotes | 1555 | 4 | — | 0060-pro.js |
| exactBeside | 1562 | 4 | — | 0060-pro.js |
| plainerForms | 1566 | 19 | — | 0060-pro.js |
| engineOpts | 1585 | 7 | — | 0060-pro.js |
| timeLimit | 1617 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1635 | 14 | — | 0070-history.js |
| histLineCheck | 1677 | 16 | — | 0070-history.js |
| validAnsNo | 1693 | 1 | — | 0070-history.js |
| histNoOf | 1711 | 1 | — | 0070-history.js |
| numberLines | 1714 | 6 | histNo | 0070-history.js |
| ansSkip | 1729 | 1 | — | 0070-history.js |
| setAnsNos | 1738 | 4 | ansNos | 0070-history.js |
| ansOf | 1744 | 13 | — | 0070-history.js |
| ansFollowHistory | 1759 | 9 | — | 0070-history.js |
| ansOfNow | 1769 | 7 | — | 0070-history.js |
| keepAsAns | 1778 | 15 | — | 0070-history.js |
| ansAgain | 1793 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1816 | 6 | — | 0070-history.js |
| ansNowAt | 1823 | 6 | — | 0070-history.js |
| toAsk | 1844 | 1 | — | 0070-history.js |
| askUses | 1845 | 16 | — | 0070-history.js |
| saveHistoryNow | 1862 | 1 | — | 0070-history.js |
| trimHistory | 1865 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1925 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1931 | 1 | — | 0080-elements-1.js |
| histUser | 1932 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1933 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1959 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1974 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1985 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2007 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2013 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2032 | 1 | — | 0080-elements-1.js |
| pinchApply | 2035 | 9 | — | 0080-elements-1.js |
| freezeLong | 2048 | 9 | — | 0080-elements-1.js |
| thawLong | 2057 | 1 | — | 0080-elements-1.js |
| bindPinch | 2058 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2168 | 1 | — | 0080-elements-1.js |
| makeKey | 2207 | 46 | — | 0080-elements-1.js |
| bindPress | 2256 | 25 | — | 0080-elements-1.js |
| openVarPop | 2284 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2296 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2302 | 1 | — | 0080-elements-1.js |
| symPage | 2306 | 23 | — | 0080-elements-1.js |
| symFields | 2330 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2347 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2393 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2416 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2417 | 12 | — | 0080-elements-1.js |
| foldKeys | 2436 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2452 | 35 | — | 0080-elements-1.js |
| setPage | 2487 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2500 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2513 | 9 | — | 0080-elements-1.js |
| progOn | 2533 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2534 | 4 | — | 0080-elements-1.js |
| progType | 2539 | 7 | — | 0080-elements-1.js |
| progInt | 2547 | 5 | — | 0080-elements-1.js |
| progParts | 2552 | 11 | — | 0080-elements-1.js |
| progBand | 2564 | 10 | progEl | 0080-elements-1.js |
| progSave | 2574 | 1 | — | 0080-elements-1.js |
| rpnClean | 2590 | 10 | — | 0080-elements-1.js |
| rpnItem | 2601 | 8 | — | 0080-elements-1.js |
| rpnLine | 2610 | 1 | — | 0080-elements-1.js |
| rpnFill | 2612 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2619 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2626 | 1 | — | 0080-elements-1.js |
| rpnSave | 2628 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2629 | 1 | — | 0080-elements-1.js |
| rpnKey | 2633 | 7 | — | 0080-elements-1.js |
| rpnArg | 2643 | 14 | — | 0080-elements-1.js |
| rpnWork | 2660 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2670 | 1 | — | 0080-elements-1.js |
| rpnTake | 2671 | 16 | — | 0080-elements-1.js |
| rpnOp | 2687 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2712 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2723 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2734 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2740 | 7 | — | 0080-elements-1.js |
| rpnShown | 2751 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2764 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2793 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2796 | 6 | — | 0080-elements-1.js |
| progRefresh | 2803 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2808 | 37 | — | 0080-elements-1.js |
| offerUndo | 2854 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2859 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2877 | 6 | — | 0080-elements-1.js |
| nfOpts | 2887 | 1 | — | 0080-elements-1.js |
| tgt | 2891 | 1 | — | 0080-elements-1.js |
| boxed | 2891 | 1 | — | 0080-elements-1.js |
| targetChanged | 2894 | 1 | — | 0080-elements-1.js |
| boxSelected | 2896 | 1 | — | 0080-elements-1.js |
| stepOver | 2898 | 1 | — | 0080-elements-1.js |
| insert | 2899 | 34 | — | 0080-elements-1.js |
| naturalKey | 2938 | 17 | — | 0080-elements-1.js |
| naturalMove | 2957 | 11 | — | 0080-elements-1.js |
| mlOn | 2976 | 1 | — | 0080-elements-1.js |
| mlSetup | 2987 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3018 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3020 | 1 | — | 0080-elements-1.js |
| mlFromField | 3024 | 22 | — | 0080-elements-1.js |
| mlPlain | 3046 | 5 | — | 0080-elements-1.js |
| mlChanged | 3053 | 9 | — | 0080-elements-1.js |
| mlText | 3062 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3063 | 2 | — | 0080-elements-1.js |
| mlWords | 3066 | 5 | — | 0080-elements-1.js |
| mlInsert | 3072 | 14 | — | 0080-elements-1.js |
| mlAction | 3087 | 8 | — | 0080-elements-1.js |
| action | 3095 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3185 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3304 | 14 | — | 0080-elements-1.js |
| autosize | 3318 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3340 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3347 | 15 | — | 0080-elements-1.js |
| revealX | 3362 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3385 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3420 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3421 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3457 | 1 | — | 0086-key-modes.js |
| kmParen | 3459 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3465 | 5 | — | 0086-key-modes.js |
| kmBuild | 3470 | 12 | — | 0086-key-modes.js |
| firstModes | 3483 | 5 | — | 0086-key-modes.js |
| kmTitle | 3488 | 1 | — | 0086-key-modes.js |
| kmChoose | 3489 | 5 | — | 0086-key-modes.js |
| kmSet | 3494 | 4 | — | 0086-key-modes.js |
| kmSync | 3499 | 23 | — | 0086-key-modes.js |
| kmLeave | 3523 | 1 | — | 0086-key-modes.js |
| focusExpr | 3524 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3538 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3557 | 9 | — | 0090-elements-2.js |
| givenExpr | 3573 | 23 | — | 0090-elements-2.js |
| normalizeField | 3596 | 7 | — | 0090-elements-2.js |
| noteField | 3613 | 9 | — | 0090-elements-2.js |
| stepField | 3622 | 13 | — | 0090-elements-2.js |
| syncTyping | 3637 | 1 | — | 0090-elements-2.js |
| exprChanged | 3638 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3659 | 1 | — | 0090-elements-2.js |
| asRead | 3660 | 1 | — | 0090-elements-2.js |
| treeProblem | 3662 | 23 | — | 0090-elements-2.js |
| isOpen | 3686 | 1 | — | 0090-elements-2.js |
| updateMathView | 3690 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3723 | 9 | — | 0090-elements-2.js |
| mathMarks | 3735 | 9 | — | 0090-elements-2.js |
| naturalSource | 3750 | 8 | — | 0090-elements-2.js |
| revealAt | 3758 | 10 | — | 0090-elements-2.js |
| revealIn | 3769 | 5 | — | 0090-elements-2.js |
| inputNotes | 3820 | 72 | — | 0090-elements-2.js |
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
| typedAgain | 4031 | 5 | — | 0090-elements-2.js |
| copyResultText | 4036 | 5 | — | 0090-elements-2.js |
| latexOf | 4044 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4078 | 20 | — | 0090-elements-2.js |
| ungroupText | 4100 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4106 | 4 | — | 0090-elements-2.js |
| resultText | 4110 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4121 | 40 | — | 0090-elements-2.js |
| supText | 4174 | 1 | — | 0090-elements-2.js |
| topApprox | 4176 | 13 | — | 0090-elements-2.js |
| answerWords | 4192 | 6 | — | 0090-elements-2.js |
| resultLines | 4199 | 7 | — | 0090-elements-2.js |
| hasUnits | 4207 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4215 | 7 | — | 0090-elements-2.js |
| numberNodes | 4225 | 41 | — | 0090-elements-2.js |
| plainInto | 4267 | 14 | — | 0090-elements-2.js |
| groupText | 4287 | 14 | — | 0090-elements-2.js |
| mathWords | 4305 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4369 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4400 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4437 | 7 | — | 0090-elements-2.js |
| showResult | 4444 | 20 | — | 0090-elements-2.js |
| showReply | 4464 | 1 | — | 0090-elements-2.js |
| fitLines | 4467 | 34 | — | 0090-elements-2.js |
| isMathWord | 4504 | 1 | — | 0090-elements-2.js |
| mathResult | 4507 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4718 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4719 | 6 | — | 0090-elements-2.js |
| argName | 4805 | 8 | — | 0090-elements-2.js |
| argNames | 4813 | 1 | — | 0090-elements-2.js |
| kindText | 4814 | 7 | — | 0090-elements-2.js |
| localMessage | 4823 | 16 | — | 0090-elements-2.js |
| sayable | 4847 | 1 | — | 0090-elements-2.js |
| POLE | 4848 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4849 | 1 | — | 0090-elements-2.js |
| typedCall | 4851 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4855 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4866 | 1 | — | 0100-giac-1.js |
| casKind | 4870 | 4 | — | 0100-giac-1.js |
| lateReply | 4874 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4876 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4889 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4890 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4900 | 7 | — | 0100-giac-1.js |
| casHint | 4908 | 13 | — | 0100-giac-1.js |
| casLoad | 4924 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4928 | 9 | — | 0100-giac-1.js |
| casFailText | 4939 | 1 | — | 0100-giac-1.js |
| casPlain | 4946 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4947 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4952 | 6 | — | 0100-giac-1.js |
| casChecks | 4961 | 1 | — | 0100-giac-1.js |
| casSame | 4962 | 1 | — | 0100-giac-1.js |
| casClose | 4962 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4963 | 1 | — | 0100-giac-1.js |
| casCheck | 4963 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4970 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5000 | 21 | — | 0100-giac-1.js |
| casAngled | 5026 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5032 | 16 | — | 0100-giac-1.js |
| casSigned | 5051 | 9 | — | 0100-giac-1.js |
| casTry | 5061 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5209 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5232 | 64 | — | 0100-giac-1.js |
| whyNone | 5297 | 6 | — | 0100-giac-1.js |
| topArgs | 5304 | 10 | — | 0100-giac-1.js |
| orderNote | 5316 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5319 | 1 | — | 0100-giac-1.js |
| engineForm | 5320 | 1 | — | 0100-giac-1.js |
| exactAgain | 5331 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5342 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5380 | 15 | — | 0100-giac-1.js |
| quantityName | 5395 | 1 | — | 0100-giac-1.js |
| dimText | 5397 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5409 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5419 | 11 | — | 0100-giac-1.js |
| targetOf | 5431 | 19 | — | 0100-giac-1.js |
| dimSum | 5451 | 1 | — | 0100-giac-1.js |
| powersOf | 5452 | 1 | — | 0100-giac-1.js |
| sourceOf | 5454 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5473 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5474 | 1 | — | 0100-giac-1.js |
| otherKind | 5475 | 1 | — | 0100-giac-1.js |
| nearKind | 5478 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5534 | 25 | — | 0100-giac-1.js |
| showPreview | 5567 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5579 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5580 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5581 | 39 | — | 0100-giac-1.js |
| inchHint | 5623 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5637 | 1 | — | 0100-giac-1.js |
| symbolNote | 5640 | 21 | — | 0100-giac-1.js |
| inNote | 5662 | 4 | — | 0100-giac-1.js |
| inchNote | 5666 | 10 | — | 0100-giac-1.js |
| cutMessage | 5677 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5699 | 1 | — | 0100-giac-1.js |
| fieldStep | 5700 | 1 | — | 0100-giac-1.js |
| later | 5701 | 1 | — | 0100-giac-1.js |
| waits | 5702 | 1 | — | 0100-giac-1.js |
| commit | 5723 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5742 | 5 | — | 0100-giac-1.js |
| unanswered | 5749 | 7 | — | 0100-giac-1.js |
| exactCame | 5759 | 3 | — | 0100-giac-1.js |
| commitWork | 5762 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6047 | 1 | — | 0100-giac-1.js |
| keptStale | 6048 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6052 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6056 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6066 | 12 | — | 0100-giac-1.js |
| keepLine | 6078 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6119 | 20 | — | 0100-giac-1.js |
| releaseKept | 6141 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6173 | 1 | — | 0100-giac-1.js |
| keptCut | 6180 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6231 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6256 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6289 | 16 | — | 0100-giac-1.js |
| definitionKept | 6307 | 23 | — | 0100-giac-1.js |
| definitionMade | 6330 | 11 | — | 0100-giac-1.js |
| setInput | 6341 | 12 | — | 0100-giac-1.js |
| hasAns | 6359 | 1 | — | 0110-giac-2.js |
| ansResolved | 6360 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6381 | 7 | — | 0110-giac-2.js |
| announce | 6413 | 7 | — | 0110-giac-2.js |
| formBoxes | 6446 | 1 | — | 0110-giac-2.js |
| cfRow | 6448 | 1 | — | 0110-giac-2.js |
| cfCol | 6449 | 1 | — | 0110-giac-2.js |
| cfOp | 6450 | 1 | — | 0110-giac-2.js |
| cfBig | 6451 | 1 | — | 0110-giac-2.js |
| cfT | 6452 | 1 | — | 0110-giac-2.js |
| cfLbl | 6453 | 1 | — | 0110-giac-2.js |
| textWidth | 6553 | 1 | — | 0110-giac-2.js |
| cfTeX | 6555 | 1 | — | 0110-giac-2.js |
| renderTeX | 6556 | 4 | — | 0110-giac-2.js |
| scanBox | 6564 | 11 | — | 0110-giac-2.js |
| boxText | 6576 | 5 | — | 0110-giac-2.js |
| asUnknown | 6584 | 5 | — | 0110-giac-2.js |
| formUnknown | 6592 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6594 | 9 | — | 0110-giac-2.js |
| formVar | 6604 | 5 | — | 0110-giac-2.js |
| formValue | 6609 | 10 | — | 0110-giac-2.js |
| eqNames | 6620 | 4 | — | 0110-giac-2.js |
| countEq | 6624 | 1 | — | 0110-giac-2.js |
| formProblems | 6626 | 36 | — | 0110-giac-2.js |
| formMissing | 6663 | 9 | — | 0110-giac-2.js |
| openForm | 6673 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6796 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6858 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6882 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6932 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6936 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6971 | 7 | — | 0110-giac-2.js |
| showCellPos | 6978 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6983 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7012 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7022 | 1 | — | 0110-giac-2.js |
| buildEquations | 7023 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7057 | 2 | — | 0110-giac-2.js |
| removeEquation | 7059 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7070 | 6 | — | 0110-giac-2.js |
| eqSide | 7077 | 5 | — | 0110-giac-2.js |
| solveExpr | 7082 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7096 | 4 | — | 0110-giac-2.js |
| closeForm | 7100 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7112 | 4 | — | 0110-giac-2.js |
| focusBox | 7119 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7128 | 11 | — | 0110-giac-2.js |
| formEnter | 7142 | 17 | — | 0110-giac-2.js |
| formChanged | 7159 | 68 | — | 0110-giac-2.js |
| revealResult | 7231 | 14 | — | 0110-giac-2.js |
| formInsert | 7246 | 17 | — | 0110-giac-2.js |
| formCalculate | 7263 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7296 | 8 | — | 0110-giac-2.js |
| formRestore | 7304 | 8 | — | 0110-giac-2.js |
| formRemember | 7313 | 19 | — | 0110-giac-2.js |
| keepDraft | 7335 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7340 | 5 | — | 0110-giac-2.js |
| formStep | 7346 | 14 | — | 0110-giac-2.js |
| formClear | 7360 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7371 | 23 | — | 0110-giac-2.js |
| matrixCells | 7395 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7405 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7418 | 8 | — | 0110-giac-2.js |
| tableIn | 7435 | 18 | — | 0110-giac-2.js |
| splitRow | 7453 | 1 | — | 0110-giac-2.js |
| pasteValue | 7469 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7477 | 10 | — | 0110-giac-2.js |
| pastedValues | 7488 | 7 | — | 0110-giac-2.js |
| pastedCells | 7496 | 8 | — | 0110-giac-2.js |
| pasteText | 7506 | 6 | — | 0110-giac-2.js |
| clipApi | 7515 | 1 | — | 0110-giac-2.js |
| clipShow | 7518 | 4 | — | 0110-giac-2.js |
| clipLook | 7522 | 8 | — | 0110-giac-2.js |
| clipPaste | 7530 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7543 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7612 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7621 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7650 | 27 | — | 0110-giac-2.js |
| parseBlock | 7678 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7692 | 21 | — | 0110-giac-2.js |
| formPaste | 7713 | 28 | — | 0110-giac-2.js |
| splitTop | 7743 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7754 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7797 | 9 | — | 0110-giac-2.js |
| hasX | 7812 | 1 | — | 0110-giac-2.js |
| r6 | 7813 | 1 | — | 0110-giac-2.js |
| eqVars | 7814 | 4 | — | 0110-giac-2.js |
| formGraphable | 7818 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7838 | 12 | — | 0110-giac-2.js |
| around | 7850 | 1 | — | 0110-giac-2.js |
| pairText | 7852 | 1 | — | 0110-giac-2.js |
| formGraph | 7853 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7937 | 11 | — | 0120-giac-3.js |
| plotSystem | 7949 | 15 | — | 0120-giac-3.js |
| matrixRows | 7975 | 15 | — | 0120-giac-3.js |
| graphRoute | 7990 | 39 | — | 0120-giac-3.js |
| graphOf | 8029 | 23 | — | 0120-giac-3.js |
| graphLabel | 8053 | 2 | — | 0120-giac-3.js |
| plottable | 8060 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8069 | 1 | — | 0120-giac-3.js |
| beforeClose | 8071 | 4 | — | 0120-giac-3.js |
| selectBox | 8077 | 17 | — | 0120-giac-3.js |
| firstPart | 8096 | 1 | — | 0120-giac-3.js |
| referenceParts | 8110 | 1 | — | 0120-giac-3.js |
| referenceText | 8111 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8112 | 1 | — | 0120-giac-3.js |
| lineRefs | 8114 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8115 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8142 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8164 | 1 | — | 0120-giac-3.js |
| asValue | 8167 | 1 | — | 0120-giac-3.js |
| refsPut | 8169 | 23 | — | 0120-giac-3.js |
| putAns | 8198 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8209 | 1 | — | 0120-giac-3.js |
| isOwnName | 8220 | 1 | — | 0120-giac-3.js |
| ansApart | 8221 | 1 | — | 0120-giac-3.js |
| ansFixed | 8222 | 12 | — | 0120-giac-3.js |
| ansNot | 8234 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8248 | 1 | — | 0120-giac-3.js |
| hasConstant | 8281 | 4 | — | 0120-giac-3.js |
| rowValue | 8286 | 9 | — | 0120-giac-3.js |
| insertText | 8299 | 1 | — | 0120-giac-3.js |
| wrapValue | 8300 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8303 | 7 | — | 0120-giac-3.js |
| roundHowText | 8311 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8317 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8323 | 1 | — | 0120-giac-3.js |
| sureZeros | 8328 | 5 | — | 0120-giac-3.js |
| farFrom | 8334 | 8 | — | 0120-giac-3.js |
| halfUlp | 8343 | 1 | — | 0120-giac-3.js |
| keptValue | 8351 | 11 | — | 0120-giac-3.js |
| applyUnc | 8364 | 1 | — | 0120-giac-3.js |
| settlePM | 8369 | 1 | — | 0120-giac-3.js |
| settleUnc | 8374 | 24 | — | 0120-giac-3.js |
| pmRight | 8415 | 1 | — | 0120-giac-3.js |
| lossKind | 8416 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8431 | 1 | — | 0120-giac-3.js |
| lossFound | 8435 | 18 | — | 0120-giac-3.js |
| settleLoss | 8455 | 35 | — | 0120-giac-3.js |
| lossPreview | 8492 | 6 | — | 0120-giac-3.js |
| decParts | 8500 | 1 | — | 0120-giac-3.js |
| sigDigits | 8502 | 1 | — | 0120-giac-3.js |
| roundSig | 8504 | 1 | — | 0120-giac-3.js |
| decAgree | 8506 | 1 | — | 0120-giac-3.js |
| curPrecision | 8508 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8512 | 1 | — | 0120-giac-3.js |
| ansBack | 8528 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8546 | 1 | — | 0120-giac-3.js |
| bigGet | 8552 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8555 | 1 | — | 0120-giac-3.js |
| bigTried | 8556 | 1 | — | 0120-giac-3.js |
| hpGet | 8557 | 1 | — | 0120-giac-3.js |
| selUnc | 8561 | 5 | — | 0120-giac-3.js |
| lineUsable | 8567 | 1 | — | 0120-giac-3.js |
| refApprox | 8569 | 7 | — | 0120-giac-3.js |
| refineRefs | 8580 | 36 | — | 0120-giac-3.js |
| askExact | 8626 | 8 | — | 0120-giac-3.js |
| askValue | 8634 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8650 | 23 | — | 0120-giac-3.js |
| knowSure | 8675 | 26 | — | 0120-giac-3.js |
| sureRefs | 8702 | 6 | — | 0120-giac-3.js |
| lineAgain | 8713 | 1 | — | 0120-giac-3.js |
| ungrouped | 8714 | 1 | — | 0120-giac-3.js |
| bigExact | 8715 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8756 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8768 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8774 | 4 | — | 0120-giac-3.js |
| insertResult | 8779 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8818 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8827 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8829 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8835 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8836 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8844 | 1 | — | 0120-giac-3.js |
| renderHistory | 8852 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8891 | 4 | — | 0120-giac-3.js |
| drawOlder | 8895 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8910 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8914 | 12 | — | 0120-giac-3.js |
| historyItem | 8927 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8990 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9016 | 16 | — | 0120-giac-3.js |
| oneItems | 9039 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9040 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9041 | 11 | — | 0120-giac-3.js |
| oneLines | 9052 | 14 | — | 0120-giac-3.js |
| edgeFade | 9068 | 6 | — | 0120-giac-3.js |
| fadeSel | 9078 | 1 | — | 0120-giac-3.js |
| fadesIn | 9079 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9092 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9104 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9135 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9187 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9188 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9196 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9231 | 1 | — | 0120-giac-3.js |
| historyMenu | 9232 | 93 | — | 0120-giac-3.js |
| functionOfX | 9328 | 8 | — | 0120-giac-3.js |
| outerParens | 9337 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9356 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9415 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9425 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9435 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9448 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9453 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9465 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9467 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9480 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9483 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9503 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9509 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9510 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9517 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9547 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9548 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9552 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9570 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9688 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9736 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9927 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9989 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10024 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10045 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11159 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11173 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11176 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11182 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11183 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11200 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11204 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11205 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11217 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11227 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11289 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11329 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11462 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11504 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11511 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11512 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11524 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11525 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11526 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11527 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11533 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11559 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11573 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11580 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11596 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11665 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11707 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11716 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11725 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11734 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11744 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11760 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11768 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11774 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11790 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11795 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11807 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11808 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11810 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11813 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11819 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11832 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11833 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11835 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11842 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11860 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11871 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11876 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11897 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11907 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11917 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11924 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11932 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11933 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11982 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11986 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11996 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12045 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12063 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12064 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12065 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12066 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12069 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12074 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12081 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12084 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12097 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12099 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12110 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12118 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12146 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12148 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12162 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12178 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12212 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12226 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12233 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12234 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12246 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12251 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12413 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12423 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12441 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12450 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12471 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12477 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12498 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12504 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12514 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12529 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12561 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12566 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12605 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12635 | 4 | — | 0150-a-line-of-the.js |
| layers | 12639 | 17 | — | 0150-a-line-of-the.js |
| panel | 12658 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12703 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12778 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12786 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12803 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12854 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12884 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12911 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12916 | 14 | — | 0160-examples.js |
| runStarter | 12930 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12940 | 1 | — | 0160-examples.js |
| useExample | 13082 | 4 | — | 0160-examples.js |
| openExamples | 13086 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13122 | 8 | — | 0170-catalogs.js |
| readCatalog | 13137 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13203 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13211 | 7 | — | 0170-catalogs.js |
| catName | 13259 | 1 | — | 0170-catalogs.js |
| openCatalog | 13429 | 68 | — | 0170-catalogs.js |
| localName | 13502 | 8 | — | 0170-catalogs.js |
| catalogRow | 13510 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13550 | 6 | — | 0170-catalogs.js |
| argSep | 13558 | 1 | — | 0170-catalogs.js |
| syntaxText | 13559 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13570 | 4 | — | 0170-catalogs.js |
| useItem | 13574 | 5 | — | 0170-catalogs.js |
| unitText | 13617 | 5 | — | 0170-catalogs.js |
| loadSugData | 13622 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13629 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13657 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13673 | 15 | — | 0170-catalogs.js |
| unitsIn | 13690 | 14 | — | 0170-catalogs.js |
| unitNote | 13704 | 1 | — | 0170-catalogs.js |
| conversionChips | 13742 | 13 | — | 0170-catalogs.js |
| nameChips | 13757 | 40 | — | 0170-catalogs.js |
| unitCategory | 13798 | 4 | — | 0170-catalogs.js |
| showSuggest | 13802 | 11 | — | 0170-catalogs.js |
| applySuggest | 13814 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13841 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13883 | 62 | — | 0170-catalogs.js |
| argContext | 13951 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13969 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14006 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14038 | 1 | — | 0180-plot.js |
| topParts | 14040 | 12 | — | 0180-plot.js |
| topEquals | 14053 | 9 | — | 0180-plot.js |
| polarText | 14063 | 1 | — | 0180-plot.js |
| lineItems | 14065 | 28 | — | 0180-plot.js |
| equal2dKey | 14097 | 1 | — | 0180-plot.js |
| equal2dFor | 14098 | 9 | — | 0180-plot.js |
| plotItems | 14107 | 7 | — | 0180-plot.js |
| itemDefines | 14117 | 1 | — | 0180-plot.js |
| boxKind | 14132 | 1 | — | 0180-plot.js |
| tRange | 14134 | 1 | — | 0180-plot.js |
| sampleCurve | 14136 | 28 | — | 0180-plot.js |
| marchCells | 14166 | 48 | — | 0180-plot.js |
| gridAxis | 14214 | 1 | — | 0180-plot.js |
| computeImplicit | 14216 | 50 | — | 0180-plot.js |
| implicitWindow | 14267 | 8 | — | 0180-plot.js |
| shownExpr | 14278 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14290 | 1 | — | 0190-sliders.js |
| fkLetters | 14293 | 4 | — | 0190-sliders.js |
| sliderLetters | 14297 | 10 | — | 0190-sliders.js |
| withSliders | 14308 | 4 | — | 0190-sliders.js |
| sliderOf | 14315 | 9 | — | 0190-sliders.js |
| sliderSet | 14324 | 5 | — | 0190-sliders.js |
| sliderValues | 14329 | 5 | — | 0190-sliders.js |
| sliderShown | 14334 | 1 | — | 0190-sliders.js |
| sliderBox | 14337 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14465 | 22 | — | 0190-sliders.js |
| sliderGif | 14489 | 39 | — | 0190-sliders.js |
| frameWithBand | 14529 | 12 | — | 0190-sliders.js |
| closedCurve | 14543 | 6 | — | 0190-sliders.js |
| selfCrossings | 14555 | 35 | — | 0190-sliders.js |
| crossesItself | 14590 | 40 | — | 0190-sliders.js |
| polarCover | 14639 | 42 | — | 0190-sliders.js |
| overlapShare | 14681 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14721 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14752 | 1 | — | 0190-sliders.js |
| curveValue | 14753 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14774 | 23 | — | 0190-sliders.js |
| computeCurves | 14797 | 12 | — | 0190-sliders.js |
| curvesBox | 14810 | 8 | — | 0190-sliders.js |
| drawCurves | 14818 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14838 | 10 | — | 0190-sliders.js |
| openPlot | 14848 | 213 | — | 0190-sliders.js |
| openPlotWith | 15069 | 30 | — | 0190-sliders.js |
| askEngine | 15104 | 4 | — | 0190-sliders.js |
| askNumber | 15113 | 4 | — | 0190-sliders.js |
| askText | 15119 | 1 | — | 0190-sliders.js |
| withoutC | 15123 | 8 | — | 0190-sliders.js |
| applyPending | 15132 | 45 | — | 0190-sliders.js |
| compute | 15177 | 98 | — | 0190-sliders.js |
| autoView | 15275 | 50 | — | 0190-sliders.js |
| ctlRoom | 15326 | 4 | — | 0190-sliders.js |
| withoutRoom | 15331 | 5 | — | 0190-sliders.js |
| gifRoom | 15337 | 5 | — | 0190-sliders.js |
| niceStep | 15342 | 6 | — | 0190-sliders.js |
| fmt | 15349 | 7 | — | 0190-sliders.js |
| gridValues | 15358 | 8 | — | 0190-sliders.js |
| viewOk | 15367 | 4 | — | 0190-sliders.js |
| draw | 15371 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15482 | 27 | — | 0190-sliders.js |
| shortValue | 15511 | 10 | — | 0190-sliders.js |
| zoom | 15521 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15552 | 134 | — | 0190-sliders.js |
| showPoint | 15686 | 22 | — | 0190-sliders.js |
| setItems | 15709 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15741 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15789 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15790 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15795 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15811 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15815 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15816 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15831 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15860 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15874 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15899 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15961 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15966 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15967 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15969 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15973 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15985 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15999 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16005 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16014 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16040 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16058 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16082 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16094 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16103 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16106 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16108 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16116 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16136 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16159 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16167 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16169 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16183 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16209 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16211 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16217 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16232 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16240 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16242 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16262 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16285 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16291 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16298 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16320 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16351 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16357 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16367 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16399 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16419 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16421 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16431 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16449 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16457 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16464 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16481 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16493 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16506 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16508 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16513 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16519 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16520 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16522 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16523 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16530 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16540 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16548 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16600 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16621 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16626 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16634 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16649 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16681 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16750 | 65 | — | 0230-area.js |
| syncAreaBox | 16816 | 8 | — | 0230-area.js |
| setAreaOpen | 16826 | 11 | — | 0230-area.js |
| revToggled | 16839 | 11 | — | 0230-area.js |
| revFailed | 16858 | 6 | — | 0230-area.js |
| revLit | 16864 | 1 | — | 0230-area.js |
| revTo3d | 16865 | 25 | — | 0230-area.js |
| revHint | 16892 | 13 | — | 0230-area.js |
| revReady | 16907 | 7 | — | 0230-area.js |
| buildShapes | 16918 | 27 | — | 0230-area.js |
| buildShapes2d | 16945 | 1 | — | 0230-area.js |
| drawShape2d | 16948 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16960 | 23 | — | 0230-area.js |
| areaG | 16983 | 1 | — | 0230-area.js |
| areaTyped | 16987 | 1 | — | 0230-area.js |
| areaPairChanged | 16988 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17060 | 16 | — | 0230-area.js |
| findCrossings | 17080 | 44 | — | 0230-area.js |
| crossingsOver | 17127 | 12 | — | 0230-area.js |
| short | 17140 | 1 | — | 0230-area.js |
| splitRoots | 17142 | 8 | — | 0230-area.js |
| computeArea | 17153 | 12 | — | 0230-area.js |
| areaNotDrawn | 17166 | 10 | — | 0230-area.js |
| areaKey | 17177 | 4 | — | 0230-area.js |
| showAreaMode | 17181 | 7 | — | 0230-area.js |
| setAreaMode | 17188 | 11 | — | 0230-area.js |
| revealArea | 17200 | 9 | — | 0230-area.js |
| computeAreaOnly | 17210 | 95 | — | 0230-area.js |
| seriesY | 17307 | 11 | — | 0230-area.js |
| drawArea | 17318 | 88 | — | 0230-area.js |
| fmtK | 17407 | 5 | — | 0230-area.js |
| revState | 17413 | 4 | — | 0230-area.js |
| revUndoable | 17417 | 12 | — | 0230-area.js |
| revRestore | 17429 | 7 | — | 0230-area.js |
| revOpen | 17437 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17456 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17457 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17459 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17464 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17476 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17479 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17492 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17507 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17556 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17563 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17570 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17581 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17604 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17625 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17639 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17649 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17653 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17708 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17710 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17856 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17883 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17974 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18120 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18152 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18165 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18181 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18182 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18184 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18196 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18209 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18216 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18220 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18231 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18437 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18454 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18620 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18638 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18641 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18665 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18685 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18692 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18717 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18730 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18796 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18909 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18944 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18957 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18987 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19009 | 1 | — | 0260-volume.js |
| shapeTo3d | 19011 | 7 | — | 0260-volume.js |
| buildVolume3d | 19018 | 146 | — | 0260-volume.js |
| volumeAuto | 19166 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19178 | 7 | — | 0260-volume.js |
| drawSphere | 19187 | 26 | — | 0260-volume.js |
| clearVolume | 19214 | 8 | — | 0260-volume.js |
| setVolumeShade | 19224 | 15 | — | 0260-volume.js |
| solidNow | 19247 | 7 | — | 0260-volume.js |
| showSolidValues | 19254 | 17 | — | 0260-volume.js |
| solidRefresh | 19272 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19277 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19284 | 30 | — | 0260-volume.js |
| volumeSetup | 19315 | 10 | — | 0260-volume.js |
| realRegion | 19335 | 10 | — | 0260-volume.js |
| findRealRegion | 19345 | 58 | — | 0260-volume.js |
| signChanges | 19404 | 9 | — | 0260-volume.js |
| polar | 19413 | 1 | — | 0260-volume.js |
| regionExpr | 19416 | 6 | — | 0260-volume.js |
| regionNumeric | 19424 | 10 | — | 0260-volume.js |
| regionDigits | 19435 | 1 | — | 0260-volume.js |
| regionExact | 19441 | 1 | — | 0260-volume.js |
| regionIntegral | 19444 | 8 | — | 0260-volume.js |
| aboutValue | 19453 | 1 | — | 0260-volume.js |
| computeVolume | 19456 | 32 | — | 0260-volume.js |
| encOffer | 19491 | 9 | — | 0260-volume.js |
| computeSurface | 19502 | 71 | — | 0260-volume.js |
| encD | 19596 | 1 | — | 0260-volume.js |
| encGrid | 19598 | 5 | — | 0260-volume.js |
| encParts | 19604 | 22 | — | 0260-volume.js |
| encEdge | 19628 | 14 | — | 0260-volume.js |
| nearSimples | 19643 | 12 | — | 0260-volume.js |
| nearSimple | 19655 | 1 | — | 0260-volume.js |
| shiftSq | 19657 | 1 | — | 0260-volume.js |
| encValues | 19659 | 1 | — | 0260-volume.js |
| encRound | 19661 | 39 | — | 0260-volume.js |
| encRect | 19702 | 33 | — | 0260-volume.js |
| encSum | 19737 | 28 | — | 0260-volume.js |
| encNumeric | 19767 | 6 | — | 0260-volume.js |
| encText | 19774 | 12 | — | 0260-volume.js |
| encExpr | 19788 | 13 | — | 0260-volume.js |
| encIntegral | 19803 | 20 | — | 0260-volume.js |
| encRegion | 19826 | 34 | — | 0260-volume.js |
| computeEnclosed | 19861 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19951 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19952 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19965 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19977 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19998 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20000 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20100 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20173 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20190 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20190 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20192 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20200 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20215 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20223 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20229 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20264 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20274 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20286 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20370 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20376 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20385 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20464 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20466 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20475 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20500 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20531 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20597 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20617 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20630 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20641 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20642 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20648 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20706 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20707 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20707 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20708 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20709 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20710 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20711 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20748 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20762 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20763 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20769 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20793 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20802 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20837 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20844 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20847 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20854 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20872 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20879 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20907 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20913 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20914 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21104 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21117 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21167 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21175 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21191 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21225 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21243 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21244 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21251 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21257 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21269 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21274 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21289 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21308 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21329 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21379 | 10 | — | 0290-3d-plot-1.js |
| labText | 21390 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21393 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21394 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21405 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21420 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21425 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21444 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21459 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21488 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21490 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21492 | 1 | — | 0290-3d-plot-1.js |
| digits | 21494 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21504 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21508 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21515 | 29 | — | 0290-3d-plot-1.js |
| digText | 21545 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21554 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21556 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21558 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21562 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21574 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21654 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21663 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21679 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21686 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21859 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21886 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21915 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21936 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21948 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21961 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21974 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22032 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22035 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22064 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22142 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22173 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22214 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22259 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22266 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22272 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22281 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22286 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22292 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22293 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22294 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22298 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22299 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22300 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22308 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22360 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22384 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22441 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22471 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22504 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22528 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22535 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22594 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22601 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22812 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22831 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22874 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22877 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22878 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22880 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22884 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22890 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23005 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23054 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23074 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23209 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23222 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23279 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23400 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23565 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23608 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23809 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23830 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23832 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23843 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23862 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23893 | 1 | — | 0310-3d-plot-3.js |
| pp | 23895 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23898 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23905 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23915 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23922 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23960 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24000 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24008 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24015 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24045 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24047 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24054 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24071 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24085 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24160 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24275 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24345 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24374 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24427 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24452 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24511 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24523 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24775 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24779 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25566 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25579 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25600 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25631 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25851 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25852 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25854 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25863 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25864 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25866 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25869 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25870 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25876 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25887 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25888 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25901 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25934 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25948 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25968 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25991 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26015 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26035 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26052 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26057 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26063 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26077 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26078 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26095 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26121 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26135 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26159 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26172 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26199 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26743 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26749 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26753 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26754 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26755 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26761 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26780 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26838 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26842 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26848 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26856 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26869 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27074 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27131 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27134 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27137 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27138 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27139 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27165 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27172 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27184 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27193 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27213 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27236 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27242 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27246 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27265 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27303 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27347 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27381 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27383 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27384 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27390 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27392 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27404 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27417 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27429 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27440 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27459 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27472 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27494 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27501 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27513 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27518 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27563 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27591 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27606 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27654 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27902 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27927 | 14 | — | 0380-user-definitions.js |
| noteNames | 27942 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27961 | 8 | — | 0380-user-definitions.js |
| noArgument | 27970 | 1 | — | 0380-user-definitions.js |
| savedForm | 27972 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27977 | 30 | — | 0380-user-definitions.js |
| renameDef | 28011 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28022 | 5 | — | 0380-user-definitions.js |
| defsNow | 28060 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28066 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28082 | 1 | — | 0380-user-definitions.js |
| openDefs | 28083 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28238 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28246 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28265 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28293 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28303 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28304 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28313 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28324 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28334 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28378 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28399 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28411 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28424 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28437 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28438 | 28 | — | 0400-history-search-selection.js |
| selKey | 28471 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28472 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28496 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28521 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28529 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28558 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28565 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28579 | 15 | — | 0400-history-search-selection.js |
| selMore | 28594 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28667 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28672 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28684 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28685 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28701 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28710 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28740 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28754 | 7 | — | 0410-memory-keys.js |
| showMemory | 28761 | 11 | — | 0410-memory-keys.js |
| memOp | 28778 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28797 | 1 | — | 0410-memory-keys.js |
| memRecall | 28806 | 3 | — | 0410-memory-keys.js |
| memAdd | 28811 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28881 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28895 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28912 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28917 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28934 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28944 | 5 | — | 0420-what-is-new.js |
| CARDS | 28951 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28959 | 5 | — | 0420-what-is-new.js |
| closeNews | 28966 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28967 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29011 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29034 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29035 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29038 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29049 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29051 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29079 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29085 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29093 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29098 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29107 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29157 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29159 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29175 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29185 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29195 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29203 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29205 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29226 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29248 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29266 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29275 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29292 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29295 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29301 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29310 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29320 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29331 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29356 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29360 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29367 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29388 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29389 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29403 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29409 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29415 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29430 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29534 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29541 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29569 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29575 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29584 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29591 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29598 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29604 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29609 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29614 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29615 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29616 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29625 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29630 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29641 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29648 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29672 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29675 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29692 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29723 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29733 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29738 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29741 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29744 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29748 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29759 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29778 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30000 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30017 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30019 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30027 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30031 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30038 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30047 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30054 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30061 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30084 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30085 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30089 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30101 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30115 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30177 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30210 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30297 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30310 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30347 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30349 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30351 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30354 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30361 | 1 | — | 0440-everyday-calculations.js |
| grown | 30364 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30366 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30445 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30447 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30486 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30493 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30495 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30496 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30498 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30498 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30500 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30502 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30513 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30517 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30534 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30535 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30539 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30598 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30608 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30618 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30716 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30790 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30839 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30916 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30960 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30970 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31030 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31039 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31059 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31060 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31061 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31066 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31067 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31113 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31128 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31132 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31138 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31144 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31191 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31207 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31209 | 5 | — | 0460-statistics-1.js |
| statNum | 31215 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31230 | 5 | — | 0460-statistics-1.js |
| statVal | 31239 | 4 | — | 0460-statistics-1.js |
| statPlain | 31251 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31262 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31274 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31286 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31299 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31306 | 4 | — | 0460-statistics-1.js |
| statMedian | 31316 | 1 | — | 0460-statistics-1.js |
| statSum | 31320 | 5 | — | 0460-statistics-1.js |
| statOne | 31326 | 17 | — | 0460-statistics-1.js |
| allSame | 31346 | 1 | — | 0460-statistics-1.js |
| statLine | 31349 | 17 | — | 0460-statistics-1.js |
| statR2 | 31368 | 10 | — | 0460-statistics-1.js |
| statModels | 31379 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31496 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31510 | 1 | — | 0460-statistics-1.js |
| notePut | 31511 | 1 | — | 0460-statistics-1.js |
| noteSum | 31512 | 1 | — | 0460-statistics-1.js |
| cellPut | 31515 | 1 | — | 0460-statistics-1.js |
| cellSum | 31516 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31517 | 21 | — | 0460-statistics-1.js |
| slipKey | 31566 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31568 | 155 | — | 0460-statistics-1.js |
| importDecode | 31740 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31758 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31779 | 7 | — | 0460-statistics-1.js |
| importParse | 31787 | 33 | — | 0460-statistics-1.js |
| importFailText | 31820 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31834 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31849 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31925 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31949 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31955 | 2 | — | 0460-statistics-1.js |
| noteWord | 31959 | 1 | — | 0460-statistics-1.js |
| noteUses | 31961 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31975 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32665 | 9 | — | 0470-statistics-2.js |
| DISTS | 32675 | 7 | — | 0470-statistics-2.js |
| distCheck | 32684 | 7 | — | 0470-statistics-2.js |
| distPdf | 32692 | 14 | — | 0470-statistics-2.js |
| distMoments | 32727 | 7 | — | 0470-statistics-2.js |
| distRange | 32734 | 8 | — | 0470-statistics-2.js |
| distExpr | 32748 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32763 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32783 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32826 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32854 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32870 | 8 | — | 0470-statistics-2.js |
| tickNum | 32878 | 1 | — | 0470-statistics-2.js |
| binStep | 32882 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32893 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32895 | 1 | — | 0470-statistics-2.js |
| statsNow | 32901 | 1 | — | 0470-statistics-2.js |
| statsWith | 32908 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32920 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32943 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32957 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33711 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33717 | 5 | — | 0470-statistics-2.js |
| unitKind | 33735 | 1 | — | 0470-statistics-2.js |
| convUnits | 33738 | 1 | — | 0470-statistics-2.js |
| unitShort | 33740 | 1 | — | 0470-statistics-2.js |
| unitName | 33742 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33744 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33745 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33747 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33749 | 4 | — | 0470-statistics-2.js |
| plainText | 33759 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33761 | 6 | — | 0470-statistics-2.js |
| currencySign | 33768 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33775 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33777 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33780 | 1 | — | 0470-statistics-2.js |
| unitParts | 33782 | 13 | — | 0470-statistics-2.js |
| unitWords | 33796 | 1 | — | 0470-statistics-2.js |
| unitFind | 33798 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33820 | 33 | — | 0470-statistics-2.js |
| openConverter | 33855 | 5 | — | 0470-statistics-2.js |
| convertPane | 33867 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33874 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34338 | 1 | — | 0480-tools-1.js |
| toolMatches | 34339 | 6 | — | 0480-tools-1.js |
| toolTexts | 34350 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34363 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34372 | 4 | — | 0480-tools-1.js |
| toolMoment | 34381 | 1 | — | 0480-tools-1.js |
| toolCopy | 34382 | 1 | — | 0480-tools-1.js |
| toolKeep | 34383 | 1 | — | 0480-tools-1.js |
| toolMemo | 34385 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34386 | 1 | — | 0480-tools-1.js |
| itApi | 34387 | 8 | — | 0480-tools-1.js |
| loadCAD | 34396 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34402 | 4 | — | 0480-tools-1.js |
| cadApi | 34406 | 12 | — | 0480-tools-1.js |
| openCAD | 34418 | 4 | — | 0480-tools-1.js |
| pickCad | 34424 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34449 | 8 | — | 0480-tools-1.js |
| cadArrived | 34457 | 26 | — | 0480-tools-1.js |
| loadAR | 34484 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34487 | 4 | — | 0480-tools-1.js |
| arApi | 34493 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34500 | 3 | — | 0480-tools-1.js |
| loadTech | 34506 | 4 | — | 0480-tools-1.js |
| jsonOf | 34510 | 1 | — | 0480-tools-1.js |
| techApi | 34511 | 23 | — | 0480-tools-1.js |
| openTech | 34534 | 3 | — | 0480-tools-1.js |
| openToolLine | 34538 | 1 | — | 0480-tools-1.js |
| itKindOf | 34543 | 17 | — | 0480-tools-1.js |
| itWork | 34560 | 4 | — | 0480-tools-1.js |
| itPreview | 34565 | 8 | — | 0480-tools-1.js |
| itCommit | 34574 | 13 | — | 0480-tools-1.js |
| updateItBand | 34590 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34606 | 3 | — | 0480-tools-1.js |
| useTool | 34609 | 11 | — | 0480-tools-1.js |
| toolRow | 34620 | 5 | — | 0480-tools-1.js |
| openTools | 34625 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34691 | 2 | — | 0480-tools-1.js |
| PV | 34694 | 23 | — | 0480-tools-1.js |
| PHYS | 34719 | 146 | — | 0480-tools-1.js |
| sigDigits | 34866 | 8 | — | 0480-tools-1.js |
| sigRound | 34878 | 17 | — | 0480-tools-1.js |
| unitShow | 34896 | 1 | — | 0480-tools-1.js |
| supNum | 34897 | 1 | — | 0480-tools-1.js |
| unitDim | 34900 | 8 | — | 0480-tools-1.js |
| closedExpr | 34911 | 1 | — | 0480-tools-1.js |
| physValue | 34912 | 16 | — | 0480-tools-1.js |
| physParse | 34929 | 6 | — | 0480-tools-1.js |
| physAsk | 34948 | 1 | — | 0480-tools-1.js |
| physGate | 34950 | 21 | — | 0480-tools-1.js |
| physSolve | 34971 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35023 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35220 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35221 | 1 | — | 0480-tools-1.js |
| prRng | 35224 | 5 | — | 0480-tools-1.js |
| prGcd | 35229 | 1 | — | 0480-tools-1.js |
| prQ | 35230 | 1 | — | 0480-tools-1.js |
| prQtext | 35231 | 1 | — | 0480-tools-1.js |
| prPoly | 35234 | 9 | — | 0480-tools-1.js |
| prMake | 35244 | 75 | — | 0480-tools-1.js |
| prSteps | 35320 | 1 | — | 0480-tools-1.js |
| prAsk | 35321 | 6 | — | 0480-tools-1.js |
| prAnswer | 35328 | 8 | — | 0480-tools-1.js |
| prParts | 35337 | 7 | — | 0480-tools-1.js |
| prJudge | 35345 | 23 | — | 0480-tools-1.js |
| prHint | 35369 | 11 | — | 0480-tools-1.js |
| prRedo | 35380 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35381 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35382 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35386 | 2 | — | 0480-tools-1.js |
| prIsIT | 35388 | 1 | — | 0480-tools-1.js |
| prSub | 35389 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35390 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35391 | 76 | — | 0480-tools-1.js |
| prAskIT | 35467 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35493 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35505 | 18 | — | 0480-tools-1.js |
| prHintIT | 35524 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35552 | 32 | — | 0480-tools-1.js |
| itGoName | 35700 | 6 | — | 0490-tools-2.js |
| itGo | 35706 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35711 | 23 | — | 0490-tools-2.js |
| openITIndex | 35734 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35748 | 13 | — | 0490-tools-2.js |
| prPrint | 35761 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35771 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35881 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35965 | 1 | — | 0490-tools-2.js |
| cardOf | 35974 | 1 | — | 0490-tools-2.js |
| levelName | 35975 | 1 | — | 0490-tools-2.js |
| openLearn | 35976 | 30 | — | 0490-tools-2.js |
| cardGraph | 36007 | 37 | — | 0490-tools-2.js |
| cardExample | 36048 | 18 | — | 0490-tools-2.js |
| cardSection | 36066 | 1 | — | 0490-tools-2.js |
| symLearned | 36083 | 1 | — | 0490-tools-2.js |
| symDictInto | 36084 | 25 | — | 0490-tools-2.js |
| symExample | 36113 | 7 | — | 0490-tools-2.js |
| symSlider | 36121 | 28 | — | 0490-tools-2.js |
| openSymCard | 36150 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36177 | 33 | — | 0490-tools-2.js |
| openCard | 36211 | 34 | — | 0490-tools-2.js |
| autoArgs | 36246 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36247 | 27 | — | 0490-tools-2.js |
| keyWhere | 36278 | 8 | — | 0490-tools-2.js |
| howShown | 36286 | 1 | — | 0490-tools-2.js |
| howGo | 36287 | 1 | — | 0490-tools-2.js |
| howRow | 36288 | 9 | — | 0490-tools-2.js |
| cardForLine | 36298 | 24 | — | 0490-tools-2.js |
| cardKeys | 36323 | 1 | — | 0490-tools-2.js |
| cardHow | 36328 | 7 | — | 0490-tools-2.js |
| lsE | 36336 | 1 | — | 0490-tools-2.js |
| lsS | 36337 | 1 | — | 0490-tools-2.js |
| ownText | 36339 | 1 | — | 0490-tools-2.js |
| lessonFill | 36350 | 10 | — | 0490-tools-2.js |
| prHow | 36362 | 1 | — | 0490-tools-2.js |
| unitSheet | 36365 | 10 | — | 0490-tools-2.js |
| newestLine | 36378 | 1 | — | 0490-tools-2.js |
| openToolId | 36379 | 1 | — | 0490-tools-2.js |
| open3dTry | 36380 | 7 | — | 0490-tools-2.js |
| needLine | 36387 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36388 | 36 | — | 0490-tools-2.js |
| openAppCard | 36424 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36443 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36448 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36456 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36468 | 8 | — | 0500-lists.js |
| openLists | 36476 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36500 | 2 | — | 0510-result-actions.js |
| copyActs | 36502 | 1 | — | 0510-result-actions.js |
| valueSheet | 36503 | 6 | — | 0510-result-actions.js |
| resultSheet | 36517 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36530 | 7 | — | 0510-result-actions.js |
| keepResult | 36545 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36555 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36731 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36939 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36981 | 1 | — | 0520-settings.js |
| updateChips | 36982 | 12 | — | 0520-settings.js |
| fitBar | 37002 | 6 | — | 0520-settings.js |
| fitEntry | 37027 | 27 | — | 0520-settings.js |
| fieldInSight | 37056 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37066 | 10 | — | 0520-settings.js |
| precisionOther | 37077 | 6 | — | 0520-settings.js |
| cycle | 37083 | 7 | — | 0520-settings.js |
| quickNow | 37094 | 1 | — | 0520-settings.js |
| quickSheet | 37095 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37117 | 6 | — | 0520-settings.js |
| saveSettings | 37128 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37146 | 5 | — | 0530-about.js |
| shareApp | 37152 | 6 | — | 0530-about.js |
| sendFeedback | 37160 | 9 | — | 0530-about.js |
| openAbout | 37169 | 51 | — | 0530-about.js |
| loadLicenses | 37221 | 10 | — | 0530-about.js |
| openLicenses | 37231 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37260 | 1 | — | 0540-pro.js |
| proPrompt | 37266 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37303 | 5 | — | 0540-pro.js |
| openTerms | 37311 | 1 | — | 0540-pro.js |
| cautionLine | 37317 | 4 | — | 0540-pro.js |
| joinSentences | 37322 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37327 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37339 | 1 | — | 0540-pro.js |
| PRO_LINE | 37341 | 24 | — | 0540-pro.js |
| PRO_INFO | 37366 | 32 | — | 0540-pro.js |
| proFeatures | 37402 | 7 | — | 0540-pro.js |
| proIco | 37432 | 6 | — | 0540-pro.js |
| freeFeatures | 37439 | 6 | — | 0540-pro.js |
| openPro | 37445 | 7 | — | 0540-pro.js |
| proStrip | 37456 | 18 | — | 0540-pro.js |
| fillPro | 37474 | 78 | — | 0540-pro.js |
| buyPro | 37552 | 4 | — | 0540-pro.js |
| restorePro | 37556 | 5 | — | 0540-pro.js |
| proChanged | 37562 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37578 | 30 | — | 0550-export.js |
| plainNumber | 37613 | 4 | — | 0550-export.js |
| clearHistImport | 37625 | 4 | histImport | 0550-export.js |
| importHistory | 37629 | 6 | histImport | 0550-export.js |
| csvContext | 37650 | 6 | — | 0550-export.js |
| readContext | 37656 | 13 | — | 0550-export.js |
| mapSnapshot | 37669 | 1 | — | 0550-export.js |
| fitFormOk | 37674 | 1 | — | 0550-export.js |
| histArith | 37675 | 1 | — | 0550-export.js |
| histValueOk | 37676 | 1 | — | 0550-export.js |
| saysExact | 37679 | 1 | — | 0550-export.js |
| keptValueOk | 37680 | 1 | — | 0550-export.js |
| histDec | 37688 | 1 | — | 0550-export.js |
| histKindCell | 37696 | 1 | — | 0550-export.js |
| histValueCell | 37704 | 1 | — | 0550-export.js |
| histSolFits | 37707 | 9 | — | 0550-export.js |
| histValueFits | 37719 | 21 | — | 0550-export.js |
| histToolFromFile | 37744 | 15 | — | 0550-export.js |
| exprForm | 37763 | 1 | — | 0550-export.js |
| histKeyExpr | 37764 | 1 | — | 0550-export.js |
| histFromComma | 37766 | 7 | — | 0550-export.js |
| histFromFile | 37777 | 6 | — | 0550-export.js |
| histExprFromFile | 37786 | 4 | — | 0550-export.js |
| histMinute | 37792 | 1 | — | 0550-export.js |
| histFileSame | 37805 | 23 | — | 0550-export.js |
| histAnswerKey | 37831 | 6 | — | 0550-export.js |
| histSameLine | 37840 | 2 | — | 0550-export.js |
| renumberRead | 37846 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37861 | 6 | — | 0550-export.js |
| parseHistoryFile | 37868 | 98 | — | 0550-export.js |
| histCsvKey | 37991 | 1 | — | 0550-export.js |
| readHistoryFile | 38000 | 85 | histPinned | 0550-export.js |
| historyFileText | 38089 | 1 | — | 0550-export.js |
| exportHistory | 38092 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38116 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38121 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38129 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38139 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38145 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38154 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38172 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38202 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38225 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38237 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38248 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38286 | 7 | — | 0570-back-pause.js |
| resetKeys | 38297 | 5 | — | 0570-back-pause.js |
| resetSheet | 38302 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38327 | 12 | — | 0570-back-pause.js |
| undoReady | 38341 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38345 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38347 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38350 | 7 | — | 0570-back-pause.js |
| resetAll | 38357 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38387 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38396 | 23 | — | 0570-back-pause.js |
| defsOf | 38419 | 1 | — | 0570-back-pause.js |
| namesGone | 38421 | 10 | — | 0570-back-pause.js |
| putBackLater | 38434 | 7 | — | 0570-back-pause.js |
| lostSheet | 38443 | 10 | — | 0570-back-pause.js |
| resetUndo | 38453 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38514 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38523 | 4 | — | 0570-back-pause.js |
| plainObj | 38527 | 1 | — | 0570-back-pause.js |
| keptInner | 38529 | 1 | — | 0570-back-pause.js |
| nameOk | 38531 | 1 | — | 0570-back-pause.js |
| textOk | 38532 | 1 | — | 0570-back-pause.js |
| defVarOk | 38533 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38534 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38537 | 2 | — | 0570-back-pause.js |
| backupValue | 38540 | 57 | — | 0570-back-pause.js |
| backupCheck | 38600 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38649 | 4 | — | 0570-back-pause.js |
| utf8Size | 38674 | 10 | — | 0570-back-pause.js |
| megabytes | 38684 | 1 | — | 0570-back-pause.js |
| groupedInt | 38685 | 1 | — | 0570-back-pause.js |
| backupOver | 38687 | 35 | — | 0570-back-pause.js |
| backupData | 38723 | 24 | — | 0570-back-pause.js |
| backupExport | 38747 | 31 | — | 0570-back-pause.js |
| backupSaved | 38779 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38793 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38811 | 13 | — | 0570-back-pause.js |
| backupArrived | 38825 | 7 | — | 0570-back-pause.js |
| backupSheet | 38833 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38863 | 1 | — | 0570-back-pause.js |
| defineEach | 38865 | 13 | — | 0570-back-pause.js |
| backupApply | 38878 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38929 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38930 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38963 | 3 | — | 0580-boot.js |
| activeSkin | 38966 | 1 | — | 0580-boot.js |
| skinFace | 38968 | 6 | — | 0580-boot.js |
| openSettingAt | 38975 | 8 | — | 0580-boot.js |
| openThemes | 38984 | 5 | — | 0580-boot.js |
| closeSkinTip | 38994 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38995 | 21 | skinTip | 0580-boot.js |
| tellBars | 39019 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39029 | 7 | — | 0580-boot.js |
| addKeyHint | 39037 | 4 | — | 0580-boot.js |
| syncKeyHints | 39041 | 6 | — | 0580-boot.js |
| fitKeyHints | 39049 | 13 | — | 0580-boot.js |
| applyTheme | 39063 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39094 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39119 | 19 | — | 0580-boot.js |
| chooseLanguage | 39141 | 5 | — | 0580-boot.js |
| langAutoLabel | 39147 | 5 | — | 0580-boot.js |
| langAutoNote | 39152 | 1 | — | 0580-boot.js |
| setLanguage | 39153 | 25 | — | 0580-boot.js |
| boot | 39202 | 29 | — | 0580-boot.js |
| startupMark | 39236 | 8 | — | 0580-boot.js |
| startEngine | 39244 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
