# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,386、ページの関数の一番上の関数 1,807、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24790 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32968 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31986 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26210 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5773 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33891 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24534 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27665 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29789 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14862 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36749 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18242 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26880 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23619 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9747 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20925 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35041 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22612 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21697 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18465 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12265 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23411 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31579 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28094 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19029 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34736 | 146 | tools | 0480-tools-1.js |
| revShells | 17721 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17985 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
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
| ratesTime | 28275 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8862 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2859 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28388 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31858 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1901 | 57 | 2 | keepLine, releaseKept |
| histSel | 1878 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1906 | 8 | 2 | liveCell, liveCellOff |
| page | 2188 | 8 | 2 | setPage, settingsChanged |
| sugData | 13604 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1880 | 5 | 2 | memAdd, memOp |
| backupTip | 38948 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1878 | 4 | 2 | closeNews, showNews |
| fromBand | 1907 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5695 | 4 | 2 | commit, commitWork |
| stopping | 5695 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39013 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 37642 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38256 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29205 | 4 | 1 | digitsMark |
| histReveal | 1910 | 3 | 1 | revealHistLine |
| pinch | 2037 | 3 | 1 | bindPinch |
| engineName | 37154 | 3 | 1 | startEngine |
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
| valueShown | 16253 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16255 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16275 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16298 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16304 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16311 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16333 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16364 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16370 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16380 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16412 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16432 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16434 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16444 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16462 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16470 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16477 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16494 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16506 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16519 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16521 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16526 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16532 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16533 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16535 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16536 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16543 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16553 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16561 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16613 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16634 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16639 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16647 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16662 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16694 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16763 | 65 | — | 0230-area.js |
| syncAreaBox | 16829 | 8 | — | 0230-area.js |
| setAreaOpen | 16839 | 11 | — | 0230-area.js |
| revToggled | 16852 | 11 | — | 0230-area.js |
| revFailed | 16871 | 6 | — | 0230-area.js |
| revLit | 16877 | 1 | — | 0230-area.js |
| revTo3d | 16878 | 25 | — | 0230-area.js |
| revHint | 16905 | 13 | — | 0230-area.js |
| revReady | 16920 | 7 | — | 0230-area.js |
| buildShapes | 16931 | 27 | — | 0230-area.js |
| buildShapes2d | 16958 | 1 | — | 0230-area.js |
| drawShape2d | 16961 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16973 | 23 | — | 0230-area.js |
| areaG | 16996 | 1 | — | 0230-area.js |
| areaTyped | 17000 | 1 | — | 0230-area.js |
| areaPairChanged | 17001 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17073 | 16 | — | 0230-area.js |
| findCrossings | 17093 | 44 | — | 0230-area.js |
| crossingsOver | 17140 | 12 | — | 0230-area.js |
| splitRoots | 17153 | 8 | — | 0230-area.js |
| computeArea | 17164 | 12 | — | 0230-area.js |
| areaNotDrawn | 17177 | 10 | — | 0230-area.js |
| areaKey | 17188 | 4 | — | 0230-area.js |
| showAreaMode | 17192 | 7 | — | 0230-area.js |
| setAreaMode | 17199 | 11 | — | 0230-area.js |
| revealArea | 17211 | 9 | — | 0230-area.js |
| computeAreaOnly | 17221 | 95 | — | 0230-area.js |
| seriesY | 17318 | 11 | — | 0230-area.js |
| drawArea | 17329 | 88 | — | 0230-area.js |
| fmtK | 17418 | 5 | — | 0230-area.js |
| revState | 17424 | 4 | — | 0230-area.js |
| revUndoable | 17428 | 12 | — | 0230-area.js |
| revRestore | 17440 | 7 | — | 0230-area.js |
| revOpen | 17448 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17467 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17468 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17470 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17475 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17487 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17490 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17503 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17518 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17567 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17574 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17581 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17592 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17615 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17636 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17650 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17660 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17664 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17719 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17721 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17867 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17894 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17985 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18131 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18163 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18176 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18192 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18193 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18195 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18207 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18220 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18227 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18231 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18242 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18448 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18465 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18631 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18649 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18652 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18676 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18696 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18703 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18728 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18741 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18807 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18920 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18955 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18968 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18998 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19020 | 1 | — | 0260-volume.js |
| shapeTo3d | 19022 | 7 | — | 0260-volume.js |
| buildVolume3d | 19029 | 146 | — | 0260-volume.js |
| volumeAuto | 19177 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19189 | 7 | — | 0260-volume.js |
| drawSphere | 19198 | 26 | — | 0260-volume.js |
| clearVolume | 19225 | 8 | — | 0260-volume.js |
| setVolumeShade | 19235 | 15 | — | 0260-volume.js |
| solidNow | 19258 | 7 | — | 0260-volume.js |
| showSolidValues | 19265 | 17 | — | 0260-volume.js |
| solidRefresh | 19283 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19288 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19295 | 30 | — | 0260-volume.js |
| volumeSetup | 19326 | 10 | — | 0260-volume.js |
| realRegion | 19346 | 10 | — | 0260-volume.js |
| findRealRegion | 19356 | 58 | — | 0260-volume.js |
| signChanges | 19415 | 9 | — | 0260-volume.js |
| polar | 19424 | 1 | — | 0260-volume.js |
| regionExpr | 19427 | 6 | — | 0260-volume.js |
| regionNumeric | 19435 | 10 | — | 0260-volume.js |
| regionDigits | 19446 | 1 | — | 0260-volume.js |
| regionExact | 19452 | 1 | — | 0260-volume.js |
| regionIntegral | 19455 | 8 | — | 0260-volume.js |
| aboutValue | 19464 | 1 | — | 0260-volume.js |
| computeVolume | 19467 | 32 | — | 0260-volume.js |
| encOffer | 19502 | 9 | — | 0260-volume.js |
| computeSurface | 19513 | 71 | — | 0260-volume.js |
| encD | 19607 | 1 | — | 0260-volume.js |
| encGrid | 19609 | 5 | — | 0260-volume.js |
| encParts | 19615 | 22 | — | 0260-volume.js |
| encEdge | 19639 | 14 | — | 0260-volume.js |
| nearSimples | 19654 | 12 | — | 0260-volume.js |
| nearSimple | 19666 | 1 | — | 0260-volume.js |
| shiftSq | 19668 | 1 | — | 0260-volume.js |
| encValues | 19670 | 1 | — | 0260-volume.js |
| encRound | 19672 | 39 | — | 0260-volume.js |
| encRect | 19713 | 33 | — | 0260-volume.js |
| encSum | 19748 | 28 | — | 0260-volume.js |
| encNumeric | 19778 | 6 | — | 0260-volume.js |
| encText | 19785 | 12 | — | 0260-volume.js |
| encExpr | 19799 | 13 | — | 0260-volume.js |
| encIntegral | 19814 | 20 | — | 0260-volume.js |
| encRegion | 19837 | 34 | — | 0260-volume.js |
| computeEnclosed | 19872 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19962 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19963 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19976 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19988 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20009 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20011 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20111 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20184 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20201 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20201 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20203 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20211 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20226 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20234 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20240 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20275 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20285 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20297 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20381 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20387 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20396 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20475 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20477 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20486 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20511 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20542 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20608 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20628 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20641 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20652 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20653 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20659 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20717 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20719 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20721 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20722 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20759 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20773 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20774 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20780 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20804 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20813 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20848 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20855 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20858 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20865 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20883 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20890 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20918 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20924 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20925 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21115 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21128 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21178 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21186 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21202 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21236 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21254 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21255 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21262 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21268 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21280 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21285 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21300 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21319 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21340 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21390 | 10 | — | 0290-3d-plot-1.js |
| labText | 21401 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21404 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21405 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21416 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21431 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21436 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21455 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21470 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21499 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21501 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21503 | 1 | — | 0290-3d-plot-1.js |
| digits | 21505 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21515 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21519 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21526 | 29 | — | 0290-3d-plot-1.js |
| digText | 21556 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21565 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21567 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21569 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21573 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21585 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21665 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21674 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21690 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21697 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21870 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21897 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21926 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21947 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21959 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21972 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21985 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22043 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22046 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22075 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22153 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22184 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22225 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22270 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22277 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22283 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22292 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22297 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22303 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22304 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22305 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22309 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22310 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22311 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22319 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22371 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22395 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22452 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22482 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22515 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22539 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22546 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22605 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22612 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22823 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22842 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22885 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22888 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22889 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22891 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22895 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22901 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23016 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23065 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23085 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23220 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23233 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23290 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23411 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23576 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23619 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23820 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23841 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23843 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23854 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23873 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23904 | 1 | — | 0310-3d-plot-3.js |
| pp | 23906 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23909 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23916 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23926 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23933 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23971 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24011 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24019 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24026 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24056 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24058 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24065 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24082 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24096 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24171 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24286 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24356 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24385 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24438 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24463 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24522 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24534 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24786 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24790 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25577 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25590 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25611 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25642 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25862 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25863 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25865 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25874 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25875 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25880 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25881 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25887 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25898 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25899 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25912 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25945 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25959 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25979 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26002 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26026 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26046 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26063 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26068 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26074 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26088 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26089 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26106 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26132 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26146 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26170 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26183 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26210 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26754 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26760 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26764 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26765 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26766 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26772 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26791 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26849 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26853 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26859 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26867 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26880 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27085 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27142 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27145 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27148 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27149 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27150 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27176 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27183 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27195 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27204 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27224 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27247 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27253 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27257 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27276 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27314 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27358 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27392 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27394 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27395 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27401 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27403 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27415 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27428 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27440 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27451 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27470 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27483 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27505 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27512 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27524 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27529 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27574 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27602 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27617 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27665 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27913 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27938 | 14 | — | 0380-user-definitions.js |
| noteNames | 27953 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27972 | 8 | — | 0380-user-definitions.js |
| noArgument | 27981 | 1 | — | 0380-user-definitions.js |
| savedForm | 27983 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27988 | 30 | — | 0380-user-definitions.js |
| renameDef | 28022 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28033 | 5 | — | 0380-user-definitions.js |
| defsNow | 28071 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28077 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28093 | 1 | — | 0380-user-definitions.js |
| openDefs | 28094 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28249 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28257 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28276 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28304 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28314 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28315 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28324 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28335 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28345 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28389 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28410 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28422 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28435 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28448 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28449 | 28 | — | 0400-history-search-selection.js |
| selKey | 28482 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28483 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28507 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28532 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28540 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28569 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28576 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28590 | 15 | — | 0400-history-search-selection.js |
| selMore | 28605 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28678 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28683 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28695 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28696 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28712 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28721 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28751 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28765 | 7 | — | 0410-memory-keys.js |
| showMemory | 28772 | 11 | — | 0410-memory-keys.js |
| memOp | 28789 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28808 | 1 | — | 0410-memory-keys.js |
| memRecall | 28817 | 3 | — | 0410-memory-keys.js |
| memAdd | 28822 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28892 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28906 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28923 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28928 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28945 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28955 | 5 | — | 0420-what-is-new.js |
| CARDS | 28962 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28970 | 5 | — | 0420-what-is-new.js |
| closeNews | 28977 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28978 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29022 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29045 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29046 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29049 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29060 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29062 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29090 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29096 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29104 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29109 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29118 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29168 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29170 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29186 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29196 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29206 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29214 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29216 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29237 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29259 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29277 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29286 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29303 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29306 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29312 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29321 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29331 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29342 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29367 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29371 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29378 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29399 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29400 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29414 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29420 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29426 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29441 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29545 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29552 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29580 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29586 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29595 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29602 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29609 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29615 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29620 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29625 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29626 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29627 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29636 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29641 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29652 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29659 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29683 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29686 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29703 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29734 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29744 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29749 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29752 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29755 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29759 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29770 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29789 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30011 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30028 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30030 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30038 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30042 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30049 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30058 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30065 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30072 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30095 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30096 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30100 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30112 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30126 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30188 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30221 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30308 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30321 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30358 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30360 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30362 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30365 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30372 | 1 | — | 0440-everyday-calculations.js |
| grown | 30375 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30377 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30456 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30458 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30497 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30504 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30506 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30507 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30513 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30516 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30520 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30520 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30522 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30524 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30528 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30541 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30545 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30546 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30550 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30609 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30619 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30629 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30727 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30801 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30850 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30927 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30971 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30981 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31041 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31048 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31050 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31070 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31072 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31077 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31078 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31124 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31139 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31143 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31149 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31155 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31202 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31218 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31220 | 5 | — | 0460-statistics-1.js |
| statNum | 31226 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31241 | 5 | — | 0460-statistics-1.js |
| statVal | 31250 | 4 | — | 0460-statistics-1.js |
| statPlain | 31262 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31273 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31285 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31297 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31310 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31317 | 4 | — | 0460-statistics-1.js |
| statMedian | 31327 | 1 | — | 0460-statistics-1.js |
| statSum | 31331 | 5 | — | 0460-statistics-1.js |
| statOne | 31337 | 17 | — | 0460-statistics-1.js |
| allSame | 31357 | 1 | — | 0460-statistics-1.js |
| statLine | 31360 | 17 | — | 0460-statistics-1.js |
| statR2 | 31379 | 10 | — | 0460-statistics-1.js |
| statModels | 31390 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31507 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31521 | 1 | — | 0460-statistics-1.js |
| notePut | 31522 | 1 | — | 0460-statistics-1.js |
| noteSum | 31523 | 1 | — | 0460-statistics-1.js |
| cellPut | 31526 | 1 | — | 0460-statistics-1.js |
| cellSum | 31527 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31528 | 21 | — | 0460-statistics-1.js |
| slipKey | 31577 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31579 | 155 | — | 0460-statistics-1.js |
| importDecode | 31751 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31769 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31790 | 7 | — | 0460-statistics-1.js |
| importParse | 31798 | 33 | — | 0460-statistics-1.js |
| importFailText | 31831 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31845 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31860 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31936 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31960 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31966 | 2 | — | 0460-statistics-1.js |
| noteWord | 31970 | 1 | — | 0460-statistics-1.js |
| noteUses | 31972 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31986 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32676 | 9 | — | 0470-statistics-2.js |
| DISTS | 32686 | 7 | — | 0470-statistics-2.js |
| distCheck | 32695 | 7 | — | 0470-statistics-2.js |
| distPdf | 32703 | 14 | — | 0470-statistics-2.js |
| distMoments | 32738 | 7 | — | 0470-statistics-2.js |
| distRange | 32745 | 8 | — | 0470-statistics-2.js |
| distExpr | 32759 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32774 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32794 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32837 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32865 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32881 | 8 | — | 0470-statistics-2.js |
| tickNum | 32889 | 1 | — | 0470-statistics-2.js |
| binStep | 32893 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32904 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32906 | 1 | — | 0470-statistics-2.js |
| statsNow | 32912 | 1 | — | 0470-statistics-2.js |
| statsWith | 32919 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32931 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32954 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32968 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33722 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33728 | 5 | — | 0470-statistics-2.js |
| unitKind | 33746 | 1 | — | 0470-statistics-2.js |
| convUnits | 33749 | 1 | — | 0470-statistics-2.js |
| unitShort | 33751 | 1 | — | 0470-statistics-2.js |
| unitName | 33753 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33755 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33756 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33758 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33760 | 4 | — | 0470-statistics-2.js |
| plainText | 33770 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33772 | 6 | — | 0470-statistics-2.js |
| currencySign | 33779 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33786 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33792 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33794 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33797 | 1 | — | 0470-statistics-2.js |
| unitParts | 33799 | 13 | — | 0470-statistics-2.js |
| unitWords | 33813 | 1 | — | 0470-statistics-2.js |
| unitFind | 33815 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33837 | 33 | — | 0470-statistics-2.js |
| openConverter | 33872 | 5 | — | 0470-statistics-2.js |
| convertPane | 33884 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33891 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34355 | 1 | — | 0480-tools-1.js |
| toolMatches | 34356 | 6 | — | 0480-tools-1.js |
| toolTexts | 34367 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34380 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34389 | 4 | — | 0480-tools-1.js |
| toolMoment | 34398 | 1 | — | 0480-tools-1.js |
| toolCopy | 34399 | 1 | — | 0480-tools-1.js |
| toolKeep | 34400 | 1 | — | 0480-tools-1.js |
| toolMemo | 34402 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34403 | 1 | — | 0480-tools-1.js |
| itApi | 34404 | 8 | — | 0480-tools-1.js |
| loadCAD | 34413 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34419 | 4 | — | 0480-tools-1.js |
| cadApi | 34423 | 12 | — | 0480-tools-1.js |
| openCAD | 34435 | 4 | — | 0480-tools-1.js |
| pickCad | 34441 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34466 | 8 | — | 0480-tools-1.js |
| cadArrived | 34474 | 26 | — | 0480-tools-1.js |
| loadAR | 34501 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34504 | 4 | — | 0480-tools-1.js |
| arApi | 34510 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34517 | 3 | — | 0480-tools-1.js |
| loadTech | 34523 | 4 | — | 0480-tools-1.js |
| jsonOf | 34527 | 1 | — | 0480-tools-1.js |
| techApi | 34528 | 23 | — | 0480-tools-1.js |
| openTech | 34551 | 3 | — | 0480-tools-1.js |
| openToolLine | 34555 | 1 | — | 0480-tools-1.js |
| itKindOf | 34560 | 17 | — | 0480-tools-1.js |
| itWork | 34577 | 4 | — | 0480-tools-1.js |
| itPreview | 34582 | 8 | — | 0480-tools-1.js |
| itCommit | 34591 | 13 | — | 0480-tools-1.js |
| updateItBand | 34607 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34623 | 3 | — | 0480-tools-1.js |
| useTool | 34626 | 11 | — | 0480-tools-1.js |
| toolRow | 34637 | 5 | — | 0480-tools-1.js |
| openTools | 34642 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34708 | 2 | — | 0480-tools-1.js |
| PV | 34711 | 23 | — | 0480-tools-1.js |
| PHYS | 34736 | 146 | — | 0480-tools-1.js |
| typedSig | 34884 | 8 | — | 0480-tools-1.js |
| sigRound | 34896 | 17 | — | 0480-tools-1.js |
| unitShow | 34914 | 1 | — | 0480-tools-1.js |
| supNum | 34915 | 1 | — | 0480-tools-1.js |
| unitDim | 34918 | 8 | — | 0480-tools-1.js |
| closedExpr | 34929 | 1 | — | 0480-tools-1.js |
| physValue | 34930 | 16 | — | 0480-tools-1.js |
| physParse | 34947 | 6 | — | 0480-tools-1.js |
| physAsk | 34966 | 1 | — | 0480-tools-1.js |
| physGate | 34968 | 21 | — | 0480-tools-1.js |
| physSolve | 34989 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35041 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35238 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35239 | 1 | — | 0480-tools-1.js |
| prRng | 35242 | 5 | — | 0480-tools-1.js |
| prGcd | 35247 | 1 | — | 0480-tools-1.js |
| prQ | 35248 | 1 | — | 0480-tools-1.js |
| prQtext | 35249 | 1 | — | 0480-tools-1.js |
| prPoly | 35252 | 9 | — | 0480-tools-1.js |
| prMake | 35262 | 75 | — | 0480-tools-1.js |
| prSteps | 35338 | 1 | — | 0480-tools-1.js |
| prAsk | 35339 | 6 | — | 0480-tools-1.js |
| prAnswer | 35346 | 8 | — | 0480-tools-1.js |
| prParts | 35355 | 7 | — | 0480-tools-1.js |
| prJudge | 35363 | 23 | — | 0480-tools-1.js |
| prHint | 35387 | 11 | — | 0480-tools-1.js |
| prRedo | 35398 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35399 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35400 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35404 | 2 | — | 0480-tools-1.js |
| prIsIT | 35406 | 1 | — | 0480-tools-1.js |
| prSub | 35407 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35408 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35409 | 76 | — | 0480-tools-1.js |
| prAskIT | 35485 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35511 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35523 | 18 | — | 0480-tools-1.js |
| prHintIT | 35542 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35570 | 32 | — | 0480-tools-1.js |
| itGoName | 35718 | 6 | — | 0490-tools-2.js |
| itGo | 35724 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35729 | 23 | — | 0490-tools-2.js |
| openITIndex | 35752 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35766 | 13 | — | 0490-tools-2.js |
| prPrint | 35779 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35789 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35899 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35983 | 1 | — | 0490-tools-2.js |
| cardOf | 35992 | 1 | — | 0490-tools-2.js |
| levelName | 35993 | 1 | — | 0490-tools-2.js |
| openLearn | 35994 | 30 | — | 0490-tools-2.js |
| cardGraph | 36025 | 37 | — | 0490-tools-2.js |
| cardExample | 36066 | 18 | — | 0490-tools-2.js |
| cardSection | 36084 | 1 | — | 0490-tools-2.js |
| symLearned | 36101 | 1 | — | 0490-tools-2.js |
| symDictInto | 36102 | 25 | — | 0490-tools-2.js |
| symExample | 36131 | 7 | — | 0490-tools-2.js |
| symSlider | 36139 | 28 | — | 0490-tools-2.js |
| openSymCard | 36168 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36195 | 33 | — | 0490-tools-2.js |
| openCard | 36229 | 34 | — | 0490-tools-2.js |
| autoArgs | 36264 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36265 | 27 | — | 0490-tools-2.js |
| keyWhere | 36296 | 8 | — | 0490-tools-2.js |
| howShown | 36304 | 1 | — | 0490-tools-2.js |
| howGo | 36305 | 1 | — | 0490-tools-2.js |
| howRow | 36306 | 9 | — | 0490-tools-2.js |
| cardForLine | 36316 | 24 | — | 0490-tools-2.js |
| cardKeys | 36341 | 1 | — | 0490-tools-2.js |
| cardHow | 36346 | 7 | — | 0490-tools-2.js |
| lsE | 36354 | 1 | — | 0490-tools-2.js |
| lsS | 36355 | 1 | — | 0490-tools-2.js |
| ownText | 36357 | 1 | — | 0490-tools-2.js |
| lessonFill | 36368 | 10 | — | 0490-tools-2.js |
| prHow | 36380 | 1 | — | 0490-tools-2.js |
| unitSheet | 36383 | 10 | — | 0490-tools-2.js |
| newestLine | 36396 | 1 | — | 0490-tools-2.js |
| openToolId | 36397 | 1 | — | 0490-tools-2.js |
| open3dTry | 36398 | 7 | — | 0490-tools-2.js |
| needLine | 36405 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36406 | 36 | — | 0490-tools-2.js |
| openAppCard | 36442 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36461 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36466 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36474 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36486 | 8 | — | 0500-lists.js |
| openLists | 36494 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36518 | 2 | — | 0510-result-actions.js |
| copyActs | 36520 | 1 | — | 0510-result-actions.js |
| valueSheet | 36521 | 6 | — | 0510-result-actions.js |
| resultSheet | 36535 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36548 | 7 | — | 0510-result-actions.js |
| keepResult | 36563 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36573 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36749 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36957 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36999 | 1 | — | 0520-settings.js |
| updateChips | 37000 | 12 | — | 0520-settings.js |
| fitBar | 37020 | 6 | — | 0520-settings.js |
| fitEntry | 37045 | 27 | — | 0520-settings.js |
| fieldInSight | 37074 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37084 | 10 | — | 0520-settings.js |
| precisionOther | 37095 | 6 | — | 0520-settings.js |
| cycle | 37101 | 7 | — | 0520-settings.js |
| quickNow | 37112 | 1 | — | 0520-settings.js |
| quickSheet | 37113 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37135 | 6 | — | 0520-settings.js |
| saveSettings | 37146 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37164 | 5 | — | 0530-about.js |
| shareApp | 37170 | 6 | — | 0530-about.js |
| sendFeedback | 37178 | 9 | — | 0530-about.js |
| openAbout | 37187 | 53 | — | 0530-about.js |
| loadLicenses | 37241 | 10 | — | 0530-about.js |
| openLicenses | 37251 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37280 | 1 | — | 0540-pro.js |
| proPrompt | 37286 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37323 | 5 | — | 0540-pro.js |
| openTerms | 37331 | 1 | — | 0540-pro.js |
| cautionLine | 37337 | 4 | — | 0540-pro.js |
| joinSentences | 37342 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37347 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37359 | 1 | — | 0540-pro.js |
| PRO_LINE | 37361 | 24 | — | 0540-pro.js |
| PRO_INFO | 37386 | 32 | — | 0540-pro.js |
| proFeatures | 37422 | 7 | — | 0540-pro.js |
| proIco | 37452 | 6 | — | 0540-pro.js |
| freeFeatures | 37459 | 6 | — | 0540-pro.js |
| openPro | 37465 | 7 | — | 0540-pro.js |
| proStrip | 37476 | 18 | — | 0540-pro.js |
| fillPro | 37494 | 78 | — | 0540-pro.js |
| buyPro | 37572 | 4 | — | 0540-pro.js |
| restorePro | 37576 | 5 | — | 0540-pro.js |
| proChanged | 37582 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37598 | 30 | — | 0550-export.js |
| plainNumber | 37633 | 4 | — | 0550-export.js |
| clearHistImport | 37645 | 4 | histImport | 0550-export.js |
| importHistory | 37649 | 6 | histImport | 0550-export.js |
| csvContext | 37670 | 6 | — | 0550-export.js |
| readContext | 37676 | 13 | — | 0550-export.js |
| mapSnapshot | 37689 | 1 | — | 0550-export.js |
| fitFormOk | 37694 | 1 | — | 0550-export.js |
| histArith | 37695 | 1 | — | 0550-export.js |
| histValueOk | 37696 | 1 | — | 0550-export.js |
| saysExact | 37699 | 1 | — | 0550-export.js |
| keptValueOk | 37700 | 1 | — | 0550-export.js |
| histDec | 37708 | 1 | — | 0550-export.js |
| histKindCell | 37716 | 1 | — | 0550-export.js |
| histValueCell | 37724 | 1 | — | 0550-export.js |
| histSolFits | 37727 | 9 | — | 0550-export.js |
| histValueFits | 37739 | 21 | — | 0550-export.js |
| histToolFromFile | 37764 | 15 | — | 0550-export.js |
| exprForm | 37783 | 1 | — | 0550-export.js |
| histKeyExpr | 37784 | 1 | — | 0550-export.js |
| histFromComma | 37786 | 7 | — | 0550-export.js |
| histFromFile | 37797 | 6 | — | 0550-export.js |
| histExprFromFile | 37806 | 4 | — | 0550-export.js |
| histMinute | 37812 | 1 | — | 0550-export.js |
| histFileSame | 37825 | 23 | — | 0550-export.js |
| histAnswerKey | 37851 | 6 | — | 0550-export.js |
| histSameLine | 37860 | 2 | — | 0550-export.js |
| renumberRead | 37866 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37881 | 6 | — | 0550-export.js |
| parseHistoryFile | 37888 | 98 | — | 0550-export.js |
| histCsvKey | 38011 | 1 | — | 0550-export.js |
| readHistoryFile | 38020 | 85 | histPinned | 0550-export.js |
| historyFileText | 38109 | 1 | — | 0550-export.js |
| exportHistory | 38112 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38136 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38141 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38149 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38159 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38165 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38174 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38192 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38222 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38245 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38257 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38268 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38306 | 7 | — | 0570-back-pause.js |
| resetKeys | 38317 | 5 | — | 0570-back-pause.js |
| resetSheet | 38322 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38347 | 12 | — | 0570-back-pause.js |
| undoReady | 38361 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38365 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38367 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38370 | 7 | — | 0570-back-pause.js |
| resetAll | 38377 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38407 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38416 | 23 | — | 0570-back-pause.js |
| defsOf | 38439 | 1 | — | 0570-back-pause.js |
| namesGone | 38441 | 10 | — | 0570-back-pause.js |
| putBackLater | 38454 | 7 | — | 0570-back-pause.js |
| lostSheet | 38463 | 10 | — | 0570-back-pause.js |
| resetUndo | 38473 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38534 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38543 | 4 | — | 0570-back-pause.js |
| plainObj | 38547 | 1 | — | 0570-back-pause.js |
| keptInner | 38549 | 1 | — | 0570-back-pause.js |
| nameOk | 38551 | 1 | — | 0570-back-pause.js |
| textOk | 38552 | 1 | — | 0570-back-pause.js |
| defVarOk | 38553 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38554 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38557 | 2 | — | 0570-back-pause.js |
| backupValue | 38560 | 57 | — | 0570-back-pause.js |
| backupCheck | 38620 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38669 | 4 | — | 0570-back-pause.js |
| utf8Size | 38694 | 10 | — | 0570-back-pause.js |
| megabytes | 38704 | 1 | — | 0570-back-pause.js |
| groupedInt | 38705 | 1 | — | 0570-back-pause.js |
| backupOver | 38707 | 35 | — | 0570-back-pause.js |
| backupData | 38743 | 24 | — | 0570-back-pause.js |
| backupExport | 38767 | 31 | — | 0570-back-pause.js |
| backupSaved | 38799 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38813 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38831 | 13 | — | 0570-back-pause.js |
| backupArrived | 38845 | 7 | — | 0570-back-pause.js |
| backupSheet | 38853 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38883 | 1 | — | 0570-back-pause.js |
| defineEach | 38885 | 13 | — | 0570-back-pause.js |
| backupApply | 38898 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38949 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38950 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38983 | 3 | — | 0580-boot.js |
| activeSkin | 38986 | 1 | — | 0580-boot.js |
| skinFace | 38988 | 6 | — | 0580-boot.js |
| openSettingAt | 38995 | 8 | — | 0580-boot.js |
| openThemes | 39004 | 5 | — | 0580-boot.js |
| closeSkinTip | 39014 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39015 | 21 | skinTip | 0580-boot.js |
| tellBars | 39039 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39049 | 7 | — | 0580-boot.js |
| addKeyHint | 39057 | 4 | — | 0580-boot.js |
| syncKeyHints | 39061 | 6 | — | 0580-boot.js |
| fitKeyHints | 39069 | 13 | — | 0580-boot.js |
| applyTheme | 39083 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39114 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39139 | 19 | — | 0580-boot.js |
| chooseLanguage | 39161 | 5 | — | 0580-boot.js |
| langAutoLabel | 39167 | 5 | — | 0580-boot.js |
| langAutoNote | 39172 | 1 | — | 0580-boot.js |
| setLanguage | 39173 | 25 | — | 0580-boot.js |
| laterScript | 39226 | 21 | — | 0580-boot.js |
| holdTaps | 39248 | 8 | — | 0580-boot.js |
| boot | 39256 | 33 | — | 0580-boot.js |
| startupMark | 39294 | 8 | — | 0580-boot.js |
| startTimes | 39303 | 6 | — | 0580-boot.js |
| startEngine | 39309 | 44 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39353 | 7 | — | 0580-boot.js |
