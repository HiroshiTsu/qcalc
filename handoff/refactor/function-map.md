# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,389、ページの関数の一番上の関数 1,809、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24793 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32971 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31989 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26213 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5773 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33894 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24537 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27668 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29792 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14862 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36752 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18245 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26883 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23622 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9747 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20928 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35044 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22615 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21700 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18468 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12265 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23414 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31582 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28097 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19032 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34739 | 146 | tools | 0480-tools-1.js |
| revShells | 17724 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17988 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5069 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15566 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12435 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1897 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2892 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1718 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11489 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1904 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2397 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28278 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8862 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2859 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28391 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31861 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1901 | 57 | 2 | keepLine, releaseKept |
| histSel | 1878 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1906 | 8 | 2 | liveCell, liveCellOff |
| page | 2188 | 8 | 2 | setPage, settingsChanged |
| sugData | 13604 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1880 | 5 | 2 | memAdd, memOp |
| backupTip | 38951 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1878 | 4 | 2 | closeNews, showNews |
| fromBand | 1907 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5695 | 4 | 2 | commit, commitWork |
| stopping | 5695 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39016 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 351 | 2 | 2 | hideToast, toast |
| histQuery | 1878 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1906 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1977 | 2 | 2 | autoFold, foldKeys |
| refitT | 871 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 957 | 1 | 2 | openSettings, saveSettings |
| livePending | 1905 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3614 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5695 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12924 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13604 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37645 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38259 | 1 | 2 | fileSaved, saveText |
| S | 922 | 81 | 1 | openSettings |
| NF | 989 | 46 | 1 | applyNumFmt |
| commaMode | 989 | 30 | 1 | applyNumFmt |
| engineReady | 3614 | 11 | 1 | startEngine |
| ansNos | 1736 | 10 | 1 | setAnsNos |
| PRO | 1276 | 6 | 1 | proChanged |
| dualKeys | 2397 | 6 | 1 | applyDualKeys |
| keysFolded | 2441 | 6 | 1 | foldKeys |
| rpnKeys | 2352 | 5 | 1 | buildKeypad |
| histTouching | 1920 | 4 | 1 | histTouchEnd |
| digitsSeen | 29208 | 4 | 1 | digitsMark |
| histReveal | 1910 | 3 | 1 | revealHistLine |
| pinch | 2037 | 3 | 1 | bindPinch |
| engineName | 37157 | 3 | 1 | startEngine |
| ansFromPage | 583 | 2 | 1 | setAnsFromPage |
| liveRes | 1905 | 2 | 1 | showPreview |
| progEl | 2569 | 2 | 1 | progBand |
| rpnEl | 2769 | 2 | 1 | rpnPaint |
| previewTimer | 3614 | 2 | 1 | exprChanged |
| busyTimer | 5695 | 2 | 1 | commitWork |
| flashTimer | 6066 | 2 | 1 | flashRecorded |
| iRad | 15977 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 344 | 1 | — | 0020-helpers.js |
| vibrate | 349 | 1 | — | 0020-helpers.js |
| toast | 354 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 383 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 388 | 7 | toastTimer | 0020-helpers.js |
| copyText | 397 | 4 | — | 0020-helpers.js |
| openUrl | 401 | 4 | — | 0020-helpers.js |
| manualLang | 415 | 1 | — | 0020-helpers.js |
| manualUrl | 416 | 1 | — | 0020-helpers.js |
| manualPdf | 417 | 1 | — | 0020-helpers.js |
| loadManual | 418 | 11 | — | 0020-helpers.js |
| openManualWeb | 430 | 4 | — | 0020-helpers.js |
| openManual | 435 | 13 | — | 0020-helpers.js |
| renderManual | 448 | 33 | — | 0020-helpers.js |
| manualGo | 481 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 539 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 589 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 849 | 1 | — | 0040-settings.js |
| clampText | 850 | 1 | — | 0040-settings.js |
| textFactor | 851 | 1 | — | 0040-settings.js |
| textScale | 852 | 1 | — | 0040-settings.js |
| histScale | 853 | 1 | — | 0040-settings.js |
| wrapMode | 861 | 1 | — | 0040-settings.js |
| wrapChars | 862 | 1 | — | 0040-settings.js |
| applyWrap | 863 | 5 | — | 0040-settings.js |
| applyTextSize | 874 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 890 | 5 | refitT | 0040-settings.js |
| setTextFactor | 897 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 971 | 4 | — | 0050-number-format.js |
| localeFormat | 978 | 11 | — | 0050-number-format.js |
| groupLike | 996 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1011 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1051 | 14 | — | 0050-number-format.js |
| isDigit | 1065 | 1 | — | 0050-number-format.js |
| ungroupDots | 1071 | 5 | — | 0050-number-format.js |
| unApart | 1079 | 1 | — | 0050-number-format.js |
| toInternal | 1080 | 12 | — | 0050-number-format.js |
| basedPoint | 1093 | 1 | — | 0050-number-format.js |
| toDisplay | 1098 | 1 | — | 0050-number-format.js |
| answerDisplay | 1100 | 1 | — | 0050-number-format.js |
| withSigns | 1101 | 7 | — | 0050-number-format.js |
| displayed | 1108 | 8 | — | 0050-number-format.js |
| mathSource | 1133 | 13 | — | 0050-number-format.js |
| commaMath | 1147 | 17 | — | 0050-number-format.js |
| decSign | 1165 | 1 | — | 0050-number-format.js |
| digitSpaces | 1177 | 27 | — | 0050-number-format.js |
| groupedRun | 1207 | 11 | — | 0050-number-format.js |
| barsProblem | 1221 | 5 | — | 0050-number-format.js |
| formatProblem | 1227 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1277 | 8 | — | 0060-pro.js |
| proOffered | 1285 | 1 | — | 0060-pro.js |
| hasPro | 1286 | 1 | — | 0060-pro.js |
| proGate | 1357 | 6 | — | 0060-pro.js |
| maxPrecision | 1363 | 1 | — | 0060-pro.js |
| try3dLeft | 1373 | 4 | — | 0060-pro.js |
| can3d | 1377 | 1 | — | 0060-pro.js |
| may3d | 1379 | 1 | — | 0060-pro.js |
| open3dOk | 1381 | 6 | — | 0060-pro.js |
| startTry3d | 1387 | 6 | — | 0060-pro.js |
| endTry3d | 1394 | 7 | — | 0060-pro.js |
| showTry3d | 1401 | 1 | — | 0060-pro.js |
| trycadLeft | 1406 | 1 | — | 0060-pro.js |
| trycadMark | 1410 | 1 | — | 0060-pro.js |
| trycadWasOn | 1411 | 1 | — | 0060-pro.js |
| cadOk | 1412 | 12 | — | 0060-pro.js |
| endTrycad | 1424 | 6 | — | 0060-pro.js |
| left3d | 1432 | 6 | — | 0060-pro.js |
| reviewApi | 1462 | 4 | — | 0060-pro.js |
| reviewRec | 1466 | 1 | — | 0060-pro.js |
| installTime | 1474 | 6 | — | 0060-pro.js |
| reviewWhy | 1481 | 22 | — | 0060-pro.js |
| reviewMoment | 1504 | 6 | — | 0060-pro.js |
| askReview | 1510 | 6 | — | 0060-pro.js |
| reviewNote | 1516 | 1 | — | 0060-pro.js |
| noteUse | 1522 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1527 | 9 | — | 0060-pro.js |
| reviewDone | 1537 | 7 | — | 0060-pro.js |
| decimalsOnly | 1551 | 1 | — | 0060-pro.js |
| withFraction | 1553 | 1 | — | 0060-pro.js |
| optsFor | 1554 | 4 | — | 0060-pro.js |
| addNotes | 1561 | 4 | — | 0060-pro.js |
| exactBeside | 1568 | 4 | — | 0060-pro.js |
| plainerForms | 1572 | 19 | — | 0060-pro.js |
| engineOpts | 1591 | 7 | — | 0060-pro.js |
| timeLimit | 1623 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1641 | 14 | — | 0070-history.js |
| histLineCheck | 1683 | 16 | — | 0070-history.js |
| validAnsNo | 1699 | 1 | — | 0070-history.js |
| histNoOf | 1717 | 1 | — | 0070-history.js |
| numberLines | 1720 | 6 | histNo | 0070-history.js |
| ansSkip | 1735 | 1 | — | 0070-history.js |
| setAnsNos | 1744 | 4 | ansNos | 0070-history.js |
| ansOf | 1750 | 13 | — | 0070-history.js |
| ansFollowHistory | 1765 | 9 | — | 0070-history.js |
| ansOfNow | 1775 | 7 | — | 0070-history.js |
| keepAsAns | 1784 | 15 | — | 0070-history.js |
| ansAgain | 1799 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1822 | 6 | — | 0070-history.js |
| ansNowAt | 1829 | 6 | — | 0070-history.js |
| toAsk | 1850 | 1 | — | 0070-history.js |
| askUses | 1851 | 16 | — | 0070-history.js |
| saveHistoryNow | 1868 | 1 | — | 0070-history.js |
| trimHistory | 1871 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1931 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1937 | 1 | — | 0080-elements-1.js |
| histUser | 1938 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1939 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1965 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1980 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1991 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2013 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2019 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2038 | 1 | — | 0080-elements-1.js |
| pinchApply | 2041 | 9 | — | 0080-elements-1.js |
| freezeLong | 2054 | 9 | — | 0080-elements-1.js |
| thawLong | 2063 | 1 | — | 0080-elements-1.js |
| bindPinch | 2064 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2174 | 1 | — | 0080-elements-1.js |
| makeKey | 2213 | 46 | — | 0080-elements-1.js |
| bindPress | 2262 | 25 | — | 0080-elements-1.js |
| openVarPop | 2290 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2302 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2308 | 1 | — | 0080-elements-1.js |
| symPage | 2312 | 23 | — | 0080-elements-1.js |
| symFields | 2336 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2353 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2399 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2422 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2423 | 12 | — | 0080-elements-1.js |
| foldKeys | 2442 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2458 | 35 | — | 0080-elements-1.js |
| setPage | 2493 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2506 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2519 | 9 | — | 0080-elements-1.js |
| progOn | 2539 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2540 | 4 | — | 0080-elements-1.js |
| progType | 2545 | 7 | — | 0080-elements-1.js |
| progInt | 2553 | 5 | — | 0080-elements-1.js |
| progParts | 2558 | 11 | — | 0080-elements-1.js |
| progBand | 2570 | 10 | progEl | 0080-elements-1.js |
| progSave | 2580 | 1 | — | 0080-elements-1.js |
| rpnClean | 2596 | 10 | — | 0080-elements-1.js |
| rpnItem | 2607 | 8 | — | 0080-elements-1.js |
| rpnLine | 2616 | 1 | — | 0080-elements-1.js |
| rpnFill | 2618 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2625 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2632 | 1 | — | 0080-elements-1.js |
| rpnSave | 2634 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2635 | 1 | — | 0080-elements-1.js |
| rpnKey | 2639 | 7 | — | 0080-elements-1.js |
| rpnArg | 2649 | 14 | — | 0080-elements-1.js |
| rpnWork | 2666 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2676 | 1 | — | 0080-elements-1.js |
| rpnTake | 2677 | 16 | — | 0080-elements-1.js |
| rpnOp | 2693 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2718 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2729 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2740 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2746 | 7 | — | 0080-elements-1.js |
| rpnShown | 2757 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2770 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2799 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2802 | 6 | — | 0080-elements-1.js |
| progRefresh | 2809 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2814 | 37 | — | 0080-elements-1.js |
| offerUndo | 2860 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2865 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2883 | 6 | — | 0080-elements-1.js |
| nfOpts | 2893 | 1 | — | 0080-elements-1.js |
| tgt | 2897 | 1 | — | 0080-elements-1.js |
| boxed | 2897 | 1 | — | 0080-elements-1.js |
| targetChanged | 2900 | 1 | — | 0080-elements-1.js |
| boxSelected | 2902 | 1 | — | 0080-elements-1.js |
| stepOver | 2904 | 1 | — | 0080-elements-1.js |
| insert | 2905 | 34 | — | 0080-elements-1.js |
| naturalKey | 2944 | 17 | — | 0080-elements-1.js |
| naturalMove | 2963 | 11 | — | 0080-elements-1.js |
| mlOn | 2982 | 1 | — | 0080-elements-1.js |
| mlSetup | 2993 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3024 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3026 | 1 | — | 0080-elements-1.js |
| mlFromField | 3030 | 22 | — | 0080-elements-1.js |
| mlPlain | 3052 | 5 | — | 0080-elements-1.js |
| mlChanged | 3059 | 9 | — | 0080-elements-1.js |
| mlText | 3068 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3069 | 2 | — | 0080-elements-1.js |
| mlWords | 3072 | 5 | — | 0080-elements-1.js |
| mlInsert | 3078 | 14 | — | 0080-elements-1.js |
| mlAction | 3093 | 8 | — | 0080-elements-1.js |
| action | 3101 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3191 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3310 | 14 | — | 0080-elements-1.js |
| autosize | 3324 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3346 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3353 | 15 | — | 0080-elements-1.js |
| revealX | 3368 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3391 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3426 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3427 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3463 | 1 | — | 0086-key-modes.js |
| kmParen | 3465 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3471 | 5 | — | 0086-key-modes.js |
| kmBuild | 3476 | 12 | — | 0086-key-modes.js |
| firstModes | 3489 | 5 | — | 0086-key-modes.js |
| kmTitle | 3494 | 1 | — | 0086-key-modes.js |
| kmChoose | 3495 | 5 | — | 0086-key-modes.js |
| kmSet | 3500 | 4 | — | 0086-key-modes.js |
| kmSync | 3505 | 23 | — | 0086-key-modes.js |
| kmLeave | 3529 | 1 | — | 0086-key-modes.js |
| focusExpr | 3530 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3544 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3563 | 9 | — | 0090-elements-2.js |
| givenExpr | 3579 | 25 | — | 0090-elements-2.js |
| normalizeField | 3604 | 7 | — | 0090-elements-2.js |
| noteField | 3621 | 9 | — | 0090-elements-2.js |
| stepField | 3630 | 13 | — | 0090-elements-2.js |
| syncTyping | 3645 | 1 | — | 0090-elements-2.js |
| exprChanged | 3646 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3667 | 1 | — | 0090-elements-2.js |
| asRead | 3668 | 1 | — | 0090-elements-2.js |
| treeProblem | 3670 | 23 | — | 0090-elements-2.js |
| isOpen | 3694 | 1 | — | 0090-elements-2.js |
| updateMathView | 3698 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3731 | 9 | — | 0090-elements-2.js |
| mathMarks | 3743 | 9 | — | 0090-elements-2.js |
| naturalSource | 3758 | 8 | — | 0090-elements-2.js |
| revealAt | 3766 | 10 | — | 0090-elements-2.js |
| revealIn | 3777 | 5 | — | 0090-elements-2.js |
| inputNotes | 3828 | 72 | — | 0090-elements-2.js |
| withNotes | 3902 | 10 | — | 0090-elements-2.js |
| previewFor | 3914 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3939 | 9 | — | 0090-elements-2.js |
| previewRefs | 3951 | 9 | — | 0090-elements-2.js |
| stopPreview | 3962 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3963 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4002 | 17 | — | 0090-elements-2.js |
| resultOf | 4021 | 1 | — | 0090-elements-2.js |
| shownText | 4022 | 6 | — | 0090-elements-2.js |
| displayResult | 4028 | 7 | — | 0090-elements-2.js |
| typedAgain | 4039 | 5 | — | 0090-elements-2.js |
| copyResultText | 4044 | 5 | — | 0090-elements-2.js |
| latexOf | 4052 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4086 | 20 | — | 0090-elements-2.js |
| ungroupText | 4108 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4114 | 4 | — | 0090-elements-2.js |
| resultText | 4118 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4129 | 40 | — | 0090-elements-2.js |
| supText | 4182 | 1 | — | 0090-elements-2.js |
| topApprox | 4184 | 13 | — | 0090-elements-2.js |
| answerWords | 4200 | 6 | — | 0090-elements-2.js |
| resultLines | 4207 | 7 | — | 0090-elements-2.js |
| hasUnits | 4215 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4223 | 7 | — | 0090-elements-2.js |
| numberNodes | 4233 | 41 | — | 0090-elements-2.js |
| plainInto | 4275 | 14 | — | 0090-elements-2.js |
| groupText | 4295 | 14 | — | 0090-elements-2.js |
| mathWords | 4313 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4377 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4408 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4445 | 7 | — | 0090-elements-2.js |
| showResult | 4452 | 20 | — | 0090-elements-2.js |
| showReply | 4472 | 1 | — | 0090-elements-2.js |
| fitLines | 4475 | 34 | — | 0090-elements-2.js |
| isMathWord | 4512 | 1 | — | 0090-elements-2.js |
| mathResult | 4515 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4726 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4727 | 6 | — | 0090-elements-2.js |
| argName | 4813 | 8 | — | 0090-elements-2.js |
| argNames | 4821 | 1 | — | 0090-elements-2.js |
| kindText | 4822 | 7 | — | 0090-elements-2.js |
| localMessage | 4831 | 16 | — | 0090-elements-2.js |
| sayable | 4855 | 1 | — | 0090-elements-2.js |
| POLE | 4856 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4857 | 1 | — | 0090-elements-2.js |
| typedCall | 4859 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4863 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4874 | 1 | — | 0100-giac-1.js |
| casKind | 4878 | 4 | — | 0100-giac-1.js |
| lateReply | 4882 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4884 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4897 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4898 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4908 | 7 | — | 0100-giac-1.js |
| casHint | 4916 | 13 | — | 0100-giac-1.js |
| casLoad | 4932 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4936 | 9 | — | 0100-giac-1.js |
| casFailText | 4947 | 1 | — | 0100-giac-1.js |
| casPlain | 4954 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4955 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4960 | 6 | — | 0100-giac-1.js |
| casChecks | 4969 | 1 | — | 0100-giac-1.js |
| casSame | 4970 | 1 | — | 0100-giac-1.js |
| casClose | 4970 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4971 | 1 | — | 0100-giac-1.js |
| casCheck | 4971 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4978 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5008 | 21 | — | 0100-giac-1.js |
| casAngled | 5034 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5040 | 16 | — | 0100-giac-1.js |
| casSigned | 5059 | 9 | — | 0100-giac-1.js |
| casTry | 5069 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5217 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5240 | 65 | — | 0100-giac-1.js |
| whyNone | 5306 | 6 | — | 0100-giac-1.js |
| topArgs | 5313 | 10 | — | 0100-giac-1.js |
| orderNote | 5325 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5328 | 1 | — | 0100-giac-1.js |
| engineForm | 5329 | 1 | — | 0100-giac-1.js |
| exactAgain | 5340 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5351 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5389 | 15 | — | 0100-giac-1.js |
| quantityName | 5404 | 1 | — | 0100-giac-1.js |
| dimText | 5406 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5418 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5428 | 11 | — | 0100-giac-1.js |
| targetOf | 5440 | 19 | — | 0100-giac-1.js |
| dimSum | 5460 | 1 | — | 0100-giac-1.js |
| powersOf | 5461 | 1 | — | 0100-giac-1.js |
| sourceOf | 5463 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5482 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5483 | 1 | — | 0100-giac-1.js |
| otherKind | 5484 | 1 | — | 0100-giac-1.js |
| nearKind | 5487 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5545 | 25 | — | 0100-giac-1.js |
| showPreview | 5578 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5590 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5591 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5592 | 39 | — | 0100-giac-1.js |
| inchHint | 5634 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5648 | 1 | — | 0100-giac-1.js |
| symbolNote | 5651 | 21 | — | 0100-giac-1.js |
| inNote | 5673 | 4 | — | 0100-giac-1.js |
| inchNote | 5677 | 10 | — | 0100-giac-1.js |
| cutMessage | 5688 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5710 | 1 | — | 0100-giac-1.js |
| fieldStep | 5711 | 1 | — | 0100-giac-1.js |
| later | 5712 | 1 | — | 0100-giac-1.js |
| waits | 5713 | 1 | — | 0100-giac-1.js |
| commit | 5734 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5753 | 5 | — | 0100-giac-1.js |
| unanswered | 5760 | 7 | — | 0100-giac-1.js |
| exactCame | 5770 | 3 | — | 0100-giac-1.js |
| commitWork | 5773 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6058 | 1 | — | 0100-giac-1.js |
| keptStale | 6059 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6063 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6067 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6077 | 12 | — | 0100-giac-1.js |
| keepLine | 6089 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6130 | 20 | — | 0100-giac-1.js |
| releaseKept | 6152 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6184 | 1 | — | 0100-giac-1.js |
| keptCut | 6191 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6242 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6267 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6300 | 16 | — | 0100-giac-1.js |
| definitionKept | 6318 | 23 | — | 0100-giac-1.js |
| definitionMade | 6341 | 11 | — | 0100-giac-1.js |
| setInput | 6352 | 12 | — | 0100-giac-1.js |
| hasAns | 6370 | 1 | — | 0110-giac-2.js |
| ansResolved | 6371 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6392 | 7 | — | 0110-giac-2.js |
| announce | 6424 | 7 | — | 0110-giac-2.js |
| formBoxes | 6457 | 1 | — | 0110-giac-2.js |
| cfRow | 6459 | 1 | — | 0110-giac-2.js |
| cfCol | 6460 | 1 | — | 0110-giac-2.js |
| cfOp | 6461 | 1 | — | 0110-giac-2.js |
| cfBig | 6462 | 1 | — | 0110-giac-2.js |
| cfT | 6463 | 1 | — | 0110-giac-2.js |
| cfLbl | 6464 | 1 | — | 0110-giac-2.js |
| textWidth | 6564 | 1 | — | 0110-giac-2.js |
| cfTeX | 6566 | 1 | — | 0110-giac-2.js |
| renderTeX | 6567 | 4 | — | 0110-giac-2.js |
| scanBox | 6575 | 11 | — | 0110-giac-2.js |
| boxText | 6587 | 5 | — | 0110-giac-2.js |
| asUnknown | 6595 | 5 | — | 0110-giac-2.js |
| formUnknown | 6603 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6605 | 9 | — | 0110-giac-2.js |
| formVar | 6615 | 5 | — | 0110-giac-2.js |
| formValue | 6620 | 10 | — | 0110-giac-2.js |
| eqNames | 6631 | 4 | — | 0110-giac-2.js |
| countEq | 6635 | 1 | — | 0110-giac-2.js |
| formProblems | 6637 | 36 | — | 0110-giac-2.js |
| formMissing | 6674 | 9 | — | 0110-giac-2.js |
| openForm | 6684 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6807 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6869 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6893 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6943 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6947 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6982 | 7 | — | 0110-giac-2.js |
| showCellPos | 6989 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6994 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7023 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7033 | 1 | — | 0110-giac-2.js |
| buildEquations | 7034 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7068 | 2 | — | 0110-giac-2.js |
| removeEquation | 7070 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7081 | 6 | — | 0110-giac-2.js |
| eqSide | 7088 | 5 | — | 0110-giac-2.js |
| solveExpr | 7093 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7107 | 4 | — | 0110-giac-2.js |
| closeForm | 7111 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7123 | 4 | — | 0110-giac-2.js |
| focusBox | 7130 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7139 | 11 | — | 0110-giac-2.js |
| formEnter | 7153 | 17 | — | 0110-giac-2.js |
| formChanged | 7170 | 68 | — | 0110-giac-2.js |
| revealResult | 7242 | 14 | — | 0110-giac-2.js |
| formInsert | 7257 | 17 | — | 0110-giac-2.js |
| formCalculate | 7274 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7307 | 8 | — | 0110-giac-2.js |
| formRestore | 7315 | 8 | — | 0110-giac-2.js |
| formRemember | 7324 | 19 | — | 0110-giac-2.js |
| keepDraft | 7346 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7351 | 5 | — | 0110-giac-2.js |
| formStep | 7357 | 14 | — | 0110-giac-2.js |
| formClear | 7371 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7382 | 23 | — | 0110-giac-2.js |
| matrixCells | 7406 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7416 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7429 | 8 | — | 0110-giac-2.js |
| tableIn | 7446 | 18 | — | 0110-giac-2.js |
| splitRow | 7464 | 1 | — | 0110-giac-2.js |
| pasteValue | 7480 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7488 | 10 | — | 0110-giac-2.js |
| pastedValues | 7499 | 7 | — | 0110-giac-2.js |
| pastedCells | 7507 | 8 | — | 0110-giac-2.js |
| pasteText | 7517 | 6 | — | 0110-giac-2.js |
| clipApi | 7526 | 1 | — | 0110-giac-2.js |
| clipShow | 7529 | 4 | — | 0110-giac-2.js |
| clipLook | 7533 | 8 | — | 0110-giac-2.js |
| clipPaste | 7541 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7554 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7623 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7632 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7661 | 27 | — | 0110-giac-2.js |
| parseBlock | 7689 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7703 | 21 | — | 0110-giac-2.js |
| formPaste | 7724 | 28 | — | 0110-giac-2.js |
| splitTop | 7754 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7765 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7808 | 9 | — | 0110-giac-2.js |
| hasX | 7823 | 1 | — | 0110-giac-2.js |
| r6 | 7824 | 1 | — | 0110-giac-2.js |
| eqVars | 7825 | 4 | — | 0110-giac-2.js |
| formGraphable | 7829 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7849 | 12 | — | 0110-giac-2.js |
| around | 7861 | 1 | — | 0110-giac-2.js |
| pairText | 7863 | 1 | — | 0110-giac-2.js |
| formGraph | 7864 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7948 | 11 | — | 0120-giac-3.js |
| plotSystem | 7960 | 15 | — | 0120-giac-3.js |
| matrixRows | 7986 | 15 | — | 0120-giac-3.js |
| graphRoute | 8001 | 39 | — | 0120-giac-3.js |
| graphOf | 8040 | 23 | — | 0120-giac-3.js |
| graphLabel | 8064 | 2 | — | 0120-giac-3.js |
| plottable | 8071 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8080 | 1 | — | 0120-giac-3.js |
| beforeClose | 8082 | 4 | — | 0120-giac-3.js |
| selectBox | 8088 | 17 | — | 0120-giac-3.js |
| firstPart | 8107 | 1 | — | 0120-giac-3.js |
| referenceParts | 8121 | 1 | — | 0120-giac-3.js |
| referenceText | 8122 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8123 | 1 | — | 0120-giac-3.js |
| lineRefs | 8125 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8126 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8153 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8175 | 1 | — | 0120-giac-3.js |
| asValue | 8178 | 1 | — | 0120-giac-3.js |
| refsPut | 8180 | 23 | — | 0120-giac-3.js |
| putAns | 8209 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8220 | 1 | — | 0120-giac-3.js |
| isOwnName | 8231 | 1 | — | 0120-giac-3.js |
| ansApart | 8232 | 1 | — | 0120-giac-3.js |
| ansFixed | 8233 | 12 | — | 0120-giac-3.js |
| ansNot | 8245 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8259 | 1 | — | 0120-giac-3.js |
| hasConstant | 8292 | 4 | — | 0120-giac-3.js |
| rowValue | 8297 | 9 | — | 0120-giac-3.js |
| insertText | 8310 | 1 | — | 0120-giac-3.js |
| wrapValue | 8311 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8314 | 7 | — | 0120-giac-3.js |
| roundHowText | 8322 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8328 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8334 | 1 | — | 0120-giac-3.js |
| sureZeros | 8339 | 5 | — | 0120-giac-3.js |
| farFrom | 8345 | 8 | — | 0120-giac-3.js |
| halfUlp | 8354 | 1 | — | 0120-giac-3.js |
| keptValue | 8362 | 11 | — | 0120-giac-3.js |
| applyUnc | 8375 | 1 | — | 0120-giac-3.js |
| settlePM | 8380 | 1 | — | 0120-giac-3.js |
| settleUnc | 8385 | 24 | — | 0120-giac-3.js |
| pmRight | 8426 | 1 | — | 0120-giac-3.js |
| lossKind | 8427 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8442 | 1 | — | 0120-giac-3.js |
| lossFound | 8446 | 18 | — | 0120-giac-3.js |
| settleLoss | 8466 | 35 | — | 0120-giac-3.js |
| lossPreview | 8503 | 6 | — | 0120-giac-3.js |
| decParts | 8511 | 1 | — | 0120-giac-3.js |
| sigDigits | 8513 | 1 | — | 0120-giac-3.js |
| roundSig | 8515 | 1 | — | 0120-giac-3.js |
| decAgree | 8517 | 1 | — | 0120-giac-3.js |
| curPrecision | 8519 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8523 | 1 | — | 0120-giac-3.js |
| ansBack | 8539 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8557 | 1 | — | 0120-giac-3.js |
| bigGet | 8563 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8566 | 1 | — | 0120-giac-3.js |
| bigTried | 8567 | 1 | — | 0120-giac-3.js |
| hpGet | 8568 | 1 | — | 0120-giac-3.js |
| selUnc | 8572 | 5 | — | 0120-giac-3.js |
| lineUsable | 8578 | 1 | — | 0120-giac-3.js |
| refApprox | 8580 | 7 | — | 0120-giac-3.js |
| refineRefs | 8591 | 36 | — | 0120-giac-3.js |
| askExact | 8637 | 8 | — | 0120-giac-3.js |
| askValue | 8645 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8661 | 23 | — | 0120-giac-3.js |
| knowSure | 8686 | 26 | — | 0120-giac-3.js |
| sureRefs | 8713 | 6 | — | 0120-giac-3.js |
| lineAgain | 8724 | 1 | — | 0120-giac-3.js |
| ungrouped | 8725 | 1 | — | 0120-giac-3.js |
| bigExact | 8726 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8767 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8779 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8785 | 4 | — | 0120-giac-3.js |
| insertResult | 8790 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8829 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8838 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8840 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8846 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8847 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8855 | 1 | — | 0120-giac-3.js |
| renderHistory | 8863 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8902 | 4 | — | 0120-giac-3.js |
| drawOlder | 8906 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8921 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8925 | 12 | — | 0120-giac-3.js |
| historyItem | 8938 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9001 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9027 | 16 | — | 0120-giac-3.js |
| oneItems | 9050 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9051 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9052 | 11 | — | 0120-giac-3.js |
| oneLines | 9063 | 14 | — | 0120-giac-3.js |
| edgeFade | 9079 | 6 | — | 0120-giac-3.js |
| fadeSel | 9089 | 1 | — | 0120-giac-3.js |
| fadesIn | 9090 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9103 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9115 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9146 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9198 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9199 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9207 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9242 | 1 | — | 0120-giac-3.js |
| historyMenu | 9243 | 93 | — | 0120-giac-3.js |
| functionOfX | 9339 | 8 | — | 0120-giac-3.js |
| outerParens | 9348 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9367 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9426 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9436 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9446 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9459 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9464 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9476 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9478 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9491 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9494 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9514 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9520 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9521 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9528 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9558 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9559 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9563 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9581 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9699 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9747 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9938 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10000 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10035 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10056 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11170 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11184 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11187 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11193 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11194 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11211 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11215 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11216 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11228 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11238 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11300 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11340 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11473 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11515 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11522 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11523 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11535 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11536 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11537 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11538 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11544 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11570 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11584 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11591 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11607 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11676 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11718 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11727 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11736 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11745 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11755 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11771 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11779 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11785 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11801 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11806 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11818 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11819 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11821 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11824 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11830 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11843 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11844 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11846 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11853 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11874 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11885 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11890 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11911 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11921 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11931 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11938 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11946 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11947 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11996 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12000 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12010 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12059 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12077 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12078 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12079 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12080 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12083 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12088 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12095 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12098 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12111 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12113 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12124 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12132 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12160 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12162 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12176 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12192 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12226 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12240 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12247 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12248 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12260 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12265 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12427 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12437 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12455 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12464 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12485 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12491 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12512 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12518 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12528 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12543 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12575 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12580 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12619 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12649 | 4 | — | 0150-a-line-of-the.js |
| layers | 12653 | 17 | — | 0150-a-line-of-the.js |
| panel | 12672 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12717 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12792 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12800 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12817 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12868 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12898 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12925 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12930 | 14 | — | 0160-examples.js |
| runStarter | 12944 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12954 | 1 | — | 0160-examples.js |
| useExample | 13096 | 4 | — | 0160-examples.js |
| openExamples | 13100 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13136 | 8 | — | 0170-catalogs.js |
| readCatalog | 13151 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13217 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13225 | 7 | — | 0170-catalogs.js |
| catName | 13273 | 1 | — | 0170-catalogs.js |
| openCatalog | 13443 | 68 | — | 0170-catalogs.js |
| localName | 13516 | 8 | — | 0170-catalogs.js |
| catalogRow | 13524 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13564 | 6 | — | 0170-catalogs.js |
| argSep | 13572 | 1 | — | 0170-catalogs.js |
| syntaxText | 13573 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13584 | 4 | — | 0170-catalogs.js |
| useItem | 13588 | 5 | — | 0170-catalogs.js |
| unitText | 13631 | 5 | — | 0170-catalogs.js |
| loadSugData | 13636 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13643 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13671 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13687 | 15 | — | 0170-catalogs.js |
| unitsIn | 13704 | 14 | — | 0170-catalogs.js |
| unitNote | 13718 | 1 | — | 0170-catalogs.js |
| conversionChips | 13756 | 13 | — | 0170-catalogs.js |
| nameChips | 13771 | 40 | — | 0170-catalogs.js |
| unitCategory | 13812 | 4 | — | 0170-catalogs.js |
| showSuggest | 13816 | 11 | — | 0170-catalogs.js |
| applySuggest | 13828 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13855 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13897 | 62 | — | 0170-catalogs.js |
| argContext | 13965 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13983 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14020 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14052 | 1 | — | 0180-plot.js |
| topParts | 14054 | 12 | — | 0180-plot.js |
| topEquals | 14067 | 9 | — | 0180-plot.js |
| polarText | 14077 | 1 | — | 0180-plot.js |
| lineItems | 14079 | 28 | — | 0180-plot.js |
| equal2dKey | 14111 | 1 | — | 0180-plot.js |
| equal2dFor | 14112 | 9 | — | 0180-plot.js |
| plotItems | 14121 | 7 | — | 0180-plot.js |
| itemDefines | 14131 | 1 | — | 0180-plot.js |
| boxKind | 14146 | 1 | — | 0180-plot.js |
| tRange | 14148 | 1 | — | 0180-plot.js |
| sampleCurve | 14150 | 28 | — | 0180-plot.js |
| marchCells | 14180 | 48 | — | 0180-plot.js |
| gridAxis | 14228 | 1 | — | 0180-plot.js |
| computeImplicit | 14230 | 50 | — | 0180-plot.js |
| implicitWindow | 14281 | 8 | — | 0180-plot.js |
| shownExpr | 14292 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14304 | 1 | — | 0190-sliders.js |
| fkLetters | 14307 | 4 | — | 0190-sliders.js |
| sliderLetters | 14311 | 10 | — | 0190-sliders.js |
| withSliders | 14322 | 4 | — | 0190-sliders.js |
| sliderOf | 14329 | 9 | — | 0190-sliders.js |
| sliderSet | 14338 | 5 | — | 0190-sliders.js |
| sliderValues | 14343 | 5 | — | 0190-sliders.js |
| sliderShown | 14348 | 1 | — | 0190-sliders.js |
| sliderBox | 14351 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14479 | 22 | — | 0190-sliders.js |
| sliderGif | 14503 | 39 | — | 0190-sliders.js |
| frameWithBand | 14543 | 12 | — | 0190-sliders.js |
| closedCurve | 14557 | 6 | — | 0190-sliders.js |
| selfCrossings | 14569 | 35 | — | 0190-sliders.js |
| crossesItself | 14604 | 40 | — | 0190-sliders.js |
| polarCover | 14653 | 42 | — | 0190-sliders.js |
| overlapShare | 14695 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14735 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14766 | 1 | — | 0190-sliders.js |
| curveValue | 14767 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14788 | 23 | — | 0190-sliders.js |
| computeCurves | 14811 | 12 | — | 0190-sliders.js |
| curvesBox | 14824 | 8 | — | 0190-sliders.js |
| drawCurves | 14832 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14852 | 10 | — | 0190-sliders.js |
| openPlot | 14862 | 213 | — | 0190-sliders.js |
| openPlotWith | 15083 | 30 | — | 0190-sliders.js |
| askEngine | 15118 | 4 | — | 0190-sliders.js |
| askNumber | 15127 | 4 | — | 0190-sliders.js |
| askText | 15133 | 1 | — | 0190-sliders.js |
| withoutC | 15137 | 8 | — | 0190-sliders.js |
| applyPending | 15146 | 45 | — | 0190-sliders.js |
| compute | 15191 | 98 | — | 0190-sliders.js |
| autoView | 15289 | 50 | — | 0190-sliders.js |
| ctlRoom | 15340 | 4 | — | 0190-sliders.js |
| withoutRoom | 15345 | 5 | — | 0190-sliders.js |
| gifRoom | 15351 | 5 | — | 0190-sliders.js |
| niceStep | 15356 | 6 | — | 0190-sliders.js |
| fmt | 15363 | 7 | — | 0190-sliders.js |
| gridValues | 15372 | 8 | — | 0190-sliders.js |
| viewOk | 15381 | 4 | — | 0190-sliders.js |
| draw | 15385 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15496 | 27 | — | 0190-sliders.js |
| shortValue | 15525 | 10 | — | 0190-sliders.js |
| zoom | 15535 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15566 | 134 | — | 0190-sliders.js |
| showPoint | 15700 | 22 | — | 0190-sliders.js |
| setItems | 15723 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15755 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15803 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15804 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15809 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15825 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15829 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15830 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15845 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15874 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15888 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15913 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15975 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15980 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15981 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15987 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15999 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16013 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16019 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16028 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16054 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16072 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16096 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16108 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16117 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16120 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16122 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16130 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16150 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16173 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16183 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16197 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16223 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16225 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16231 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16246 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16254 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16256 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16276 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16299 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16305 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16312 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16334 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16365 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16371 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16381 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16413 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16433 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16435 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16445 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16463 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16471 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16478 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16495 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16507 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16520 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16522 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16527 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16533 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16534 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16536 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16537 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16544 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16554 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16562 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16614 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16635 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16640 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16648 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16663 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16695 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16764 | 65 | — | 0230-area.js |
| syncAreaBox | 16830 | 8 | — | 0230-area.js |
| setAreaOpen | 16840 | 11 | — | 0230-area.js |
| revToggled | 16853 | 11 | — | 0230-area.js |
| revFailed | 16872 | 6 | — | 0230-area.js |
| revLit | 16878 | 1 | — | 0230-area.js |
| revTo3d | 16879 | 25 | — | 0230-area.js |
| revHint | 16906 | 13 | — | 0230-area.js |
| revReady | 16921 | 7 | — | 0230-area.js |
| buildShapes | 16932 | 27 | — | 0230-area.js |
| buildShapes2d | 16959 | 1 | — | 0230-area.js |
| drawShape2d | 16962 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16974 | 23 | — | 0230-area.js |
| areaG | 16997 | 1 | — | 0230-area.js |
| areaTyped | 17001 | 1 | — | 0230-area.js |
| areaPairChanged | 17002 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17074 | 16 | — | 0230-area.js |
| findCrossings | 17094 | 44 | — | 0230-area.js |
| crossingsOver | 17141 | 12 | — | 0230-area.js |
| short | 17154 | 1 | — | 0230-area.js |
| splitRoots | 17156 | 8 | — | 0230-area.js |
| computeArea | 17167 | 12 | — | 0230-area.js |
| areaNotDrawn | 17180 | 10 | — | 0230-area.js |
| areaKey | 17191 | 4 | — | 0230-area.js |
| showAreaMode | 17195 | 7 | — | 0230-area.js |
| setAreaMode | 17202 | 11 | — | 0230-area.js |
| revealArea | 17214 | 9 | — | 0230-area.js |
| computeAreaOnly | 17224 | 95 | — | 0230-area.js |
| seriesY | 17321 | 11 | — | 0230-area.js |
| drawArea | 17332 | 88 | — | 0230-area.js |
| fmtK | 17421 | 5 | — | 0230-area.js |
| revState | 17427 | 4 | — | 0230-area.js |
| revUndoable | 17431 | 12 | — | 0230-area.js |
| revRestore | 17443 | 7 | — | 0230-area.js |
| revOpen | 17451 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17470 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17471 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17473 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17478 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17490 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17493 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17506 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17521 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17570 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17577 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17584 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17595 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17618 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17639 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17653 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17663 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17667 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17722 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17724 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17870 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17897 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17988 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18134 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18166 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18179 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18195 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18196 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18198 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18210 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18223 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18230 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18234 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18245 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18451 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18468 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18634 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18652 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18655 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18679 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18699 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18706 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18731 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18744 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18810 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18923 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18958 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18971 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19001 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19023 | 1 | — | 0260-volume.js |
| shapeTo3d | 19025 | 7 | — | 0260-volume.js |
| buildVolume3d | 19032 | 146 | — | 0260-volume.js |
| volumeAuto | 19180 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19192 | 7 | — | 0260-volume.js |
| drawSphere | 19201 | 26 | — | 0260-volume.js |
| clearVolume | 19228 | 8 | — | 0260-volume.js |
| setVolumeShade | 19238 | 15 | — | 0260-volume.js |
| solidNow | 19261 | 7 | — | 0260-volume.js |
| showSolidValues | 19268 | 17 | — | 0260-volume.js |
| solidRefresh | 19286 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19291 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19298 | 30 | — | 0260-volume.js |
| volumeSetup | 19329 | 10 | — | 0260-volume.js |
| realRegion | 19349 | 10 | — | 0260-volume.js |
| findRealRegion | 19359 | 58 | — | 0260-volume.js |
| signChanges | 19418 | 9 | — | 0260-volume.js |
| polar | 19427 | 1 | — | 0260-volume.js |
| regionExpr | 19430 | 6 | — | 0260-volume.js |
| regionNumeric | 19438 | 10 | — | 0260-volume.js |
| regionDigits | 19449 | 1 | — | 0260-volume.js |
| regionExact | 19455 | 1 | — | 0260-volume.js |
| regionIntegral | 19458 | 8 | — | 0260-volume.js |
| aboutValue | 19467 | 1 | — | 0260-volume.js |
| computeVolume | 19470 | 32 | — | 0260-volume.js |
| encOffer | 19505 | 9 | — | 0260-volume.js |
| computeSurface | 19516 | 71 | — | 0260-volume.js |
| encD | 19610 | 1 | — | 0260-volume.js |
| encGrid | 19612 | 5 | — | 0260-volume.js |
| encParts | 19618 | 22 | — | 0260-volume.js |
| encEdge | 19642 | 14 | — | 0260-volume.js |
| nearSimples | 19657 | 12 | — | 0260-volume.js |
| nearSimple | 19669 | 1 | — | 0260-volume.js |
| shiftSq | 19671 | 1 | — | 0260-volume.js |
| encValues | 19673 | 1 | — | 0260-volume.js |
| encRound | 19675 | 39 | — | 0260-volume.js |
| encRect | 19716 | 33 | — | 0260-volume.js |
| encSum | 19751 | 28 | — | 0260-volume.js |
| encNumeric | 19781 | 6 | — | 0260-volume.js |
| encText | 19788 | 12 | — | 0260-volume.js |
| encExpr | 19802 | 13 | — | 0260-volume.js |
| encIntegral | 19817 | 20 | — | 0260-volume.js |
| encRegion | 19840 | 34 | — | 0260-volume.js |
| computeEnclosed | 19875 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19965 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19966 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19979 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19991 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20012 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20014 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20114 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20187 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20204 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20204 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20206 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20214 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20229 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20237 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20243 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20278 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20288 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20300 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20384 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20390 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20399 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20478 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20480 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20489 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20514 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20545 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20611 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20631 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20644 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20655 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20656 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20662 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20721 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20721 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20722 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20723 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20724 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20725 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20762 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20776 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20777 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20783 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20807 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20816 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20851 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20858 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20861 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20868 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20886 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20893 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20921 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20927 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20928 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21118 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21131 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21181 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21189 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21205 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21239 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21257 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21258 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21265 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21271 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21283 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21288 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21303 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21322 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21343 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21393 | 10 | — | 0290-3d-plot-1.js |
| labText | 21404 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21407 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21408 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21419 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21434 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21439 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21458 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21473 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21502 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21504 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21506 | 1 | — | 0290-3d-plot-1.js |
| digits | 21508 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21518 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21522 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21529 | 29 | — | 0290-3d-plot-1.js |
| digText | 21559 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21568 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21570 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21572 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21576 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21588 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21668 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21677 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21693 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21700 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21873 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21900 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21929 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21950 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21962 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21975 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21988 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22046 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22049 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22078 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22156 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22187 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22228 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22273 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22280 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22286 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22295 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22300 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22306 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22307 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22308 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22312 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22313 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22314 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22322 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22374 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22398 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22455 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22485 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22518 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22542 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22549 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22608 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22615 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22826 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22845 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22888 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22891 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22892 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22894 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22898 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22904 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23019 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23068 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23088 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23223 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23236 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23293 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23414 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23579 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23622 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23823 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23844 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23846 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23857 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23876 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23907 | 1 | — | 0310-3d-plot-3.js |
| pp | 23909 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23912 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23919 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23929 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23936 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23974 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24014 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24022 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24029 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24059 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24061 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24068 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24085 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24099 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24174 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24289 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24359 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24388 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24441 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24466 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24525 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24537 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24789 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24793 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25580 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25593 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25614 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25645 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25865 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25866 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25868 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25878 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25880 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25883 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25884 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25890 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25901 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25902 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25915 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25948 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25962 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25982 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26005 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26029 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26049 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26066 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26071 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26077 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26091 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26092 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26109 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26135 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26149 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26173 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26186 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26213 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26757 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26763 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26767 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26768 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26769 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26775 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26794 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26852 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26856 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26862 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26870 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26883 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27088 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27145 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27148 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27151 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27152 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27153 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27179 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27186 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27198 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27207 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27227 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27250 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27256 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27260 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27279 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27317 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27361 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27395 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27397 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27398 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27404 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27406 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27418 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27431 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27443 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27454 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27473 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27486 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27508 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27515 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27527 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27532 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27577 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27605 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27620 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27668 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27916 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27941 | 14 | — | 0380-user-definitions.js |
| noteNames | 27956 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27975 | 8 | — | 0380-user-definitions.js |
| noArgument | 27984 | 1 | — | 0380-user-definitions.js |
| savedForm | 27986 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27991 | 30 | — | 0380-user-definitions.js |
| renameDef | 28025 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28036 | 5 | — | 0380-user-definitions.js |
| defsNow | 28074 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28080 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28096 | 1 | — | 0380-user-definitions.js |
| openDefs | 28097 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28252 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28260 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28279 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28307 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28317 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28318 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28327 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28338 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28348 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28392 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28413 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28425 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28438 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28451 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28452 | 28 | — | 0400-history-search-selection.js |
| selKey | 28485 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28486 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28510 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28535 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28543 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28572 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28579 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28593 | 15 | — | 0400-history-search-selection.js |
| selMore | 28608 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28681 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28686 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28698 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28699 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28715 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28724 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28754 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28768 | 7 | — | 0410-memory-keys.js |
| showMemory | 28775 | 11 | — | 0410-memory-keys.js |
| memOp | 28792 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28811 | 1 | — | 0410-memory-keys.js |
| memRecall | 28820 | 3 | — | 0410-memory-keys.js |
| memAdd | 28825 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28895 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28909 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28926 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28931 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28948 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28958 | 5 | — | 0420-what-is-new.js |
| CARDS | 28965 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28973 | 5 | — | 0420-what-is-new.js |
| closeNews | 28980 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28981 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29025 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29048 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29049 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29052 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29063 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29065 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29093 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29099 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29107 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29112 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29121 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29171 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29173 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29189 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29199 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29209 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29217 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29219 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29240 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29262 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29280 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29289 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29306 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29309 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29315 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29324 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29334 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29345 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29370 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29374 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29381 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29402 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29403 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29417 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29423 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29429 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29444 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29548 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29555 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29583 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29589 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29598 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29605 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29612 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29618 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29623 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29628 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29629 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29630 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29639 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29644 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29655 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29662 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29686 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29689 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29706 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29737 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29747 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29752 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29755 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29758 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29762 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29773 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29792 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30014 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30031 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30033 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30041 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30045 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30052 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30061 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30068 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30075 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30098 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30099 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30103 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30115 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30129 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30191 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30224 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30311 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30324 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30361 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30363 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30365 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30368 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30375 | 1 | — | 0440-everyday-calculations.js |
| grown | 30378 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30380 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30459 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30461 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30500 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30507 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30510 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30516 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30525 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30527 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30529 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30531 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30544 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30548 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30549 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30553 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30612 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30622 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30632 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30730 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30804 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30853 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30930 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30974 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30984 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31044 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31051 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31053 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31073 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31075 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31077 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31081 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31127 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31142 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31146 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31152 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31158 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31205 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31221 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31223 | 5 | — | 0460-statistics-1.js |
| statNum | 31229 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31244 | 5 | — | 0460-statistics-1.js |
| statVal | 31253 | 4 | — | 0460-statistics-1.js |
| statPlain | 31265 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31276 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31288 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31300 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31313 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31320 | 4 | — | 0460-statistics-1.js |
| statMedian | 31330 | 1 | — | 0460-statistics-1.js |
| statSum | 31334 | 5 | — | 0460-statistics-1.js |
| statOne | 31340 | 17 | — | 0460-statistics-1.js |
| allSame | 31360 | 1 | — | 0460-statistics-1.js |
| statLine | 31363 | 17 | — | 0460-statistics-1.js |
| statR2 | 31382 | 10 | — | 0460-statistics-1.js |
| statModels | 31393 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31510 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31524 | 1 | — | 0460-statistics-1.js |
| notePut | 31525 | 1 | — | 0460-statistics-1.js |
| noteSum | 31526 | 1 | — | 0460-statistics-1.js |
| cellPut | 31529 | 1 | — | 0460-statistics-1.js |
| cellSum | 31530 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31531 | 21 | — | 0460-statistics-1.js |
| slipKey | 31580 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31582 | 155 | — | 0460-statistics-1.js |
| importDecode | 31754 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31772 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31793 | 7 | — | 0460-statistics-1.js |
| importParse | 31801 | 33 | — | 0460-statistics-1.js |
| importFailText | 31834 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31848 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31863 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31939 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31963 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31969 | 2 | — | 0460-statistics-1.js |
| noteWord | 31973 | 1 | — | 0460-statistics-1.js |
| noteUses | 31975 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31989 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32679 | 9 | — | 0470-statistics-2.js |
| DISTS | 32689 | 7 | — | 0470-statistics-2.js |
| distCheck | 32698 | 7 | — | 0470-statistics-2.js |
| distPdf | 32706 | 14 | — | 0470-statistics-2.js |
| distMoments | 32741 | 7 | — | 0470-statistics-2.js |
| distRange | 32748 | 8 | — | 0470-statistics-2.js |
| distExpr | 32762 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32777 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32797 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32840 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32868 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32884 | 8 | — | 0470-statistics-2.js |
| tickNum | 32892 | 1 | — | 0470-statistics-2.js |
| binStep | 32896 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32907 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32909 | 1 | — | 0470-statistics-2.js |
| statsNow | 32915 | 1 | — | 0470-statistics-2.js |
| statsWith | 32922 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32934 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32957 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32971 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33725 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33731 | 5 | — | 0470-statistics-2.js |
| unitKind | 33749 | 1 | — | 0470-statistics-2.js |
| convUnits | 33752 | 1 | — | 0470-statistics-2.js |
| unitShort | 33754 | 1 | — | 0470-statistics-2.js |
| unitName | 33756 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33758 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33759 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33761 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33763 | 4 | — | 0470-statistics-2.js |
| plainText | 33773 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33775 | 6 | — | 0470-statistics-2.js |
| currencySign | 33782 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33789 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33795 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33797 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33800 | 1 | — | 0470-statistics-2.js |
| unitParts | 33802 | 13 | — | 0470-statistics-2.js |
| unitWords | 33816 | 1 | — | 0470-statistics-2.js |
| unitFind | 33818 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33840 | 33 | — | 0470-statistics-2.js |
| openConverter | 33875 | 5 | — | 0470-statistics-2.js |
| convertPane | 33887 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33894 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34358 | 1 | — | 0480-tools-1.js |
| toolMatches | 34359 | 6 | — | 0480-tools-1.js |
| toolTexts | 34370 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34383 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34392 | 4 | — | 0480-tools-1.js |
| toolMoment | 34401 | 1 | — | 0480-tools-1.js |
| toolCopy | 34402 | 1 | — | 0480-tools-1.js |
| toolKeep | 34403 | 1 | — | 0480-tools-1.js |
| toolMemo | 34405 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34406 | 1 | — | 0480-tools-1.js |
| itApi | 34407 | 8 | — | 0480-tools-1.js |
| loadCAD | 34416 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34422 | 4 | — | 0480-tools-1.js |
| cadApi | 34426 | 12 | — | 0480-tools-1.js |
| openCAD | 34438 | 4 | — | 0480-tools-1.js |
| pickCad | 34444 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34469 | 8 | — | 0480-tools-1.js |
| cadArrived | 34477 | 26 | — | 0480-tools-1.js |
| loadAR | 34504 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34507 | 4 | — | 0480-tools-1.js |
| arApi | 34513 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34520 | 3 | — | 0480-tools-1.js |
| loadTech | 34526 | 4 | — | 0480-tools-1.js |
| jsonOf | 34530 | 1 | — | 0480-tools-1.js |
| techApi | 34531 | 23 | — | 0480-tools-1.js |
| openTech | 34554 | 3 | — | 0480-tools-1.js |
| openToolLine | 34558 | 1 | — | 0480-tools-1.js |
| itKindOf | 34563 | 17 | — | 0480-tools-1.js |
| itWork | 34580 | 4 | — | 0480-tools-1.js |
| itPreview | 34585 | 8 | — | 0480-tools-1.js |
| itCommit | 34594 | 13 | — | 0480-tools-1.js |
| updateItBand | 34610 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34626 | 3 | — | 0480-tools-1.js |
| useTool | 34629 | 11 | — | 0480-tools-1.js |
| toolRow | 34640 | 5 | — | 0480-tools-1.js |
| openTools | 34645 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34711 | 2 | — | 0480-tools-1.js |
| PV | 34714 | 23 | — | 0480-tools-1.js |
| PHYS | 34739 | 146 | — | 0480-tools-1.js |
| typedSig | 34887 | 8 | — | 0480-tools-1.js |
| sigRound | 34899 | 17 | — | 0480-tools-1.js |
| unitShow | 34917 | 1 | — | 0480-tools-1.js |
| supNum | 34918 | 1 | — | 0480-tools-1.js |
| unitDim | 34921 | 8 | — | 0480-tools-1.js |
| closedExpr | 34932 | 1 | — | 0480-tools-1.js |
| physValue | 34933 | 16 | — | 0480-tools-1.js |
| physParse | 34950 | 6 | — | 0480-tools-1.js |
| physAsk | 34969 | 1 | — | 0480-tools-1.js |
| physGate | 34971 | 21 | — | 0480-tools-1.js |
| physSolve | 34992 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35044 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35241 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35242 | 1 | — | 0480-tools-1.js |
| prRng | 35245 | 5 | — | 0480-tools-1.js |
| prGcd | 35250 | 1 | — | 0480-tools-1.js |
| prQ | 35251 | 1 | — | 0480-tools-1.js |
| prQtext | 35252 | 1 | — | 0480-tools-1.js |
| prPoly | 35255 | 9 | — | 0480-tools-1.js |
| prMake | 35265 | 75 | — | 0480-tools-1.js |
| prSteps | 35341 | 1 | — | 0480-tools-1.js |
| prAsk | 35342 | 6 | — | 0480-tools-1.js |
| prAnswer | 35349 | 8 | — | 0480-tools-1.js |
| prParts | 35358 | 7 | — | 0480-tools-1.js |
| prJudge | 35366 | 23 | — | 0480-tools-1.js |
| prHint | 35390 | 11 | — | 0480-tools-1.js |
| prRedo | 35401 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35402 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35403 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35407 | 2 | — | 0480-tools-1.js |
| prIsIT | 35409 | 1 | — | 0480-tools-1.js |
| prSub | 35410 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35411 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35412 | 76 | — | 0480-tools-1.js |
| prAskIT | 35488 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35514 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35526 | 18 | — | 0480-tools-1.js |
| prHintIT | 35545 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35573 | 32 | — | 0480-tools-1.js |
| itGoName | 35721 | 6 | — | 0490-tools-2.js |
| itGo | 35727 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35732 | 23 | — | 0490-tools-2.js |
| openITIndex | 35755 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35769 | 13 | — | 0490-tools-2.js |
| prPrint | 35782 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35792 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35902 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35986 | 1 | — | 0490-tools-2.js |
| cardOf | 35995 | 1 | — | 0490-tools-2.js |
| levelName | 35996 | 1 | — | 0490-tools-2.js |
| openLearn | 35997 | 30 | — | 0490-tools-2.js |
| cardGraph | 36028 | 37 | — | 0490-tools-2.js |
| cardExample | 36069 | 18 | — | 0490-tools-2.js |
| cardSection | 36087 | 1 | — | 0490-tools-2.js |
| symLearned | 36104 | 1 | — | 0490-tools-2.js |
| symDictInto | 36105 | 25 | — | 0490-tools-2.js |
| symExample | 36134 | 7 | — | 0490-tools-2.js |
| symSlider | 36142 | 28 | — | 0490-tools-2.js |
| openSymCard | 36171 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36198 | 33 | — | 0490-tools-2.js |
| openCard | 36232 | 34 | — | 0490-tools-2.js |
| autoArgs | 36267 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36268 | 27 | — | 0490-tools-2.js |
| keyWhere | 36299 | 8 | — | 0490-tools-2.js |
| howShown | 36307 | 1 | — | 0490-tools-2.js |
| howGo | 36308 | 1 | — | 0490-tools-2.js |
| howRow | 36309 | 9 | — | 0490-tools-2.js |
| cardForLine | 36319 | 24 | — | 0490-tools-2.js |
| cardKeys | 36344 | 1 | — | 0490-tools-2.js |
| cardHow | 36349 | 7 | — | 0490-tools-2.js |
| lsE | 36357 | 1 | — | 0490-tools-2.js |
| lsS | 36358 | 1 | — | 0490-tools-2.js |
| ownText | 36360 | 1 | — | 0490-tools-2.js |
| lessonFill | 36371 | 10 | — | 0490-tools-2.js |
| prHow | 36383 | 1 | — | 0490-tools-2.js |
| unitSheet | 36386 | 10 | — | 0490-tools-2.js |
| newestLine | 36399 | 1 | — | 0490-tools-2.js |
| openToolId | 36400 | 1 | — | 0490-tools-2.js |
| open3dTry | 36401 | 7 | — | 0490-tools-2.js |
| needLine | 36408 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36409 | 36 | — | 0490-tools-2.js |
| openAppCard | 36445 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36464 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36469 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36477 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36489 | 8 | — | 0500-lists.js |
| openLists | 36497 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36521 | 2 | — | 0510-result-actions.js |
| copyActs | 36523 | 1 | — | 0510-result-actions.js |
| valueSheet | 36524 | 6 | — | 0510-result-actions.js |
| resultSheet | 36538 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36551 | 7 | — | 0510-result-actions.js |
| keepResult | 36566 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36576 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36752 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36960 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37002 | 1 | — | 0520-settings.js |
| updateChips | 37003 | 12 | — | 0520-settings.js |
| fitBar | 37023 | 6 | — | 0520-settings.js |
| fitEntry | 37048 | 27 | — | 0520-settings.js |
| fieldInSight | 37077 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37087 | 10 | — | 0520-settings.js |
| precisionOther | 37098 | 6 | — | 0520-settings.js |
| cycle | 37104 | 7 | — | 0520-settings.js |
| quickNow | 37115 | 1 | — | 0520-settings.js |
| quickSheet | 37116 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37138 | 6 | — | 0520-settings.js |
| saveSettings | 37149 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37167 | 5 | — | 0530-about.js |
| shareApp | 37173 | 6 | — | 0530-about.js |
| sendFeedback | 37181 | 9 | — | 0530-about.js |
| openAbout | 37190 | 53 | — | 0530-about.js |
| loadLicenses | 37244 | 10 | — | 0530-about.js |
| openLicenses | 37254 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37283 | 1 | — | 0540-pro.js |
| proPrompt | 37289 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37326 | 5 | — | 0540-pro.js |
| openTerms | 37334 | 1 | — | 0540-pro.js |
| cautionLine | 37340 | 4 | — | 0540-pro.js |
| joinSentences | 37345 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37350 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37362 | 1 | — | 0540-pro.js |
| PRO_LINE | 37364 | 24 | — | 0540-pro.js |
| PRO_INFO | 37389 | 32 | — | 0540-pro.js |
| proFeatures | 37425 | 7 | — | 0540-pro.js |
| proIco | 37455 | 6 | — | 0540-pro.js |
| freeFeatures | 37462 | 6 | — | 0540-pro.js |
| openPro | 37468 | 7 | — | 0540-pro.js |
| proStrip | 37479 | 18 | — | 0540-pro.js |
| fillPro | 37497 | 78 | — | 0540-pro.js |
| buyPro | 37575 | 4 | — | 0540-pro.js |
| restorePro | 37579 | 5 | — | 0540-pro.js |
| proChanged | 37585 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37601 | 30 | — | 0550-export.js |
| plainNumber | 37636 | 4 | — | 0550-export.js |
| clearHistImport | 37648 | 4 | histImport | 0550-export.js |
| importHistory | 37652 | 6 | histImport | 0550-export.js |
| csvContext | 37673 | 6 | — | 0550-export.js |
| readContext | 37679 | 13 | — | 0550-export.js |
| mapSnapshot | 37692 | 1 | — | 0550-export.js |
| fitFormOk | 37697 | 1 | — | 0550-export.js |
| histArith | 37698 | 1 | — | 0550-export.js |
| histValueOk | 37699 | 1 | — | 0550-export.js |
| saysExact | 37702 | 1 | — | 0550-export.js |
| keptValueOk | 37703 | 1 | — | 0550-export.js |
| histDec | 37711 | 1 | — | 0550-export.js |
| histKindCell | 37719 | 1 | — | 0550-export.js |
| histValueCell | 37727 | 1 | — | 0550-export.js |
| histSolFits | 37730 | 9 | — | 0550-export.js |
| histValueFits | 37742 | 21 | — | 0550-export.js |
| histToolFromFile | 37767 | 15 | — | 0550-export.js |
| exprForm | 37786 | 1 | — | 0550-export.js |
| histKeyExpr | 37787 | 1 | — | 0550-export.js |
| histFromComma | 37789 | 7 | — | 0550-export.js |
| histFromFile | 37800 | 6 | — | 0550-export.js |
| histExprFromFile | 37809 | 4 | — | 0550-export.js |
| histMinute | 37815 | 1 | — | 0550-export.js |
| histFileSame | 37828 | 23 | — | 0550-export.js |
| histAnswerKey | 37854 | 6 | — | 0550-export.js |
| histSameLine | 37863 | 2 | — | 0550-export.js |
| renumberRead | 37869 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37884 | 6 | — | 0550-export.js |
| parseHistoryFile | 37891 | 98 | — | 0550-export.js |
| histCsvKey | 38014 | 1 | — | 0550-export.js |
| readHistoryFile | 38023 | 85 | histPinned | 0550-export.js |
| historyFileText | 38112 | 1 | — | 0550-export.js |
| exportHistory | 38115 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38139 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38144 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38152 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38162 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38168 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38177 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38195 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38225 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38248 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38260 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38271 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38309 | 7 | — | 0570-back-pause.js |
| resetKeys | 38320 | 5 | — | 0570-back-pause.js |
| resetSheet | 38325 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38350 | 12 | — | 0570-back-pause.js |
| undoReady | 38364 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38368 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38370 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38373 | 7 | — | 0570-back-pause.js |
| resetAll | 38380 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38410 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38419 | 23 | — | 0570-back-pause.js |
| defsOf | 38442 | 1 | — | 0570-back-pause.js |
| namesGone | 38444 | 10 | — | 0570-back-pause.js |
| putBackLater | 38457 | 7 | — | 0570-back-pause.js |
| lostSheet | 38466 | 10 | — | 0570-back-pause.js |
| resetUndo | 38476 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38537 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38546 | 4 | — | 0570-back-pause.js |
| plainObj | 38550 | 1 | — | 0570-back-pause.js |
| keptInner | 38552 | 1 | — | 0570-back-pause.js |
| nameOk | 38554 | 1 | — | 0570-back-pause.js |
| textOk | 38555 | 1 | — | 0570-back-pause.js |
| defVarOk | 38556 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38557 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38560 | 2 | — | 0570-back-pause.js |
| backupValue | 38563 | 57 | — | 0570-back-pause.js |
| backupCheck | 38623 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38672 | 4 | — | 0570-back-pause.js |
| utf8Size | 38697 | 10 | — | 0570-back-pause.js |
| megabytes | 38707 | 1 | — | 0570-back-pause.js |
| groupedInt | 38708 | 1 | — | 0570-back-pause.js |
| backupOver | 38710 | 35 | — | 0570-back-pause.js |
| backupData | 38746 | 24 | — | 0570-back-pause.js |
| backupExport | 38770 | 31 | — | 0570-back-pause.js |
| backupSaved | 38802 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38816 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38834 | 13 | — | 0570-back-pause.js |
| backupArrived | 38848 | 7 | — | 0570-back-pause.js |
| backupSheet | 38856 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38886 | 1 | — | 0570-back-pause.js |
| defineEach | 38888 | 13 | — | 0570-back-pause.js |
| backupApply | 38901 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38952 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38953 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38986 | 3 | — | 0580-boot.js |
| activeSkin | 38989 | 1 | — | 0580-boot.js |
| skinFace | 38991 | 6 | — | 0580-boot.js |
| openSettingAt | 38998 | 8 | — | 0580-boot.js |
| openThemes | 39007 | 5 | — | 0580-boot.js |
| closeSkinTip | 39017 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39018 | 21 | skinTip | 0580-boot.js |
| tellBars | 39042 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39052 | 7 | — | 0580-boot.js |
| addKeyHint | 39060 | 4 | — | 0580-boot.js |
| syncKeyHints | 39064 | 6 | — | 0580-boot.js |
| fitKeyHints | 39072 | 13 | — | 0580-boot.js |
| applyTheme | 39086 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39117 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39142 | 19 | — | 0580-boot.js |
| chooseLanguage | 39164 | 5 | — | 0580-boot.js |
| langAutoLabel | 39170 | 5 | — | 0580-boot.js |
| langAutoNote | 39175 | 1 | — | 0580-boot.js |
| setLanguage | 39176 | 25 | — | 0580-boot.js |
| laterScript | 39229 | 21 | — | 0580-boot.js |
| holdTaps | 39251 | 8 | — | 0580-boot.js |
| boot | 39259 | 33 | — | 0580-boot.js |
| startupMark | 39297 | 8 | — | 0580-boot.js |
| startTimes | 39306 | 6 | — | 0580-boot.js |
| startEngine | 39312 | 44 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39356 | 7 | — | 0580-boot.js |
