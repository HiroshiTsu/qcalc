# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,396、ページの関数の一番上の関数 1,806、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24800 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32978 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31996 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26220 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5781 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33901 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24544 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27675 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29799 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14870 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36759 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18252 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26890 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23629 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9755 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20935 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35051 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22622 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21707 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18475 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12273 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23421 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31589 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28104 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19039 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34746 | 146 | tools | 0480-tools-1.js |
| revShells | 17731 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17995 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5077 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15574 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12443 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1897 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2892 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1718 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11497 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1904 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2397 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28285 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8870 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2859 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28398 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31868 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1901 | 57 | 2 | keepLine, releaseKept |
| histSel | 1878 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1906 | 8 | 2 | liveCell, liveCellOff |
| page | 2188 | 8 | 2 | setPage, settingsChanged |
| sugData | 13612 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1880 | 5 | 2 | memAdd, memOp |
| backupTip | 38958 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1878 | 4 | 2 | closeNews, showNews |
| fromBand | 1907 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5703 | 4 | 2 | commit, commitWork |
| stopping | 5703 | 4 | 2 | commit, commitWork |
| ansLater | 574 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39023 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1878 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1906 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1977 | 2 | 2 | autoFold, foldKeys |
| refitT | 872 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 957 | 1 | 2 | openSettings, saveSettings |
| livePending | 1905 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3622 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5703 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12932 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13612 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37652 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38266 | 1 | 2 | fileSaved, saveText |
| S | 922 | 81 | 1 | openSettings |
| NF | 989 | 46 | 1 | applyNumFmt |
| commaMode | 989 | 30 | 1 | applyNumFmt |
| engineReady | 3622 | 11 | 1 | startEngine |
| ansNos | 1736 | 10 | 1 | setAnsNos |
| PRO | 1276 | 6 | 1 | proChanged |
| dualKeys | 2397 | 6 | 1 | applyDualKeys |
| keysFolded | 2441 | 6 | 1 | foldKeys |
| rpnKeys | 2352 | 5 | 1 | buildKeypad |
| histTouching | 1920 | 4 | 1 | histTouchEnd |
| digitsSeen | 29215 | 4 | 1 | digitsMark |
| histReveal | 1910 | 3 | 1 | revealHistLine |
| pinch | 2037 | 3 | 1 | bindPinch |
| engineName | 37164 | 3 | 1 | startEngine |
| ansFromPage | 584 | 2 | 1 | setAnsFromPage |
| liveRes | 1905 | 2 | 1 | showPreview |
| progEl | 2569 | 2 | 1 | progBand |
| rpnEl | 2769 | 2 | 1 | rpnPaint |
| previewTimer | 3622 | 2 | 1 | exprChanged |
| busyTimer | 5703 | 2 | 1 | commitWork |
| flashTimer | 6074 | 2 | 1 | flashRecorded |
| iRad | 15985 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| renderManual | 449 | 33 | — | 0020-helpers.js |
| manualGo | 482 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 540 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 590 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 850 | 1 | — | 0040-settings.js |
| clampText | 851 | 1 | — | 0040-settings.js |
| textFactor | 852 | 1 | — | 0040-settings.js |
| textScale | 853 | 1 | — | 0040-settings.js |
| histScale | 854 | 1 | — | 0040-settings.js |
| wrapMode | 862 | 1 | — | 0040-settings.js |
| wrapChars | 863 | 1 | — | 0040-settings.js |
| applyWrap | 864 | 5 | — | 0040-settings.js |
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
| givenExpr | 3579 | 33 | — | 0090-elements-2.js |
| normalizeField | 3612 | 7 | — | 0090-elements-2.js |
| noteField | 3629 | 9 | — | 0090-elements-2.js |
| stepField | 3638 | 13 | — | 0090-elements-2.js |
| syncTyping | 3653 | 1 | — | 0090-elements-2.js |
| exprChanged | 3654 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3675 | 1 | — | 0090-elements-2.js |
| asRead | 3676 | 1 | — | 0090-elements-2.js |
| treeProblem | 3678 | 23 | — | 0090-elements-2.js |
| isOpen | 3702 | 1 | — | 0090-elements-2.js |
| updateMathView | 3706 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3739 | 9 | — | 0090-elements-2.js |
| mathMarks | 3751 | 9 | — | 0090-elements-2.js |
| naturalSource | 3766 | 8 | — | 0090-elements-2.js |
| revealAt | 3774 | 10 | — | 0090-elements-2.js |
| revealIn | 3785 | 5 | — | 0090-elements-2.js |
| inputNotes | 3836 | 72 | — | 0090-elements-2.js |
| withNotes | 3910 | 10 | — | 0090-elements-2.js |
| previewFor | 3922 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3947 | 9 | — | 0090-elements-2.js |
| previewRefs | 3959 | 9 | — | 0090-elements-2.js |
| stopPreview | 3970 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3971 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4010 | 17 | — | 0090-elements-2.js |
| resultOf | 4029 | 1 | — | 0090-elements-2.js |
| shownText | 4030 | 6 | — | 0090-elements-2.js |
| displayResult | 4036 | 7 | — | 0090-elements-2.js |
| typedAgain | 4047 | 5 | — | 0090-elements-2.js |
| copyResultText | 4052 | 5 | — | 0090-elements-2.js |
| latexOf | 4060 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4094 | 20 | — | 0090-elements-2.js |
| ungroupText | 4116 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4122 | 4 | — | 0090-elements-2.js |
| resultText | 4126 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4137 | 40 | — | 0090-elements-2.js |
| supText | 4190 | 1 | — | 0090-elements-2.js |
| topApprox | 4192 | 13 | — | 0090-elements-2.js |
| answerWords | 4208 | 6 | — | 0090-elements-2.js |
| resultLines | 4215 | 7 | — | 0090-elements-2.js |
| hasUnits | 4223 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4231 | 7 | — | 0090-elements-2.js |
| numberNodes | 4241 | 41 | — | 0090-elements-2.js |
| plainInto | 4283 | 14 | — | 0090-elements-2.js |
| groupText | 4303 | 14 | — | 0090-elements-2.js |
| mathWords | 4321 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4385 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4416 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4453 | 7 | — | 0090-elements-2.js |
| showResult | 4460 | 20 | — | 0090-elements-2.js |
| showReply | 4480 | 1 | — | 0090-elements-2.js |
| fitLines | 4483 | 34 | — | 0090-elements-2.js |
| isMathWord | 4520 | 1 | — | 0090-elements-2.js |
| mathResult | 4523 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4734 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4735 | 6 | — | 0090-elements-2.js |
| argName | 4821 | 8 | — | 0090-elements-2.js |
| argNames | 4829 | 1 | — | 0090-elements-2.js |
| kindText | 4830 | 7 | — | 0090-elements-2.js |
| localMessage | 4839 | 16 | — | 0090-elements-2.js |
| sayable | 4863 | 1 | — | 0090-elements-2.js |
| POLE | 4864 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4865 | 1 | — | 0090-elements-2.js |
| typedCall | 4867 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4871 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4882 | 1 | — | 0100-giac-1.js |
| casKind | 4886 | 4 | — | 0100-giac-1.js |
| lateReply | 4890 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4892 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4905 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4906 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4916 | 7 | — | 0100-giac-1.js |
| casHint | 4924 | 13 | — | 0100-giac-1.js |
| casLoad | 4940 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4944 | 9 | — | 0100-giac-1.js |
| casFailText | 4955 | 1 | — | 0100-giac-1.js |
| casPlain | 4962 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4963 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4968 | 6 | — | 0100-giac-1.js |
| casChecks | 4977 | 1 | — | 0100-giac-1.js |
| casSame | 4978 | 1 | — | 0100-giac-1.js |
| casClose | 4978 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4979 | 1 | — | 0100-giac-1.js |
| casCheck | 4979 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4986 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5016 | 21 | — | 0100-giac-1.js |
| casAngled | 5042 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5048 | 16 | — | 0100-giac-1.js |
| casSigned | 5067 | 9 | — | 0100-giac-1.js |
| casTry | 5077 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5225 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5248 | 65 | — | 0100-giac-1.js |
| whyNone | 5314 | 6 | — | 0100-giac-1.js |
| topArgs | 5321 | 10 | — | 0100-giac-1.js |
| orderNote | 5333 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5336 | 1 | — | 0100-giac-1.js |
| engineForm | 5337 | 1 | — | 0100-giac-1.js |
| exactAgain | 5348 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5359 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5397 | 15 | — | 0100-giac-1.js |
| quantityName | 5412 | 1 | — | 0100-giac-1.js |
| dimText | 5414 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5426 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5436 | 11 | — | 0100-giac-1.js |
| targetOf | 5448 | 19 | — | 0100-giac-1.js |
| dimSum | 5468 | 1 | — | 0100-giac-1.js |
| powersOf | 5469 | 1 | — | 0100-giac-1.js |
| sourceOf | 5471 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5490 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5491 | 1 | — | 0100-giac-1.js |
| otherKind | 5492 | 1 | — | 0100-giac-1.js |
| nearKind | 5495 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5553 | 25 | — | 0100-giac-1.js |
| showPreview | 5586 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5598 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5599 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5600 | 39 | — | 0100-giac-1.js |
| inchHint | 5642 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5656 | 1 | — | 0100-giac-1.js |
| symbolNote | 5659 | 21 | — | 0100-giac-1.js |
| inNote | 5681 | 4 | — | 0100-giac-1.js |
| inchNote | 5685 | 10 | — | 0100-giac-1.js |
| cutMessage | 5696 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5718 | 1 | — | 0100-giac-1.js |
| fieldStep | 5719 | 1 | — | 0100-giac-1.js |
| later | 5720 | 1 | — | 0100-giac-1.js |
| waits | 5721 | 1 | — | 0100-giac-1.js |
| commit | 5742 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5761 | 5 | — | 0100-giac-1.js |
| unanswered | 5768 | 7 | — | 0100-giac-1.js |
| exactCame | 5778 | 3 | — | 0100-giac-1.js |
| commitWork | 5781 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6066 | 1 | — | 0100-giac-1.js |
| keptStale | 6067 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6071 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6075 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6085 | 12 | — | 0100-giac-1.js |
| keepLine | 6097 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6138 | 20 | — | 0100-giac-1.js |
| releaseKept | 6160 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6192 | 1 | — | 0100-giac-1.js |
| keptCut | 6199 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6250 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6275 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6308 | 16 | — | 0100-giac-1.js |
| definitionKept | 6326 | 23 | — | 0100-giac-1.js |
| definitionMade | 6349 | 11 | — | 0100-giac-1.js |
| setInput | 6360 | 12 | — | 0100-giac-1.js |
| hasAns | 6378 | 1 | — | 0110-giac-2.js |
| ansResolved | 6379 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6400 | 7 | — | 0110-giac-2.js |
| announce | 6432 | 7 | — | 0110-giac-2.js |
| formBoxes | 6465 | 1 | — | 0110-giac-2.js |
| cfRow | 6467 | 1 | — | 0110-giac-2.js |
| cfCol | 6468 | 1 | — | 0110-giac-2.js |
| cfOp | 6469 | 1 | — | 0110-giac-2.js |
| cfBig | 6470 | 1 | — | 0110-giac-2.js |
| cfT | 6471 | 1 | — | 0110-giac-2.js |
| cfLbl | 6472 | 1 | — | 0110-giac-2.js |
| textWidth | 6572 | 1 | — | 0110-giac-2.js |
| cfTeX | 6574 | 1 | — | 0110-giac-2.js |
| renderTeX | 6575 | 4 | — | 0110-giac-2.js |
| scanBox | 6583 | 11 | — | 0110-giac-2.js |
| boxText | 6595 | 5 | — | 0110-giac-2.js |
| asUnknown | 6603 | 5 | — | 0110-giac-2.js |
| formUnknown | 6611 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6613 | 9 | — | 0110-giac-2.js |
| formVar | 6623 | 5 | — | 0110-giac-2.js |
| formValue | 6628 | 10 | — | 0110-giac-2.js |
| eqNames | 6639 | 4 | — | 0110-giac-2.js |
| countEq | 6643 | 1 | — | 0110-giac-2.js |
| formProblems | 6645 | 36 | — | 0110-giac-2.js |
| formMissing | 6682 | 9 | — | 0110-giac-2.js |
| openForm | 6692 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6815 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6877 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6901 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6951 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6955 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6990 | 7 | — | 0110-giac-2.js |
| showCellPos | 6997 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7002 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7031 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7041 | 1 | — | 0110-giac-2.js |
| buildEquations | 7042 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7076 | 2 | — | 0110-giac-2.js |
| removeEquation | 7078 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7089 | 6 | — | 0110-giac-2.js |
| eqSide | 7096 | 5 | — | 0110-giac-2.js |
| solveExpr | 7101 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7115 | 4 | — | 0110-giac-2.js |
| closeForm | 7119 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7131 | 4 | — | 0110-giac-2.js |
| focusBox | 7138 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7147 | 11 | — | 0110-giac-2.js |
| formEnter | 7161 | 17 | — | 0110-giac-2.js |
| formChanged | 7178 | 68 | — | 0110-giac-2.js |
| revealResult | 7250 | 14 | — | 0110-giac-2.js |
| formInsert | 7265 | 17 | — | 0110-giac-2.js |
| formCalculate | 7282 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7315 | 8 | — | 0110-giac-2.js |
| formRestore | 7323 | 8 | — | 0110-giac-2.js |
| formRemember | 7332 | 19 | — | 0110-giac-2.js |
| keepDraft | 7354 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7359 | 5 | — | 0110-giac-2.js |
| formStep | 7365 | 14 | — | 0110-giac-2.js |
| formClear | 7379 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7390 | 23 | — | 0110-giac-2.js |
| matrixCells | 7414 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7424 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7437 | 8 | — | 0110-giac-2.js |
| tableIn | 7454 | 18 | — | 0110-giac-2.js |
| splitRow | 7472 | 1 | — | 0110-giac-2.js |
| pasteValue | 7488 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7496 | 10 | — | 0110-giac-2.js |
| pastedValues | 7507 | 7 | — | 0110-giac-2.js |
| pastedCells | 7515 | 8 | — | 0110-giac-2.js |
| pasteText | 7525 | 6 | — | 0110-giac-2.js |
| clipApi | 7534 | 1 | — | 0110-giac-2.js |
| clipShow | 7537 | 4 | — | 0110-giac-2.js |
| clipLook | 7541 | 8 | — | 0110-giac-2.js |
| clipPaste | 7549 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7562 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7631 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7640 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7669 | 27 | — | 0110-giac-2.js |
| parseBlock | 7697 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7711 | 21 | — | 0110-giac-2.js |
| formPaste | 7732 | 28 | — | 0110-giac-2.js |
| splitTop | 7762 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7773 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7816 | 9 | — | 0110-giac-2.js |
| hasX | 7831 | 1 | — | 0110-giac-2.js |
| r6 | 7832 | 1 | — | 0110-giac-2.js |
| eqVars | 7833 | 4 | — | 0110-giac-2.js |
| formGraphable | 7837 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7857 | 12 | — | 0110-giac-2.js |
| around | 7869 | 1 | — | 0110-giac-2.js |
| pairText | 7871 | 1 | — | 0110-giac-2.js |
| formGraph | 7872 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7956 | 11 | — | 0120-giac-3.js |
| plotSystem | 7968 | 15 | — | 0120-giac-3.js |
| matrixRows | 7994 | 15 | — | 0120-giac-3.js |
| graphRoute | 8009 | 39 | — | 0120-giac-3.js |
| graphOf | 8048 | 23 | — | 0120-giac-3.js |
| graphLabel | 8072 | 2 | — | 0120-giac-3.js |
| plottable | 8079 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8088 | 1 | — | 0120-giac-3.js |
| beforeClose | 8090 | 4 | — | 0120-giac-3.js |
| selectBox | 8096 | 17 | — | 0120-giac-3.js |
| firstPart | 8115 | 1 | — | 0120-giac-3.js |
| referenceParts | 8129 | 1 | — | 0120-giac-3.js |
| referenceText | 8130 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8131 | 1 | — | 0120-giac-3.js |
| lineRefs | 8133 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8134 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8161 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8183 | 1 | — | 0120-giac-3.js |
| asValue | 8186 | 1 | — | 0120-giac-3.js |
| refsPut | 8188 | 23 | — | 0120-giac-3.js |
| putAns | 8217 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8228 | 1 | — | 0120-giac-3.js |
| isOwnName | 8239 | 1 | — | 0120-giac-3.js |
| ansApart | 8240 | 1 | — | 0120-giac-3.js |
| ansFixed | 8241 | 12 | — | 0120-giac-3.js |
| ansNot | 8253 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8267 | 1 | — | 0120-giac-3.js |
| hasConstant | 8300 | 4 | — | 0120-giac-3.js |
| rowValue | 8305 | 9 | — | 0120-giac-3.js |
| wrapValue | 8319 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8322 | 7 | — | 0120-giac-3.js |
| roundHowText | 8330 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8336 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8342 | 1 | — | 0120-giac-3.js |
| sureZeros | 8347 | 5 | — | 0120-giac-3.js |
| farFrom | 8353 | 8 | — | 0120-giac-3.js |
| halfUlp | 8362 | 1 | — | 0120-giac-3.js |
| keptValue | 8370 | 11 | — | 0120-giac-3.js |
| applyUnc | 8383 | 1 | — | 0120-giac-3.js |
| settlePM | 8388 | 1 | — | 0120-giac-3.js |
| settleUnc | 8393 | 24 | — | 0120-giac-3.js |
| pmRight | 8434 | 1 | — | 0120-giac-3.js |
| lossKind | 8435 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8450 | 1 | — | 0120-giac-3.js |
| lossFound | 8454 | 18 | — | 0120-giac-3.js |
| settleLoss | 8474 | 35 | — | 0120-giac-3.js |
| lossPreview | 8511 | 6 | — | 0120-giac-3.js |
| decParts | 8519 | 1 | — | 0120-giac-3.js |
| sigDigits | 8521 | 1 | — | 0120-giac-3.js |
| roundSig | 8523 | 1 | — | 0120-giac-3.js |
| decAgree | 8525 | 1 | — | 0120-giac-3.js |
| curPrecision | 8527 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8531 | 1 | — | 0120-giac-3.js |
| ansBack | 8547 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8565 | 1 | — | 0120-giac-3.js |
| bigGet | 8571 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8574 | 1 | — | 0120-giac-3.js |
| bigTried | 8575 | 1 | — | 0120-giac-3.js |
| hpGet | 8576 | 1 | — | 0120-giac-3.js |
| selUnc | 8580 | 5 | — | 0120-giac-3.js |
| lineUsable | 8586 | 1 | — | 0120-giac-3.js |
| refApprox | 8588 | 7 | — | 0120-giac-3.js |
| refineRefs | 8599 | 36 | — | 0120-giac-3.js |
| askExact | 8645 | 8 | — | 0120-giac-3.js |
| askValue | 8653 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8669 | 23 | — | 0120-giac-3.js |
| knowSure | 8694 | 26 | — | 0120-giac-3.js |
| sureRefs | 8721 | 6 | — | 0120-giac-3.js |
| lineAgain | 8732 | 1 | — | 0120-giac-3.js |
| ungrouped | 8733 | 1 | — | 0120-giac-3.js |
| bigExact | 8734 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8775 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8787 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8793 | 4 | — | 0120-giac-3.js |
| insertResult | 8798 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8837 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8846 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8848 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8854 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8855 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8863 | 1 | — | 0120-giac-3.js |
| renderHistory | 8871 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8910 | 4 | — | 0120-giac-3.js |
| drawOlder | 8914 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8929 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8933 | 12 | — | 0120-giac-3.js |
| historyItem | 8946 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9009 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9035 | 16 | — | 0120-giac-3.js |
| oneItems | 9058 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9059 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9060 | 11 | — | 0120-giac-3.js |
| oneLines | 9071 | 14 | — | 0120-giac-3.js |
| edgeFade | 9087 | 6 | — | 0120-giac-3.js |
| fadeSel | 9097 | 1 | — | 0120-giac-3.js |
| fadesIn | 9098 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9111 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9123 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9154 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9206 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9207 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9215 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9250 | 1 | — | 0120-giac-3.js |
| historyMenu | 9251 | 93 | — | 0120-giac-3.js |
| functionOfX | 9347 | 8 | — | 0120-giac-3.js |
| outerParens | 9356 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9375 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9434 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9444 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9454 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9467 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9472 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9484 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9486 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9499 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9502 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9522 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9528 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9529 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9536 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9566 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9567 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9571 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9589 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9707 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9755 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9946 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10008 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10043 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10064 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11178 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11192 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11202 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11219 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11223 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11224 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11236 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11246 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11308 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11348 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11481 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11523 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11530 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11531 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11543 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11544 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11545 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11546 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11552 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11578 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11592 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11599 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11615 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11684 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11726 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11735 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11744 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11753 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11763 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11779 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11787 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11793 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11809 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11814 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11826 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11827 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11829 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11832 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11838 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11851 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11852 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11854 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11861 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11882 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11893 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11898 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11919 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11929 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11939 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11946 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11954 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11955 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12004 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12008 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12018 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12067 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12085 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12086 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12087 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12088 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12091 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12096 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12103 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12106 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12119 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12121 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12132 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12140 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12168 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12170 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12184 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12200 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12234 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12248 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12255 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12256 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12268 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12273 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12435 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12445 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12463 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12472 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12493 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12499 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12520 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12526 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12536 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12551 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12583 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12588 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12627 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12657 | 4 | — | 0150-a-line-of-the.js |
| layers | 12661 | 17 | — | 0150-a-line-of-the.js |
| panel | 12680 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12725 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12800 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12808 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12825 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12876 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12906 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12933 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12938 | 14 | — | 0160-examples.js |
| runStarter | 12952 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12962 | 1 | — | 0160-examples.js |
| useExample | 13104 | 4 | — | 0160-examples.js |
| openExamples | 13108 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13144 | 8 | — | 0170-catalogs.js |
| readCatalog | 13159 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13225 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13233 | 7 | — | 0170-catalogs.js |
| catName | 13281 | 1 | — | 0170-catalogs.js |
| openCatalog | 13451 | 68 | — | 0170-catalogs.js |
| localName | 13524 | 8 | — | 0170-catalogs.js |
| catalogRow | 13532 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13572 | 6 | — | 0170-catalogs.js |
| argSep | 13580 | 1 | — | 0170-catalogs.js |
| syntaxText | 13581 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13592 | 4 | — | 0170-catalogs.js |
| useItem | 13596 | 5 | — | 0170-catalogs.js |
| unitText | 13639 | 5 | — | 0170-catalogs.js |
| loadSugData | 13644 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13651 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13679 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13695 | 15 | — | 0170-catalogs.js |
| unitsIn | 13712 | 14 | — | 0170-catalogs.js |
| unitNote | 13726 | 1 | — | 0170-catalogs.js |
| conversionChips | 13764 | 13 | — | 0170-catalogs.js |
| nameChips | 13779 | 40 | — | 0170-catalogs.js |
| unitCategory | 13820 | 4 | — | 0170-catalogs.js |
| showSuggest | 13824 | 11 | — | 0170-catalogs.js |
| applySuggest | 13836 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13863 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13905 | 62 | — | 0170-catalogs.js |
| argContext | 13973 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13991 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14028 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14060 | 1 | — | 0180-plot.js |
| topParts | 14062 | 12 | — | 0180-plot.js |
| topEquals | 14075 | 9 | — | 0180-plot.js |
| polarText | 14085 | 1 | — | 0180-plot.js |
| lineItems | 14087 | 28 | — | 0180-plot.js |
| equal2dKey | 14119 | 1 | — | 0180-plot.js |
| equal2dFor | 14120 | 9 | — | 0180-plot.js |
| plotItems | 14129 | 7 | — | 0180-plot.js |
| itemDefines | 14139 | 1 | — | 0180-plot.js |
| boxKind | 14154 | 1 | — | 0180-plot.js |
| tRange | 14156 | 1 | — | 0180-plot.js |
| sampleCurve | 14158 | 28 | — | 0180-plot.js |
| marchCells | 14188 | 48 | — | 0180-plot.js |
| gridAxis | 14236 | 1 | — | 0180-plot.js |
| computeImplicit | 14238 | 50 | — | 0180-plot.js |
| implicitWindow | 14289 | 8 | — | 0180-plot.js |
| shownExpr | 14300 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14312 | 1 | — | 0190-sliders.js |
| fkLetters | 14315 | 4 | — | 0190-sliders.js |
| sliderLetters | 14319 | 10 | — | 0190-sliders.js |
| withSliders | 14330 | 4 | — | 0190-sliders.js |
| sliderOf | 14337 | 9 | — | 0190-sliders.js |
| sliderSet | 14346 | 5 | — | 0190-sliders.js |
| sliderValues | 14351 | 5 | — | 0190-sliders.js |
| sliderShown | 14356 | 1 | — | 0190-sliders.js |
| sliderBox | 14359 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14487 | 22 | — | 0190-sliders.js |
| sliderGif | 14511 | 39 | — | 0190-sliders.js |
| frameWithBand | 14551 | 12 | — | 0190-sliders.js |
| closedCurve | 14565 | 6 | — | 0190-sliders.js |
| selfCrossings | 14577 | 35 | — | 0190-sliders.js |
| crossesItself | 14612 | 40 | — | 0190-sliders.js |
| polarCover | 14661 | 42 | — | 0190-sliders.js |
| overlapShare | 14703 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14743 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14774 | 1 | — | 0190-sliders.js |
| curveValue | 14775 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14796 | 23 | — | 0190-sliders.js |
| computeCurves | 14819 | 12 | — | 0190-sliders.js |
| curvesBox | 14832 | 8 | — | 0190-sliders.js |
| drawCurves | 14840 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14860 | 10 | — | 0190-sliders.js |
| openPlot | 14870 | 213 | — | 0190-sliders.js |
| openPlotWith | 15091 | 30 | — | 0190-sliders.js |
| askEngine | 15126 | 4 | — | 0190-sliders.js |
| askNumber | 15135 | 4 | — | 0190-sliders.js |
| askText | 15141 | 1 | — | 0190-sliders.js |
| withoutC | 15145 | 8 | — | 0190-sliders.js |
| applyPending | 15154 | 45 | — | 0190-sliders.js |
| compute | 15199 | 98 | — | 0190-sliders.js |
| autoView | 15297 | 50 | — | 0190-sliders.js |
| ctlRoom | 15348 | 4 | — | 0190-sliders.js |
| withoutRoom | 15353 | 5 | — | 0190-sliders.js |
| gifRoom | 15359 | 5 | — | 0190-sliders.js |
| niceStep | 15364 | 6 | — | 0190-sliders.js |
| fmt | 15371 | 7 | — | 0190-sliders.js |
| gridValues | 15380 | 8 | — | 0190-sliders.js |
| viewOk | 15389 | 4 | — | 0190-sliders.js |
| draw | 15393 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15504 | 27 | — | 0190-sliders.js |
| shortValue | 15533 | 10 | — | 0190-sliders.js |
| zoom | 15543 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15574 | 134 | — | 0190-sliders.js |
| showPoint | 15708 | 22 | — | 0190-sliders.js |
| setItems | 15731 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15763 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15811 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15812 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15817 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15833 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15837 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15838 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15853 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15882 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15896 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15921 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15983 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15988 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15989 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15991 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15995 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16007 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16021 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16027 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16036 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16062 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16080 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16104 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16116 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16125 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16128 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16130 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16138 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16158 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16181 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16191 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16205 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16231 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16233 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16239 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16261 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16263 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16283 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16306 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16312 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16319 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16341 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16372 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16378 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16388 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16420 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16440 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16442 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16452 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16470 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16478 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16485 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16502 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16514 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16527 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16529 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16534 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16540 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16541 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16543 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16544 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16551 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16561 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16569 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16621 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16642 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16647 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16655 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16670 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16702 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16771 | 65 | — | 0230-area.js |
| syncAreaBox | 16837 | 8 | — | 0230-area.js |
| setAreaOpen | 16847 | 11 | — | 0230-area.js |
| revToggled | 16860 | 11 | — | 0230-area.js |
| revFailed | 16879 | 6 | — | 0230-area.js |
| revLit | 16885 | 1 | — | 0230-area.js |
| revTo3d | 16886 | 25 | — | 0230-area.js |
| revHint | 16913 | 13 | — | 0230-area.js |
| revReady | 16928 | 7 | — | 0230-area.js |
| buildShapes | 16939 | 27 | — | 0230-area.js |
| buildShapes2d | 16966 | 1 | — | 0230-area.js |
| drawShape2d | 16969 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16981 | 23 | — | 0230-area.js |
| areaG | 17004 | 1 | — | 0230-area.js |
| areaTyped | 17008 | 1 | — | 0230-area.js |
| areaPairChanged | 17009 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17081 | 16 | — | 0230-area.js |
| findCrossings | 17101 | 44 | — | 0230-area.js |
| crossingsOver | 17148 | 12 | — | 0230-area.js |
| short | 17161 | 1 | — | 0230-area.js |
| splitRoots | 17163 | 8 | — | 0230-area.js |
| computeArea | 17174 | 12 | — | 0230-area.js |
| areaNotDrawn | 17187 | 10 | — | 0230-area.js |
| areaKey | 17198 | 4 | — | 0230-area.js |
| showAreaMode | 17202 | 7 | — | 0230-area.js |
| setAreaMode | 17209 | 11 | — | 0230-area.js |
| revealArea | 17221 | 9 | — | 0230-area.js |
| computeAreaOnly | 17231 | 95 | — | 0230-area.js |
| seriesY | 17328 | 11 | — | 0230-area.js |
| drawArea | 17339 | 88 | — | 0230-area.js |
| fmtK | 17428 | 5 | — | 0230-area.js |
| revState | 17434 | 4 | — | 0230-area.js |
| revUndoable | 17438 | 12 | — | 0230-area.js |
| revRestore | 17450 | 7 | — | 0230-area.js |
| revOpen | 17458 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17477 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17478 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17480 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17485 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17497 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17500 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17513 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17528 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17577 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17584 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17591 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17602 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17625 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17646 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17660 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17670 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17674 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17729 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17731 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17877 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17904 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17995 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18141 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18173 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18186 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18202 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18203 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18205 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18217 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18230 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18237 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18241 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18252 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18458 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18475 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18641 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18659 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18662 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18686 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18706 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18713 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18738 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18751 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18817 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18930 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18965 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18978 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19008 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19030 | 1 | — | 0260-volume.js |
| shapeTo3d | 19032 | 7 | — | 0260-volume.js |
| buildVolume3d | 19039 | 146 | — | 0260-volume.js |
| volumeAuto | 19187 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19199 | 7 | — | 0260-volume.js |
| drawSphere | 19208 | 26 | — | 0260-volume.js |
| clearVolume | 19235 | 8 | — | 0260-volume.js |
| setVolumeShade | 19245 | 15 | — | 0260-volume.js |
| solidNow | 19268 | 7 | — | 0260-volume.js |
| showSolidValues | 19275 | 17 | — | 0260-volume.js |
| solidRefresh | 19293 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19298 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19305 | 30 | — | 0260-volume.js |
| volumeSetup | 19336 | 10 | — | 0260-volume.js |
| realRegion | 19356 | 10 | — | 0260-volume.js |
| findRealRegion | 19366 | 58 | — | 0260-volume.js |
| signChanges | 19425 | 9 | — | 0260-volume.js |
| polar | 19434 | 1 | — | 0260-volume.js |
| regionExpr | 19437 | 6 | — | 0260-volume.js |
| regionNumeric | 19445 | 10 | — | 0260-volume.js |
| regionDigits | 19456 | 1 | — | 0260-volume.js |
| regionExact | 19462 | 1 | — | 0260-volume.js |
| regionIntegral | 19465 | 8 | — | 0260-volume.js |
| aboutValue | 19474 | 1 | — | 0260-volume.js |
| computeVolume | 19477 | 32 | — | 0260-volume.js |
| encOffer | 19512 | 9 | — | 0260-volume.js |
| computeSurface | 19523 | 71 | — | 0260-volume.js |
| encD | 19617 | 1 | — | 0260-volume.js |
| encGrid | 19619 | 5 | — | 0260-volume.js |
| encParts | 19625 | 22 | — | 0260-volume.js |
| encEdge | 19649 | 14 | — | 0260-volume.js |
| nearSimples | 19664 | 12 | — | 0260-volume.js |
| nearSimple | 19676 | 1 | — | 0260-volume.js |
| shiftSq | 19678 | 1 | — | 0260-volume.js |
| encValues | 19680 | 1 | — | 0260-volume.js |
| encRound | 19682 | 39 | — | 0260-volume.js |
| encRect | 19723 | 33 | — | 0260-volume.js |
| encSum | 19758 | 28 | — | 0260-volume.js |
| encNumeric | 19788 | 6 | — | 0260-volume.js |
| encText | 19795 | 12 | — | 0260-volume.js |
| encExpr | 19809 | 13 | — | 0260-volume.js |
| encIntegral | 19824 | 20 | — | 0260-volume.js |
| encRegion | 19847 | 34 | — | 0260-volume.js |
| computeEnclosed | 19882 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19972 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19973 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19986 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19998 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20019 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20021 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20121 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20194 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20211 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20211 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20213 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20221 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20236 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20244 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20250 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20285 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20295 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20307 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20391 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20397 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20406 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20485 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20487 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20496 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20521 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20552 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20618 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20638 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20651 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20662 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20663 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20669 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20727 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20728 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20728 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20729 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20730 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20731 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20732 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20769 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20783 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20784 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20790 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20814 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20823 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20858 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20865 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20868 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20875 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20893 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20900 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20928 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20934 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20935 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21125 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21138 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21188 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21196 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21212 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21246 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21264 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21265 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21272 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21278 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21290 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21295 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21310 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21329 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21350 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21400 | 10 | — | 0290-3d-plot-1.js |
| labText | 21411 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21414 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21415 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21426 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21441 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21446 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21465 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21480 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21509 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21511 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21513 | 1 | — | 0290-3d-plot-1.js |
| digits | 21515 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21525 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21529 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21536 | 29 | — | 0290-3d-plot-1.js |
| digText | 21566 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21575 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21577 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21579 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21583 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21595 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21675 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21684 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21700 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21707 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21880 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21907 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21936 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21957 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21969 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21982 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21995 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22053 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22056 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22085 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22163 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22194 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22235 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22280 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22287 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22293 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22302 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22307 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22313 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22314 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22315 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22319 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22320 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22321 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22329 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22381 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22405 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22462 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22492 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22525 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22549 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22556 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22615 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22622 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22833 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22852 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22895 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22898 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22899 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22901 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22905 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22911 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23026 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23075 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23095 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23230 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23243 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23300 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23421 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23586 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23629 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23830 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23851 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23853 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23864 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23883 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23914 | 1 | — | 0310-3d-plot-3.js |
| pp | 23916 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23919 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23926 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23936 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23943 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23981 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24021 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24029 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24036 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24066 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24068 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24075 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24092 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24106 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24181 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24296 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24366 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24395 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24448 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24473 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24532 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24544 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24796 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24800 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25587 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25600 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25621 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25652 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25872 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25873 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25875 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25884 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25885 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25887 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25890 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25891 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25897 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25908 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25909 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25922 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25955 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25969 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25989 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26012 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26036 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26056 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26073 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26078 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26084 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26098 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26099 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26116 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26142 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26156 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26180 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26193 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26220 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26764 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26770 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26774 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26775 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26776 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26782 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26801 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26859 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26863 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26869 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26877 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26890 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27095 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27152 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27155 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27158 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27159 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27160 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27186 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27193 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27205 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27214 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27234 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27257 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27263 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27267 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27286 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27324 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27368 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27402 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27404 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27405 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27411 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27413 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27425 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27438 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27450 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27461 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27480 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27493 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27515 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27522 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27534 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27539 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27584 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27612 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27627 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27675 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27923 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27948 | 14 | — | 0380-user-definitions.js |
| noteNames | 27963 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27982 | 8 | — | 0380-user-definitions.js |
| noArgument | 27991 | 1 | — | 0380-user-definitions.js |
| savedForm | 27993 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27998 | 30 | — | 0380-user-definitions.js |
| renameDef | 28032 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28043 | 5 | — | 0380-user-definitions.js |
| defsNow | 28081 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28087 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28103 | 1 | — | 0380-user-definitions.js |
| openDefs | 28104 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28259 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28267 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28286 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28314 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28324 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28325 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28334 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28345 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28355 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28399 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28420 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28432 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28445 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28458 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28459 | 28 | — | 0400-history-search-selection.js |
| selKey | 28492 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28493 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28517 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28542 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28550 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28579 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28586 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28600 | 15 | — | 0400-history-search-selection.js |
| selMore | 28615 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28688 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28693 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28705 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28706 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28722 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28731 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28761 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28775 | 7 | — | 0410-memory-keys.js |
| showMemory | 28782 | 11 | — | 0410-memory-keys.js |
| memOp | 28799 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28818 | 1 | — | 0410-memory-keys.js |
| memRecall | 28827 | 3 | — | 0410-memory-keys.js |
| memAdd | 28832 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28902 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28916 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28933 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28938 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28955 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28965 | 5 | — | 0420-what-is-new.js |
| CARDS | 28972 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28980 | 5 | — | 0420-what-is-new.js |
| closeNews | 28987 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28988 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29032 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29055 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29056 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29059 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29070 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29072 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29100 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29106 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29114 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29119 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29128 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29178 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29180 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29196 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29206 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29216 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29224 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29226 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29247 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29269 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29287 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29296 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29313 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29316 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29322 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29331 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29341 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29352 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29377 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29381 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29388 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29409 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29410 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29424 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29430 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29436 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29451 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29555 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29562 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29590 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29596 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29605 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29612 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29619 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29625 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29630 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29635 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29636 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29637 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29646 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29651 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29662 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29669 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29693 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29696 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29713 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29744 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29754 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29759 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29762 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29765 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29769 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29780 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29799 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30021 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30038 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30040 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30048 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30052 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30059 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30068 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30075 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30082 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30105 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30106 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30110 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30122 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30136 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30198 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30231 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30318 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30331 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30368 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30370 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30372 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30375 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30382 | 1 | — | 0440-everyday-calculations.js |
| grown | 30385 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30387 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30466 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30468 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30507 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30514 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30516 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30517 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30519 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30532 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30534 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30536 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30538 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30551 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30555 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30556 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30560 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30619 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30629 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30639 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30737 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30811 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30860 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30937 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30981 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30991 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31051 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31058 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31060 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31080 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31081 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31082 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31084 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31087 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31088 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31134 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31149 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31153 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31159 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31165 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31212 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31228 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31230 | 5 | — | 0460-statistics-1.js |
| statNum | 31236 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31251 | 5 | — | 0460-statistics-1.js |
| statVal | 31260 | 4 | — | 0460-statistics-1.js |
| statPlain | 31272 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31283 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31295 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31307 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31320 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31327 | 4 | — | 0460-statistics-1.js |
| statMedian | 31337 | 1 | — | 0460-statistics-1.js |
| statSum | 31341 | 5 | — | 0460-statistics-1.js |
| statOne | 31347 | 17 | — | 0460-statistics-1.js |
| allSame | 31367 | 1 | — | 0460-statistics-1.js |
| statLine | 31370 | 17 | — | 0460-statistics-1.js |
| statR2 | 31389 | 10 | — | 0460-statistics-1.js |
| statModels | 31400 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31517 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31531 | 1 | — | 0460-statistics-1.js |
| notePut | 31532 | 1 | — | 0460-statistics-1.js |
| noteSum | 31533 | 1 | — | 0460-statistics-1.js |
| cellPut | 31536 | 1 | — | 0460-statistics-1.js |
| cellSum | 31537 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31538 | 21 | — | 0460-statistics-1.js |
| slipKey | 31587 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31589 | 155 | — | 0460-statistics-1.js |
| importDecode | 31761 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31779 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31800 | 7 | — | 0460-statistics-1.js |
| importParse | 31808 | 33 | — | 0460-statistics-1.js |
| importFailText | 31841 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31855 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31870 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31946 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31970 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31976 | 2 | — | 0460-statistics-1.js |
| noteWord | 31980 | 1 | — | 0460-statistics-1.js |
| noteUses | 31982 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31996 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32686 | 9 | — | 0470-statistics-2.js |
| DISTS | 32696 | 7 | — | 0470-statistics-2.js |
| distCheck | 32705 | 7 | — | 0470-statistics-2.js |
| distPdf | 32713 | 14 | — | 0470-statistics-2.js |
| distMoments | 32748 | 7 | — | 0470-statistics-2.js |
| distRange | 32755 | 8 | — | 0470-statistics-2.js |
| distExpr | 32769 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32784 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32804 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32847 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32875 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32891 | 8 | — | 0470-statistics-2.js |
| tickNum | 32899 | 1 | — | 0470-statistics-2.js |
| binStep | 32903 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32914 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32916 | 1 | — | 0470-statistics-2.js |
| statsNow | 32922 | 1 | — | 0470-statistics-2.js |
| statsWith | 32929 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32941 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32964 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32978 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33732 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33738 | 5 | — | 0470-statistics-2.js |
| unitKind | 33756 | 1 | — | 0470-statistics-2.js |
| convUnits | 33759 | 1 | — | 0470-statistics-2.js |
| unitShort | 33761 | 1 | — | 0470-statistics-2.js |
| unitName | 33763 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33765 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33766 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33768 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33770 | 4 | — | 0470-statistics-2.js |
| plainText | 33780 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33782 | 6 | — | 0470-statistics-2.js |
| currencySign | 33789 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33796 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33802 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33804 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33807 | 1 | — | 0470-statistics-2.js |
| unitParts | 33809 | 13 | — | 0470-statistics-2.js |
| unitWords | 33823 | 1 | — | 0470-statistics-2.js |
| unitFind | 33825 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33847 | 33 | — | 0470-statistics-2.js |
| openConverter | 33882 | 5 | — | 0470-statistics-2.js |
| convertPane | 33894 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33901 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34365 | 1 | — | 0480-tools-1.js |
| toolMatches | 34366 | 6 | — | 0480-tools-1.js |
| toolTexts | 34377 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34390 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34399 | 4 | — | 0480-tools-1.js |
| toolMoment | 34408 | 1 | — | 0480-tools-1.js |
| toolCopy | 34409 | 1 | — | 0480-tools-1.js |
| toolKeep | 34410 | 1 | — | 0480-tools-1.js |
| toolMemo | 34412 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34413 | 1 | — | 0480-tools-1.js |
| itApi | 34414 | 8 | — | 0480-tools-1.js |
| loadCAD | 34423 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34429 | 4 | — | 0480-tools-1.js |
| cadApi | 34433 | 12 | — | 0480-tools-1.js |
| openCAD | 34445 | 4 | — | 0480-tools-1.js |
| pickCad | 34451 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34476 | 8 | — | 0480-tools-1.js |
| cadArrived | 34484 | 26 | — | 0480-tools-1.js |
| loadAR | 34511 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34514 | 4 | — | 0480-tools-1.js |
| arApi | 34520 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34527 | 3 | — | 0480-tools-1.js |
| loadTech | 34533 | 4 | — | 0480-tools-1.js |
| jsonOf | 34537 | 1 | — | 0480-tools-1.js |
| techApi | 34538 | 23 | — | 0480-tools-1.js |
| openTech | 34561 | 3 | — | 0480-tools-1.js |
| openToolLine | 34565 | 1 | — | 0480-tools-1.js |
| itKindOf | 34570 | 17 | — | 0480-tools-1.js |
| itWork | 34587 | 4 | — | 0480-tools-1.js |
| itPreview | 34592 | 8 | — | 0480-tools-1.js |
| itCommit | 34601 | 13 | — | 0480-tools-1.js |
| updateItBand | 34617 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34633 | 3 | — | 0480-tools-1.js |
| useTool | 34636 | 11 | — | 0480-tools-1.js |
| toolRow | 34647 | 5 | — | 0480-tools-1.js |
| openTools | 34652 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34718 | 2 | — | 0480-tools-1.js |
| PV | 34721 | 23 | — | 0480-tools-1.js |
| PHYS | 34746 | 146 | — | 0480-tools-1.js |
| typedSig | 34894 | 8 | — | 0480-tools-1.js |
| sigRound | 34906 | 17 | — | 0480-tools-1.js |
| unitShow | 34924 | 1 | — | 0480-tools-1.js |
| supNum | 34925 | 1 | — | 0480-tools-1.js |
| unitDim | 34928 | 8 | — | 0480-tools-1.js |
| closedExpr | 34939 | 1 | — | 0480-tools-1.js |
| physValue | 34940 | 16 | — | 0480-tools-1.js |
| physParse | 34957 | 6 | — | 0480-tools-1.js |
| physAsk | 34976 | 1 | — | 0480-tools-1.js |
| physGate | 34978 | 21 | — | 0480-tools-1.js |
| physSolve | 34999 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35051 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35248 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35249 | 1 | — | 0480-tools-1.js |
| prRng | 35252 | 5 | — | 0480-tools-1.js |
| prGcd | 35257 | 1 | — | 0480-tools-1.js |
| prQ | 35258 | 1 | — | 0480-tools-1.js |
| prQtext | 35259 | 1 | — | 0480-tools-1.js |
| prPoly | 35262 | 9 | — | 0480-tools-1.js |
| prMake | 35272 | 75 | — | 0480-tools-1.js |
| prSteps | 35348 | 1 | — | 0480-tools-1.js |
| prAsk | 35349 | 6 | — | 0480-tools-1.js |
| prAnswer | 35356 | 8 | — | 0480-tools-1.js |
| prParts | 35365 | 7 | — | 0480-tools-1.js |
| prJudge | 35373 | 23 | — | 0480-tools-1.js |
| prHint | 35397 | 11 | — | 0480-tools-1.js |
| prRedo | 35408 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35409 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35410 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35414 | 2 | — | 0480-tools-1.js |
| prIsIT | 35416 | 1 | — | 0480-tools-1.js |
| prSub | 35417 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35418 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35419 | 76 | — | 0480-tools-1.js |
| prAskIT | 35495 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35521 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35533 | 18 | — | 0480-tools-1.js |
| prHintIT | 35552 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35580 | 32 | — | 0480-tools-1.js |
| itGoName | 35728 | 6 | — | 0490-tools-2.js |
| itGo | 35734 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35739 | 23 | — | 0490-tools-2.js |
| openITIndex | 35762 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35776 | 13 | — | 0490-tools-2.js |
| prPrint | 35789 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35799 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35909 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35993 | 1 | — | 0490-tools-2.js |
| cardOf | 36002 | 1 | — | 0490-tools-2.js |
| levelName | 36003 | 1 | — | 0490-tools-2.js |
| openLearn | 36004 | 30 | — | 0490-tools-2.js |
| cardGraph | 36035 | 37 | — | 0490-tools-2.js |
| cardExample | 36076 | 18 | — | 0490-tools-2.js |
| cardSection | 36094 | 1 | — | 0490-tools-2.js |
| symLearned | 36111 | 1 | — | 0490-tools-2.js |
| symDictInto | 36112 | 25 | — | 0490-tools-2.js |
| symExample | 36141 | 7 | — | 0490-tools-2.js |
| symSlider | 36149 | 28 | — | 0490-tools-2.js |
| openSymCard | 36178 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36205 | 33 | — | 0490-tools-2.js |
| openCard | 36239 | 34 | — | 0490-tools-2.js |
| autoArgs | 36274 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36275 | 27 | — | 0490-tools-2.js |
| keyWhere | 36306 | 8 | — | 0490-tools-2.js |
| howShown | 36314 | 1 | — | 0490-tools-2.js |
| howGo | 36315 | 1 | — | 0490-tools-2.js |
| howRow | 36316 | 9 | — | 0490-tools-2.js |
| cardForLine | 36326 | 24 | — | 0490-tools-2.js |
| cardKeys | 36351 | 1 | — | 0490-tools-2.js |
| cardHow | 36356 | 7 | — | 0490-tools-2.js |
| lsE | 36364 | 1 | — | 0490-tools-2.js |
| lsS | 36365 | 1 | — | 0490-tools-2.js |
| ownText | 36367 | 1 | — | 0490-tools-2.js |
| lessonFill | 36378 | 10 | — | 0490-tools-2.js |
| prHow | 36390 | 1 | — | 0490-tools-2.js |
| unitSheet | 36393 | 10 | — | 0490-tools-2.js |
| newestLine | 36406 | 1 | — | 0490-tools-2.js |
| openToolId | 36407 | 1 | — | 0490-tools-2.js |
| open3dTry | 36408 | 7 | — | 0490-tools-2.js |
| needLine | 36415 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36416 | 36 | — | 0490-tools-2.js |
| openAppCard | 36452 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36471 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36476 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36484 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36496 | 8 | — | 0500-lists.js |
| openLists | 36504 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36528 | 2 | — | 0510-result-actions.js |
| copyActs | 36530 | 1 | — | 0510-result-actions.js |
| valueSheet | 36531 | 6 | — | 0510-result-actions.js |
| resultSheet | 36545 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36558 | 7 | — | 0510-result-actions.js |
| keepResult | 36573 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36583 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36759 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36967 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37009 | 1 | — | 0520-settings.js |
| updateChips | 37010 | 12 | — | 0520-settings.js |
| fitBar | 37030 | 6 | — | 0520-settings.js |
| fitEntry | 37055 | 27 | — | 0520-settings.js |
| fieldInSight | 37084 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37094 | 10 | — | 0520-settings.js |
| precisionOther | 37105 | 6 | — | 0520-settings.js |
| cycle | 37111 | 7 | — | 0520-settings.js |
| quickNow | 37122 | 1 | — | 0520-settings.js |
| quickSheet | 37123 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37145 | 6 | — | 0520-settings.js |
| saveSettings | 37156 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37174 | 5 | — | 0530-about.js |
| shareApp | 37180 | 6 | — | 0530-about.js |
| sendFeedback | 37188 | 9 | — | 0530-about.js |
| openAbout | 37197 | 53 | — | 0530-about.js |
| loadLicenses | 37251 | 10 | — | 0530-about.js |
| openLicenses | 37261 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37290 | 1 | — | 0540-pro.js |
| proPrompt | 37296 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37333 | 5 | — | 0540-pro.js |
| openTerms | 37341 | 1 | — | 0540-pro.js |
| cautionLine | 37347 | 4 | — | 0540-pro.js |
| joinSentences | 37352 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37357 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37369 | 1 | — | 0540-pro.js |
| PRO_LINE | 37371 | 24 | — | 0540-pro.js |
| PRO_INFO | 37396 | 32 | — | 0540-pro.js |
| proFeatures | 37432 | 7 | — | 0540-pro.js |
| proIco | 37462 | 6 | — | 0540-pro.js |
| freeFeatures | 37469 | 6 | — | 0540-pro.js |
| openPro | 37475 | 7 | — | 0540-pro.js |
| proStrip | 37486 | 18 | — | 0540-pro.js |
| fillPro | 37504 | 78 | — | 0540-pro.js |
| buyPro | 37582 | 4 | — | 0540-pro.js |
| restorePro | 37586 | 5 | — | 0540-pro.js |
| proChanged | 37592 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37608 | 30 | — | 0550-export.js |
| plainNumber | 37643 | 4 | — | 0550-export.js |
| clearHistImport | 37655 | 4 | histImport | 0550-export.js |
| importHistory | 37659 | 6 | histImport | 0550-export.js |
| csvContext | 37680 | 6 | — | 0550-export.js |
| readContext | 37686 | 13 | — | 0550-export.js |
| mapSnapshot | 37699 | 1 | — | 0550-export.js |
| fitFormOk | 37704 | 1 | — | 0550-export.js |
| histArith | 37705 | 1 | — | 0550-export.js |
| histValueOk | 37706 | 1 | — | 0550-export.js |
| saysExact | 37709 | 1 | — | 0550-export.js |
| keptValueOk | 37710 | 1 | — | 0550-export.js |
| histDec | 37718 | 1 | — | 0550-export.js |
| histKindCell | 37726 | 1 | — | 0550-export.js |
| histValueCell | 37734 | 1 | — | 0550-export.js |
| histSolFits | 37737 | 9 | — | 0550-export.js |
| histValueFits | 37749 | 21 | — | 0550-export.js |
| histToolFromFile | 37774 | 15 | — | 0550-export.js |
| exprForm | 37793 | 1 | — | 0550-export.js |
| histKeyExpr | 37794 | 1 | — | 0550-export.js |
| histFromComma | 37796 | 7 | — | 0550-export.js |
| histFromFile | 37807 | 6 | — | 0550-export.js |
| histExprFromFile | 37816 | 4 | — | 0550-export.js |
| histMinute | 37822 | 1 | — | 0550-export.js |
| histFileSame | 37835 | 23 | — | 0550-export.js |
| histAnswerKey | 37861 | 6 | — | 0550-export.js |
| histSameLine | 37870 | 2 | — | 0550-export.js |
| renumberRead | 37876 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37891 | 6 | — | 0550-export.js |
| parseHistoryFile | 37898 | 98 | — | 0550-export.js |
| histCsvKey | 38021 | 1 | — | 0550-export.js |
| readHistoryFile | 38030 | 85 | histPinned | 0550-export.js |
| historyFileText | 38119 | 1 | — | 0550-export.js |
| exportHistory | 38122 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38146 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38151 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38159 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38169 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38175 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38184 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38202 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38232 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38255 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38267 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38278 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38316 | 7 | — | 0570-back-pause.js |
| resetKeys | 38327 | 5 | — | 0570-back-pause.js |
| resetSheet | 38332 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38357 | 12 | — | 0570-back-pause.js |
| undoReady | 38371 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38375 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38377 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38380 | 7 | — | 0570-back-pause.js |
| resetAll | 38387 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38417 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38426 | 23 | — | 0570-back-pause.js |
| defsOf | 38449 | 1 | — | 0570-back-pause.js |
| namesGone | 38451 | 10 | — | 0570-back-pause.js |
| putBackLater | 38464 | 7 | — | 0570-back-pause.js |
| lostSheet | 38473 | 10 | — | 0570-back-pause.js |
| resetUndo | 38483 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38544 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38553 | 4 | — | 0570-back-pause.js |
| plainObj | 38557 | 1 | — | 0570-back-pause.js |
| keptInner | 38559 | 1 | — | 0570-back-pause.js |
| nameOk | 38561 | 1 | — | 0570-back-pause.js |
| textOk | 38562 | 1 | — | 0570-back-pause.js |
| defVarOk | 38563 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38564 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38567 | 2 | — | 0570-back-pause.js |
| backupValue | 38570 | 57 | — | 0570-back-pause.js |
| backupCheck | 38630 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38679 | 4 | — | 0570-back-pause.js |
| utf8Size | 38704 | 10 | — | 0570-back-pause.js |
| megabytes | 38714 | 1 | — | 0570-back-pause.js |
| groupedInt | 38715 | 1 | — | 0570-back-pause.js |
| backupOver | 38717 | 35 | — | 0570-back-pause.js |
| backupData | 38753 | 24 | — | 0570-back-pause.js |
| backupExport | 38777 | 31 | — | 0570-back-pause.js |
| backupSaved | 38809 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38823 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38841 | 13 | — | 0570-back-pause.js |
| backupArrived | 38855 | 7 | — | 0570-back-pause.js |
| backupSheet | 38863 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38893 | 1 | — | 0570-back-pause.js |
| defineEach | 38895 | 13 | — | 0570-back-pause.js |
| backupApply | 38908 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38959 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38960 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38993 | 3 | — | 0580-boot.js |
| activeSkin | 38996 | 1 | — | 0580-boot.js |
| skinFace | 38998 | 6 | — | 0580-boot.js |
| openSettingAt | 39005 | 8 | — | 0580-boot.js |
| openThemes | 39014 | 5 | — | 0580-boot.js |
| closeSkinTip | 39024 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39025 | 21 | skinTip | 0580-boot.js |
| tellBars | 39049 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39059 | 7 | — | 0580-boot.js |
| addKeyHint | 39067 | 4 | — | 0580-boot.js |
| syncKeyHints | 39071 | 6 | — | 0580-boot.js |
| fitKeyHints | 39079 | 13 | — | 0580-boot.js |
| applyTheme | 39093 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39124 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39149 | 19 | — | 0580-boot.js |
| chooseLanguage | 39171 | 5 | — | 0580-boot.js |
| langAutoLabel | 39177 | 5 | — | 0580-boot.js |
| langAutoNote | 39182 | 1 | — | 0580-boot.js |
| setLanguage | 39183 | 25 | — | 0580-boot.js |
| laterScript | 39236 | 21 | — | 0580-boot.js |
| holdTaps | 39258 | 8 | — | 0580-boot.js |
| boot | 39266 | 33 | — | 0580-boot.js |
| startupMark | 39304 | 8 | — | 0580-boot.js |
| startEngine | 39319 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39363 | 7 | — | 0580-boot.js |
