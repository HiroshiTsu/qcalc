# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,262、ページの関数の一番上の関数 1,803、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24755 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32916 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31934 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26175 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5757 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33829 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24499 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27629 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29737 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14824 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36686 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18207 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26844 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23584 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9731 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20890 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34978 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22577 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21662 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18430 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12246 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23376 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31527 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28058 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18994 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34674 | 146 | tools | 0480-tools-1.js |
| revShells | 17686 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17950 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5056 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15528 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12416 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1888 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2883 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1709 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11473 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1895 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2388 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28239 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8846 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2850 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28352 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31806 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1892 | 57 | 2 | keepLine, releaseKept |
| histSel | 1869 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1897 | 8 | 2 | liveCell, liveCellOff |
| page | 2179 | 8 | 2 | setPage, settingsChanged |
| sugData | 13566 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1871 | 5 | 2 | memAdd, memOp |
| backupTip | 38883 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1869 | 4 | 2 | closeNews, showNews |
| fromBand | 1898 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5679 | 4 | 2 | commit, commitWork |
| stopping | 5679 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38948 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1869 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1897 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1968 | 2 | 2 | autoFold, foldKeys |
| refitT | 865 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 949 | 1 | 2 | openSettings, saveSettings |
| livePending | 1896 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3603 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5679 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12905 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13566 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37577 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38191 | 1 | 2 | fileSaved, saveText |
| S | 914 | 81 | 1 | openSettings |
| NF | 981 | 46 | 1 | applyNumFmt |
| commaMode | 981 | 30 | 1 | applyNumFmt |
| engineReady | 3603 | 11 | 1 | startEngine |
| ansNos | 1727 | 10 | 1 | setAnsNos |
| PRO | 1267 | 6 | 1 | proChanged |
| dualKeys | 2388 | 6 | 1 | applyDualKeys |
| keysFolded | 2432 | 6 | 1 | foldKeys |
| rpnKeys | 2343 | 5 | 1 | buildKeypad |
| histTouching | 1911 | 4 | 1 | histTouchEnd |
| digitsSeen | 29153 | 4 | 1 | digitsMark |
| histReveal | 1901 | 3 | 1 | revealHistLine |
| pinch | 2028 | 3 | 1 | bindPinch |
| engineName | 37091 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1896 | 2 | 1 | showPreview |
| progEl | 2560 | 2 | 1 | progBand |
| rpnEl | 2760 | 2 | 1 | rpnPaint |
| previewTimer | 3603 | 2 | 1 | exprChanged |
| busyTimer | 5679 | 2 | 1 | commitWork |
| flashTimer | 6050 | 2 | 1 | flashRecorded |
| iRad | 15939 | 2 | 1 | computeCurveSolid |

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
| textMax | 843 | 1 | — | 0040-settings.js |
| clampText | 844 | 1 | — | 0040-settings.js |
| textFactor | 845 | 1 | — | 0040-settings.js |
| textScale | 846 | 1 | — | 0040-settings.js |
| histScale | 847 | 1 | — | 0040-settings.js |
| wrapMode | 855 | 1 | — | 0040-settings.js |
| wrapChars | 856 | 1 | — | 0040-settings.js |
| applyWrap | 857 | 5 | — | 0040-settings.js |
| applyTextSize | 866 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 882 | 5 | refitT | 0040-settings.js |
| setTextFactor | 889 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 963 | 4 | — | 0050-number-format.js |
| localeFormat | 970 | 11 | — | 0050-number-format.js |
| groupLike | 988 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1003 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1042 | 14 | — | 0050-number-format.js |
| isDigit | 1056 | 1 | — | 0050-number-format.js |
| ungroupDots | 1062 | 5 | — | 0050-number-format.js |
| unApart | 1070 | 1 | — | 0050-number-format.js |
| toInternal | 1071 | 12 | — | 0050-number-format.js |
| basedPoint | 1084 | 1 | — | 0050-number-format.js |
| toDisplay | 1089 | 1 | — | 0050-number-format.js |
| answerDisplay | 1091 | 1 | — | 0050-number-format.js |
| withSigns | 1092 | 7 | — | 0050-number-format.js |
| displayed | 1099 | 8 | — | 0050-number-format.js |
| mathSource | 1124 | 13 | — | 0050-number-format.js |
| commaMath | 1138 | 17 | — | 0050-number-format.js |
| decSign | 1156 | 1 | — | 0050-number-format.js |
| digitSpaces | 1168 | 27 | — | 0050-number-format.js |
| groupedRun | 1198 | 11 | — | 0050-number-format.js |
| barsProblem | 1212 | 5 | — | 0050-number-format.js |
| formatProblem | 1218 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1268 | 8 | — | 0060-pro.js |
| proOffered | 1276 | 1 | — | 0060-pro.js |
| hasPro | 1277 | 1 | — | 0060-pro.js |
| proGate | 1348 | 6 | — | 0060-pro.js |
| maxPrecision | 1354 | 1 | — | 0060-pro.js |
| try3dLeft | 1364 | 4 | — | 0060-pro.js |
| can3d | 1368 | 1 | — | 0060-pro.js |
| may3d | 1370 | 1 | — | 0060-pro.js |
| open3dOk | 1372 | 6 | — | 0060-pro.js |
| startTry3d | 1378 | 6 | — | 0060-pro.js |
| endTry3d | 1385 | 7 | — | 0060-pro.js |
| showTry3d | 1392 | 1 | — | 0060-pro.js |
| trycadLeft | 1397 | 1 | — | 0060-pro.js |
| trycadMark | 1401 | 1 | — | 0060-pro.js |
| trycadWasOn | 1402 | 1 | — | 0060-pro.js |
| cadOk | 1403 | 12 | — | 0060-pro.js |
| endTrycad | 1415 | 6 | — | 0060-pro.js |
| left3d | 1423 | 6 | — | 0060-pro.js |
| reviewApi | 1453 | 4 | — | 0060-pro.js |
| reviewRec | 1457 | 1 | — | 0060-pro.js |
| installTime | 1465 | 6 | — | 0060-pro.js |
| reviewWhy | 1472 | 22 | — | 0060-pro.js |
| reviewMoment | 1495 | 6 | — | 0060-pro.js |
| askReview | 1501 | 6 | — | 0060-pro.js |
| reviewNote | 1507 | 1 | — | 0060-pro.js |
| noteUse | 1513 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1518 | 9 | — | 0060-pro.js |
| reviewDone | 1528 | 7 | — | 0060-pro.js |
| decimalsOnly | 1542 | 1 | — | 0060-pro.js |
| withFraction | 1544 | 1 | — | 0060-pro.js |
| optsFor | 1545 | 4 | — | 0060-pro.js |
| addNotes | 1552 | 4 | — | 0060-pro.js |
| exactBeside | 1559 | 4 | — | 0060-pro.js |
| plainerForms | 1563 | 19 | — | 0060-pro.js |
| engineOpts | 1582 | 7 | — | 0060-pro.js |
| timeLimit | 1614 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1632 | 14 | — | 0070-history.js |
| histLineCheck | 1674 | 16 | — | 0070-history.js |
| validAnsNo | 1690 | 1 | — | 0070-history.js |
| histNoOf | 1708 | 1 | — | 0070-history.js |
| numberLines | 1711 | 6 | histNo | 0070-history.js |
| ansSkip | 1726 | 1 | — | 0070-history.js |
| setAnsNos | 1735 | 4 | ansNos | 0070-history.js |
| ansOf | 1741 | 13 | — | 0070-history.js |
| ansFollowHistory | 1756 | 9 | — | 0070-history.js |
| ansOfNow | 1766 | 7 | — | 0070-history.js |
| keepAsAns | 1775 | 15 | — | 0070-history.js |
| ansAgain | 1790 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1813 | 6 | — | 0070-history.js |
| ansNowAt | 1820 | 6 | — | 0070-history.js |
| toAsk | 1841 | 1 | — | 0070-history.js |
| askUses | 1842 | 16 | — | 0070-history.js |
| saveHistoryNow | 1859 | 1 | — | 0070-history.js |
| trimHistory | 1862 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1922 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1928 | 1 | — | 0080-elements-1.js |
| histUser | 1929 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1930 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1956 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1971 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1982 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2004 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2010 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2029 | 1 | — | 0080-elements-1.js |
| pinchApply | 2032 | 9 | — | 0080-elements-1.js |
| freezeLong | 2045 | 9 | — | 0080-elements-1.js |
| thawLong | 2054 | 1 | — | 0080-elements-1.js |
| bindPinch | 2055 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2165 | 1 | — | 0080-elements-1.js |
| makeKey | 2204 | 46 | — | 0080-elements-1.js |
| bindPress | 2253 | 25 | — | 0080-elements-1.js |
| openVarPop | 2281 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2293 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2299 | 1 | — | 0080-elements-1.js |
| symPage | 2303 | 23 | — | 0080-elements-1.js |
| symFields | 2327 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2344 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2390 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2413 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2414 | 12 | — | 0080-elements-1.js |
| foldKeys | 2433 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2449 | 35 | — | 0080-elements-1.js |
| setPage | 2484 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2497 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2510 | 9 | — | 0080-elements-1.js |
| progOn | 2530 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2531 | 4 | — | 0080-elements-1.js |
| progType | 2536 | 7 | — | 0080-elements-1.js |
| progInt | 2544 | 5 | — | 0080-elements-1.js |
| progParts | 2549 | 11 | — | 0080-elements-1.js |
| progBand | 2561 | 10 | progEl | 0080-elements-1.js |
| progSave | 2571 | 1 | — | 0080-elements-1.js |
| rpnClean | 2587 | 10 | — | 0080-elements-1.js |
| rpnItem | 2598 | 8 | — | 0080-elements-1.js |
| rpnLine | 2607 | 1 | — | 0080-elements-1.js |
| rpnFill | 2609 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2616 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2623 | 1 | — | 0080-elements-1.js |
| rpnSave | 2625 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2626 | 1 | — | 0080-elements-1.js |
| rpnKey | 2630 | 7 | — | 0080-elements-1.js |
| rpnArg | 2640 | 14 | — | 0080-elements-1.js |
| rpnWork | 2657 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2667 | 1 | — | 0080-elements-1.js |
| rpnTake | 2668 | 16 | — | 0080-elements-1.js |
| rpnOp | 2684 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2709 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2720 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2731 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2737 | 7 | — | 0080-elements-1.js |
| rpnShown | 2748 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2761 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2790 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2793 | 6 | — | 0080-elements-1.js |
| progRefresh | 2800 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2805 | 37 | — | 0080-elements-1.js |
| offerUndo | 2851 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2856 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2874 | 6 | — | 0080-elements-1.js |
| nfOpts | 2884 | 1 | — | 0080-elements-1.js |
| tgt | 2888 | 1 | — | 0080-elements-1.js |
| boxed | 2888 | 1 | — | 0080-elements-1.js |
| targetChanged | 2891 | 1 | — | 0080-elements-1.js |
| boxSelected | 2893 | 1 | — | 0080-elements-1.js |
| stepOver | 2895 | 1 | — | 0080-elements-1.js |
| insert | 2896 | 34 | — | 0080-elements-1.js |
| naturalKey | 2935 | 17 | — | 0080-elements-1.js |
| naturalMove | 2954 | 11 | — | 0080-elements-1.js |
| mlOn | 2973 | 1 | — | 0080-elements-1.js |
| mlSetup | 2984 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3015 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3017 | 1 | — | 0080-elements-1.js |
| mlFromField | 3021 | 22 | — | 0080-elements-1.js |
| mlPlain | 3043 | 5 | — | 0080-elements-1.js |
| mlChanged | 3050 | 9 | — | 0080-elements-1.js |
| mlText | 3059 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3060 | 2 | — | 0080-elements-1.js |
| mlWords | 3063 | 5 | — | 0080-elements-1.js |
| mlInsert | 3069 | 14 | — | 0080-elements-1.js |
| mlAction | 3084 | 8 | — | 0080-elements-1.js |
| action | 3092 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3182 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3301 | 14 | — | 0080-elements-1.js |
| autosize | 3315 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3337 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3344 | 15 | — | 0080-elements-1.js |
| revealX | 3359 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3382 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3417 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3418 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3454 | 1 | — | 0086-key-modes.js |
| kmParen | 3456 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3462 | 5 | — | 0086-key-modes.js |
| kmBuild | 3467 | 12 | — | 0086-key-modes.js |
| firstModes | 3480 | 5 | — | 0086-key-modes.js |
| kmTitle | 3485 | 1 | — | 0086-key-modes.js |
| kmChoose | 3486 | 5 | — | 0086-key-modes.js |
| kmSet | 3491 | 4 | — | 0086-key-modes.js |
| kmSync | 3496 | 23 | — | 0086-key-modes.js |
| kmLeave | 3520 | 1 | — | 0086-key-modes.js |
| focusExpr | 3521 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3535 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3554 | 9 | — | 0090-elements-2.js |
| givenExpr | 3570 | 23 | — | 0090-elements-2.js |
| normalizeField | 3593 | 7 | — | 0090-elements-2.js |
| noteField | 3610 | 9 | — | 0090-elements-2.js |
| stepField | 3619 | 13 | — | 0090-elements-2.js |
| syncTyping | 3634 | 1 | — | 0090-elements-2.js |
| exprChanged | 3635 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3656 | 1 | — | 0090-elements-2.js |
| asRead | 3657 | 1 | — | 0090-elements-2.js |
| treeProblem | 3659 | 23 | — | 0090-elements-2.js |
| isOpen | 3683 | 1 | — | 0090-elements-2.js |
| updateMathView | 3687 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3720 | 9 | — | 0090-elements-2.js |
| mathMarks | 3732 | 9 | — | 0090-elements-2.js |
| naturalSource | 3747 | 8 | — | 0090-elements-2.js |
| revealAt | 3755 | 10 | — | 0090-elements-2.js |
| revealIn | 3766 | 5 | — | 0090-elements-2.js |
| inputNotes | 3817 | 72 | — | 0090-elements-2.js |
| withNotes | 3891 | 10 | — | 0090-elements-2.js |
| previewFor | 3903 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3928 | 9 | — | 0090-elements-2.js |
| previewRefs | 3940 | 9 | — | 0090-elements-2.js |
| stopPreview | 3951 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3952 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3991 | 17 | — | 0090-elements-2.js |
| resultOf | 4010 | 1 | — | 0090-elements-2.js |
| shownText | 4011 | 6 | — | 0090-elements-2.js |
| displayResult | 4017 | 7 | — | 0090-elements-2.js |
| typedAgain | 4028 | 5 | — | 0090-elements-2.js |
| copyResultText | 4033 | 5 | — | 0090-elements-2.js |
| latexOf | 4041 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4075 | 20 | — | 0090-elements-2.js |
| ungroupText | 4097 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4103 | 4 | — | 0090-elements-2.js |
| resultText | 4107 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4118 | 40 | — | 0090-elements-2.js |
| supText | 4171 | 1 | — | 0090-elements-2.js |
| topApprox | 4173 | 13 | — | 0090-elements-2.js |
| answerWords | 4189 | 6 | — | 0090-elements-2.js |
| resultLines | 4196 | 7 | — | 0090-elements-2.js |
| hasUnits | 4204 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4210 | 7 | — | 0090-elements-2.js |
| numberNodes | 4220 | 41 | — | 0090-elements-2.js |
| plainInto | 4262 | 14 | — | 0090-elements-2.js |
| groupText | 4282 | 14 | — | 0090-elements-2.js |
| mathWords | 4300 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4364 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4395 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4432 | 7 | — | 0090-elements-2.js |
| showResult | 4439 | 20 | — | 0090-elements-2.js |
| showReply | 4459 | 1 | — | 0090-elements-2.js |
| fitLines | 4462 | 34 | — | 0090-elements-2.js |
| isMathWord | 4499 | 1 | — | 0090-elements-2.js |
| mathResult | 4502 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4713 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4714 | 6 | — | 0090-elements-2.js |
| argName | 4800 | 8 | — | 0090-elements-2.js |
| argNames | 4808 | 1 | — | 0090-elements-2.js |
| kindText | 4809 | 7 | — | 0090-elements-2.js |
| localMessage | 4818 | 16 | — | 0090-elements-2.js |
| sayable | 4842 | 1 | — | 0090-elements-2.js |
| POLE | 4843 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4844 | 1 | — | 0090-elements-2.js |
| typedCall | 4846 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4850 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4861 | 1 | — | 0100-giac-1.js |
| casKind | 4865 | 4 | — | 0100-giac-1.js |
| lateReply | 4869 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4871 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4884 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4885 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4895 | 7 | — | 0100-giac-1.js |
| casHint | 4903 | 13 | — | 0100-giac-1.js |
| casLoad | 4919 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4923 | 9 | — | 0100-giac-1.js |
| casFailText | 4934 | 1 | — | 0100-giac-1.js |
| casPlain | 4941 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4942 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4947 | 6 | — | 0100-giac-1.js |
| casChecks | 4956 | 1 | — | 0100-giac-1.js |
| casSame | 4957 | 1 | — | 0100-giac-1.js |
| casClose | 4957 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4958 | 1 | — | 0100-giac-1.js |
| casCheck | 4958 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4965 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4995 | 21 | — | 0100-giac-1.js |
| casAngled | 5021 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5027 | 16 | — | 0100-giac-1.js |
| casSigned | 5046 | 9 | — | 0100-giac-1.js |
| casTry | 5056 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5204 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5227 | 64 | — | 0100-giac-1.js |
| whyNone | 5292 | 6 | — | 0100-giac-1.js |
| topArgs | 5299 | 10 | — | 0100-giac-1.js |
| orderNote | 5311 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5314 | 1 | — | 0100-giac-1.js |
| engineForm | 5315 | 1 | — | 0100-giac-1.js |
| exactAgain | 5326 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5337 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5375 | 15 | — | 0100-giac-1.js |
| quantityName | 5390 | 1 | — | 0100-giac-1.js |
| dimText | 5392 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5404 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5414 | 11 | — | 0100-giac-1.js |
| targetOf | 5426 | 19 | — | 0100-giac-1.js |
| dimSum | 5446 | 1 | — | 0100-giac-1.js |
| powersOf | 5447 | 1 | — | 0100-giac-1.js |
| sourceOf | 5449 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5468 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5469 | 1 | — | 0100-giac-1.js |
| otherKind | 5470 | 1 | — | 0100-giac-1.js |
| nearKind | 5473 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5529 | 25 | — | 0100-giac-1.js |
| showPreview | 5562 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5574 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5575 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5576 | 39 | — | 0100-giac-1.js |
| inchHint | 5618 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5632 | 1 | — | 0100-giac-1.js |
| symbolNote | 5635 | 21 | — | 0100-giac-1.js |
| inNote | 5657 | 4 | — | 0100-giac-1.js |
| inchNote | 5661 | 10 | — | 0100-giac-1.js |
| cutMessage | 5672 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5694 | 1 | — | 0100-giac-1.js |
| fieldStep | 5695 | 1 | — | 0100-giac-1.js |
| later | 5696 | 1 | — | 0100-giac-1.js |
| waits | 5697 | 1 | — | 0100-giac-1.js |
| commit | 5718 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5737 | 5 | — | 0100-giac-1.js |
| unanswered | 5744 | 7 | — | 0100-giac-1.js |
| exactCame | 5754 | 3 | — | 0100-giac-1.js |
| commitWork | 5757 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6042 | 1 | — | 0100-giac-1.js |
| keptStale | 6043 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6047 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6051 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6061 | 12 | — | 0100-giac-1.js |
| keepLine | 6073 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6114 | 20 | — | 0100-giac-1.js |
| releaseKept | 6136 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6168 | 1 | — | 0100-giac-1.js |
| keptCut | 6175 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6226 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6251 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6284 | 16 | — | 0100-giac-1.js |
| definitionKept | 6302 | 23 | — | 0100-giac-1.js |
| definitionMade | 6325 | 11 | — | 0100-giac-1.js |
| setInput | 6336 | 12 | — | 0100-giac-1.js |
| hasAns | 6354 | 1 | — | 0110-giac-2.js |
| ansResolved | 6355 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6376 | 7 | — | 0110-giac-2.js |
| announce | 6408 | 7 | — | 0110-giac-2.js |
| formBoxes | 6441 | 1 | — | 0110-giac-2.js |
| cfRow | 6443 | 1 | — | 0110-giac-2.js |
| cfCol | 6444 | 1 | — | 0110-giac-2.js |
| cfOp | 6445 | 1 | — | 0110-giac-2.js |
| cfBig | 6446 | 1 | — | 0110-giac-2.js |
| cfT | 6447 | 1 | — | 0110-giac-2.js |
| cfLbl | 6448 | 1 | — | 0110-giac-2.js |
| textWidth | 6548 | 1 | — | 0110-giac-2.js |
| cfTeX | 6550 | 1 | — | 0110-giac-2.js |
| renderTeX | 6551 | 4 | — | 0110-giac-2.js |
| scanBox | 6559 | 11 | — | 0110-giac-2.js |
| boxText | 6571 | 5 | — | 0110-giac-2.js |
| asUnknown | 6579 | 5 | — | 0110-giac-2.js |
| formUnknown | 6587 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6589 | 9 | — | 0110-giac-2.js |
| formVar | 6599 | 5 | — | 0110-giac-2.js |
| formValue | 6604 | 10 | — | 0110-giac-2.js |
| eqNames | 6615 | 4 | — | 0110-giac-2.js |
| countEq | 6619 | 1 | — | 0110-giac-2.js |
| formProblems | 6621 | 36 | — | 0110-giac-2.js |
| formMissing | 6658 | 9 | — | 0110-giac-2.js |
| openForm | 6668 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6791 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6853 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6877 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6927 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6931 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6966 | 7 | — | 0110-giac-2.js |
| showCellPos | 6973 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6978 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7007 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7017 | 1 | — | 0110-giac-2.js |
| buildEquations | 7018 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7052 | 2 | — | 0110-giac-2.js |
| removeEquation | 7054 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7065 | 6 | — | 0110-giac-2.js |
| eqSide | 7072 | 5 | — | 0110-giac-2.js |
| solveExpr | 7077 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7091 | 4 | — | 0110-giac-2.js |
| closeForm | 7095 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7107 | 4 | — | 0110-giac-2.js |
| focusBox | 7114 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7123 | 11 | — | 0110-giac-2.js |
| formEnter | 7137 | 17 | — | 0110-giac-2.js |
| formChanged | 7154 | 68 | — | 0110-giac-2.js |
| revealResult | 7226 | 14 | — | 0110-giac-2.js |
| formInsert | 7241 | 17 | — | 0110-giac-2.js |
| formCalculate | 7258 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7291 | 8 | — | 0110-giac-2.js |
| formRestore | 7299 | 8 | — | 0110-giac-2.js |
| formRemember | 7308 | 19 | — | 0110-giac-2.js |
| keepDraft | 7330 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7335 | 5 | — | 0110-giac-2.js |
| formStep | 7341 | 14 | — | 0110-giac-2.js |
| formClear | 7355 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7366 | 23 | — | 0110-giac-2.js |
| matrixCells | 7390 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7400 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7413 | 8 | — | 0110-giac-2.js |
| tableIn | 7430 | 18 | — | 0110-giac-2.js |
| splitRow | 7448 | 1 | — | 0110-giac-2.js |
| pasteValue | 7464 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7472 | 10 | — | 0110-giac-2.js |
| pastedValues | 7483 | 7 | — | 0110-giac-2.js |
| pastedCells | 7491 | 8 | — | 0110-giac-2.js |
| pasteText | 7501 | 6 | — | 0110-giac-2.js |
| clipApi | 7510 | 1 | — | 0110-giac-2.js |
| clipShow | 7513 | 4 | — | 0110-giac-2.js |
| clipLook | 7517 | 8 | — | 0110-giac-2.js |
| clipPaste | 7525 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7538 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7607 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7616 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7645 | 27 | — | 0110-giac-2.js |
| parseBlock | 7673 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7687 | 21 | — | 0110-giac-2.js |
| formPaste | 7708 | 28 | — | 0110-giac-2.js |
| splitTop | 7738 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7749 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7792 | 9 | — | 0110-giac-2.js |
| hasX | 7807 | 1 | — | 0110-giac-2.js |
| r6 | 7808 | 1 | — | 0110-giac-2.js |
| eqVars | 7809 | 4 | — | 0110-giac-2.js |
| formGraphable | 7813 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7833 | 12 | — | 0110-giac-2.js |
| around | 7845 | 1 | — | 0110-giac-2.js |
| pairText | 7847 | 1 | — | 0110-giac-2.js |
| formGraph | 7848 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7932 | 11 | — | 0120-giac-3.js |
| plotSystem | 7944 | 15 | — | 0120-giac-3.js |
| matrixRows | 7970 | 15 | — | 0120-giac-3.js |
| graphRoute | 7985 | 39 | — | 0120-giac-3.js |
| graphOf | 8024 | 23 | — | 0120-giac-3.js |
| graphLabel | 8048 | 2 | — | 0120-giac-3.js |
| plottable | 8055 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8064 | 1 | — | 0120-giac-3.js |
| beforeClose | 8066 | 4 | — | 0120-giac-3.js |
| selectBox | 8072 | 17 | — | 0120-giac-3.js |
| firstPart | 8091 | 1 | — | 0120-giac-3.js |
| referenceParts | 8105 | 1 | — | 0120-giac-3.js |
| referenceText | 8106 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8107 | 1 | — | 0120-giac-3.js |
| lineRefs | 8109 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8110 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8137 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8159 | 1 | — | 0120-giac-3.js |
| asValue | 8162 | 1 | — | 0120-giac-3.js |
| refsPut | 8164 | 23 | — | 0120-giac-3.js |
| putAns | 8193 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8204 | 1 | — | 0120-giac-3.js |
| isOwnName | 8215 | 1 | — | 0120-giac-3.js |
| ansApart | 8216 | 1 | — | 0120-giac-3.js |
| ansFixed | 8217 | 12 | — | 0120-giac-3.js |
| ansNot | 8229 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8243 | 1 | — | 0120-giac-3.js |
| hasConstant | 8276 | 4 | — | 0120-giac-3.js |
| rowValue | 8281 | 9 | — | 0120-giac-3.js |
| insertText | 8294 | 1 | — | 0120-giac-3.js |
| wrapValue | 8295 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8298 | 7 | — | 0120-giac-3.js |
| roundHowText | 8306 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8312 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8318 | 1 | — | 0120-giac-3.js |
| sureZeros | 8323 | 5 | — | 0120-giac-3.js |
| farFrom | 8329 | 8 | — | 0120-giac-3.js |
| halfUlp | 8338 | 1 | — | 0120-giac-3.js |
| keptValue | 8346 | 11 | — | 0120-giac-3.js |
| applyUnc | 8359 | 1 | — | 0120-giac-3.js |
| settlePM | 8364 | 1 | — | 0120-giac-3.js |
| settleUnc | 8369 | 24 | — | 0120-giac-3.js |
| pmRight | 8410 | 1 | — | 0120-giac-3.js |
| lossKind | 8411 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8426 | 1 | — | 0120-giac-3.js |
| lossFound | 8430 | 18 | — | 0120-giac-3.js |
| settleLoss | 8450 | 35 | — | 0120-giac-3.js |
| lossPreview | 8487 | 6 | — | 0120-giac-3.js |
| decParts | 8495 | 1 | — | 0120-giac-3.js |
| sigDigits | 8497 | 1 | — | 0120-giac-3.js |
| roundSig | 8499 | 1 | — | 0120-giac-3.js |
| decAgree | 8501 | 1 | — | 0120-giac-3.js |
| curPrecision | 8503 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8507 | 1 | — | 0120-giac-3.js |
| ansBack | 8523 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8541 | 1 | — | 0120-giac-3.js |
| bigGet | 8547 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8550 | 1 | — | 0120-giac-3.js |
| bigTried | 8551 | 1 | — | 0120-giac-3.js |
| hpGet | 8552 | 1 | — | 0120-giac-3.js |
| selUnc | 8556 | 5 | — | 0120-giac-3.js |
| lineUsable | 8562 | 1 | — | 0120-giac-3.js |
| refApprox | 8564 | 7 | — | 0120-giac-3.js |
| refineRefs | 8575 | 36 | — | 0120-giac-3.js |
| askExact | 8621 | 8 | — | 0120-giac-3.js |
| askValue | 8629 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8645 | 23 | — | 0120-giac-3.js |
| knowSure | 8670 | 26 | — | 0120-giac-3.js |
| sureRefs | 8697 | 6 | — | 0120-giac-3.js |
| lineAgain | 8708 | 1 | — | 0120-giac-3.js |
| ungrouped | 8709 | 1 | — | 0120-giac-3.js |
| bigExact | 8710 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8751 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8763 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8769 | 4 | — | 0120-giac-3.js |
| insertResult | 8774 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8813 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8822 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8824 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8830 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8831 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8839 | 1 | — | 0120-giac-3.js |
| renderHistory | 8847 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8886 | 4 | — | 0120-giac-3.js |
| drawOlder | 8890 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8905 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8909 | 12 | — | 0120-giac-3.js |
| historyItem | 8922 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8985 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9011 | 16 | — | 0120-giac-3.js |
| oneItems | 9034 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9035 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9036 | 11 | — | 0120-giac-3.js |
| oneLines | 9047 | 14 | — | 0120-giac-3.js |
| edgeFade | 9063 | 6 | — | 0120-giac-3.js |
| fadeSel | 9073 | 1 | — | 0120-giac-3.js |
| fadesIn | 9074 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9087 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9099 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9130 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9182 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9183 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9191 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9226 | 1 | — | 0120-giac-3.js |
| historyMenu | 9227 | 93 | — | 0120-giac-3.js |
| functionOfX | 9323 | 8 | — | 0120-giac-3.js |
| outerParens | 9332 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9351 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9410 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9420 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9430 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9443 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9448 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9460 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9462 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9475 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9478 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9498 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9504 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9505 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9512 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9542 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9543 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9547 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9565 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9683 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9731 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9922 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9984 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10019 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10040 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11154 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11168 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11171 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11177 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11178 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11199 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11200 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11212 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11222 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11284 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11324 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11457 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11499 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11506 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11507 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11519 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11520 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11521 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11522 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11528 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11554 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11568 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11575 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11591 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11660 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11702 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11711 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11720 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11729 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11739 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11755 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11763 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11769 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11785 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11790 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11802 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11803 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11805 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11808 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11814 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11827 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11828 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11830 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11837 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11855 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11866 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11871 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11892 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11902 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11912 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11919 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11927 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11928 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11977 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11981 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11991 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12040 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12058 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12059 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12060 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12061 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12064 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12069 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12076 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12079 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12092 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12094 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12105 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12113 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12141 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12143 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12157 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12173 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12207 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12221 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12228 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12229 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12241 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12246 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12408 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12418 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12436 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12445 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12466 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12472 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12493 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12499 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12509 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12524 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12556 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12561 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12600 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12630 | 4 | — | 0150-a-line-of-the.js |
| layers | 12634 | 17 | — | 0150-a-line-of-the.js |
| panel | 12653 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12698 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12773 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12781 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12798 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12849 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12879 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12906 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12911 | 14 | — | 0160-examples.js |
| runStarter | 12925 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12935 | 1 | — | 0160-examples.js |
| useExample | 13077 | 4 | — | 0160-examples.js |
| openExamples | 13081 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13117 | 8 | — | 0170-catalogs.js |
| readCatalog | 13132 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13187 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13195 | 7 | — | 0170-catalogs.js |
| catName | 13243 | 1 | — | 0170-catalogs.js |
| openCatalog | 13405 | 68 | — | 0170-catalogs.js |
| localName | 13478 | 8 | — | 0170-catalogs.js |
| catalogRow | 13486 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13526 | 6 | — | 0170-catalogs.js |
| argSep | 13534 | 1 | — | 0170-catalogs.js |
| syntaxText | 13535 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13546 | 4 | — | 0170-catalogs.js |
| useItem | 13550 | 5 | — | 0170-catalogs.js |
| unitText | 13593 | 5 | — | 0170-catalogs.js |
| loadSugData | 13598 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13605 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13633 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13649 | 15 | — | 0170-catalogs.js |
| unitsIn | 13666 | 14 | — | 0170-catalogs.js |
| unitNote | 13680 | 1 | — | 0170-catalogs.js |
| conversionChips | 13718 | 13 | — | 0170-catalogs.js |
| nameChips | 13733 | 40 | — | 0170-catalogs.js |
| unitCategory | 13774 | 4 | — | 0170-catalogs.js |
| showSuggest | 13778 | 11 | — | 0170-catalogs.js |
| applySuggest | 13790 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13817 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13859 | 62 | — | 0170-catalogs.js |
| argContext | 13927 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13945 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13982 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14014 | 1 | — | 0180-plot.js |
| topParts | 14016 | 12 | — | 0180-plot.js |
| topEquals | 14029 | 9 | — | 0180-plot.js |
| polarText | 14039 | 1 | — | 0180-plot.js |
| lineItems | 14041 | 28 | — | 0180-plot.js |
| equal2dKey | 14073 | 1 | — | 0180-plot.js |
| equal2dFor | 14074 | 9 | — | 0180-plot.js |
| plotItems | 14083 | 7 | — | 0180-plot.js |
| itemDefines | 14093 | 1 | — | 0180-plot.js |
| boxKind | 14108 | 1 | — | 0180-plot.js |
| tRange | 14110 | 1 | — | 0180-plot.js |
| sampleCurve | 14112 | 28 | — | 0180-plot.js |
| marchCells | 14142 | 48 | — | 0180-plot.js |
| gridAxis | 14190 | 1 | — | 0180-plot.js |
| computeImplicit | 14192 | 50 | — | 0180-plot.js |
| implicitWindow | 14243 | 8 | — | 0180-plot.js |
| shownExpr | 14254 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14266 | 1 | — | 0190-sliders.js |
| fkLetters | 14269 | 4 | — | 0190-sliders.js |
| sliderLetters | 14273 | 10 | — | 0190-sliders.js |
| withSliders | 14284 | 4 | — | 0190-sliders.js |
| sliderOf | 14291 | 9 | — | 0190-sliders.js |
| sliderSet | 14300 | 5 | — | 0190-sliders.js |
| sliderValues | 14305 | 5 | — | 0190-sliders.js |
| sliderShown | 14310 | 1 | — | 0190-sliders.js |
| sliderBox | 14313 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14441 | 22 | — | 0190-sliders.js |
| sliderGif | 14465 | 39 | — | 0190-sliders.js |
| frameWithBand | 14505 | 12 | — | 0190-sliders.js |
| closedCurve | 14519 | 6 | — | 0190-sliders.js |
| selfCrossings | 14531 | 35 | — | 0190-sliders.js |
| crossesItself | 14566 | 40 | — | 0190-sliders.js |
| polarCover | 14615 | 42 | — | 0190-sliders.js |
| overlapShare | 14657 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14697 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14728 | 1 | — | 0190-sliders.js |
| curveValue | 14729 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14750 | 23 | — | 0190-sliders.js |
| computeCurves | 14773 | 12 | — | 0190-sliders.js |
| curvesBox | 14786 | 8 | — | 0190-sliders.js |
| drawCurves | 14794 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14814 | 10 | — | 0190-sliders.js |
| openPlot | 14824 | 213 | — | 0190-sliders.js |
| openPlotWith | 15045 | 30 | — | 0190-sliders.js |
| askEngine | 15080 | 4 | — | 0190-sliders.js |
| askNumber | 15089 | 4 | — | 0190-sliders.js |
| askText | 15095 | 1 | — | 0190-sliders.js |
| withoutC | 15099 | 8 | — | 0190-sliders.js |
| applyPending | 15108 | 45 | — | 0190-sliders.js |
| compute | 15153 | 98 | — | 0190-sliders.js |
| autoView | 15251 | 50 | — | 0190-sliders.js |
| ctlRoom | 15302 | 4 | — | 0190-sliders.js |
| withoutRoom | 15307 | 5 | — | 0190-sliders.js |
| gifRoom | 15313 | 5 | — | 0190-sliders.js |
| niceStep | 15318 | 6 | — | 0190-sliders.js |
| fmt | 15325 | 7 | — | 0190-sliders.js |
| gridValues | 15334 | 8 | — | 0190-sliders.js |
| viewOk | 15343 | 4 | — | 0190-sliders.js |
| draw | 15347 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15458 | 27 | — | 0190-sliders.js |
| shortValue | 15487 | 10 | — | 0190-sliders.js |
| zoom | 15497 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15528 | 134 | — | 0190-sliders.js |
| showPoint | 15662 | 22 | — | 0190-sliders.js |
| setItems | 15685 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15717 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15765 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15766 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15771 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15787 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15791 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15792 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15807 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15836 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15850 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15875 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15937 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15942 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15943 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15945 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15949 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15961 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15975 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15981 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15990 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16016 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16034 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16058 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16070 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16079 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16082 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16084 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16092 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16112 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16135 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16143 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16145 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16159 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16187 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16193 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16208 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16216 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16218 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16238 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16261 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16267 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16274 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16296 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16327 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16333 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16343 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16375 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16395 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16397 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16407 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16425 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16433 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16440 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16457 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16469 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16482 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16484 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16489 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16495 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16496 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16498 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16499 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16506 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16516 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16524 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16576 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16597 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16602 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16610 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16625 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16657 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16726 | 65 | — | 0230-area.js |
| syncAreaBox | 16792 | 8 | — | 0230-area.js |
| setAreaOpen | 16802 | 11 | — | 0230-area.js |
| revToggled | 16815 | 11 | — | 0230-area.js |
| revFailed | 16834 | 6 | — | 0230-area.js |
| revLit | 16840 | 1 | — | 0230-area.js |
| revTo3d | 16841 | 25 | — | 0230-area.js |
| revHint | 16868 | 13 | — | 0230-area.js |
| revReady | 16883 | 7 | — | 0230-area.js |
| buildShapes | 16894 | 27 | — | 0230-area.js |
| buildShapes2d | 16921 | 1 | — | 0230-area.js |
| drawShape2d | 16924 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16936 | 23 | — | 0230-area.js |
| areaG | 16959 | 1 | — | 0230-area.js |
| areaTyped | 16963 | 1 | — | 0230-area.js |
| areaPairChanged | 16964 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17036 | 16 | — | 0230-area.js |
| findCrossings | 17056 | 44 | — | 0230-area.js |
| crossingsOver | 17103 | 12 | — | 0230-area.js |
| short | 17116 | 1 | — | 0230-area.js |
| splitRoots | 17118 | 8 | — | 0230-area.js |
| computeArea | 17129 | 12 | — | 0230-area.js |
| areaNotDrawn | 17142 | 10 | — | 0230-area.js |
| areaKey | 17153 | 4 | — | 0230-area.js |
| showAreaMode | 17157 | 7 | — | 0230-area.js |
| setAreaMode | 17164 | 11 | — | 0230-area.js |
| revealArea | 17176 | 9 | — | 0230-area.js |
| computeAreaOnly | 17186 | 95 | — | 0230-area.js |
| seriesY | 17283 | 11 | — | 0230-area.js |
| drawArea | 17294 | 88 | — | 0230-area.js |
| fmtK | 17383 | 5 | — | 0230-area.js |
| revState | 17389 | 4 | — | 0230-area.js |
| revUndoable | 17393 | 12 | — | 0230-area.js |
| revRestore | 17405 | 7 | — | 0230-area.js |
| revOpen | 17413 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17432 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17433 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17435 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17440 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17452 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17455 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17468 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17483 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17532 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17539 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17546 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17557 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17580 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17601 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17615 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17625 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17629 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17684 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17686 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17832 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17859 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17950 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18096 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18128 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18141 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18157 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18158 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18160 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18172 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18185 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18192 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18196 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18207 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18413 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18430 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18596 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18614 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18617 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18641 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18661 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18668 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18693 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18706 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18772 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18885 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18920 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18933 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18963 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18985 | 1 | — | 0260-volume.js |
| shapeTo3d | 18987 | 7 | — | 0260-volume.js |
| buildVolume3d | 18994 | 146 | — | 0260-volume.js |
| volumeAuto | 19142 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19154 | 7 | — | 0260-volume.js |
| drawSphere | 19163 | 26 | — | 0260-volume.js |
| clearVolume | 19190 | 8 | — | 0260-volume.js |
| setVolumeShade | 19200 | 15 | — | 0260-volume.js |
| solidNow | 19223 | 7 | — | 0260-volume.js |
| showSolidValues | 19230 | 17 | — | 0260-volume.js |
| solidRefresh | 19248 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19253 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19260 | 30 | — | 0260-volume.js |
| volumeSetup | 19291 | 10 | — | 0260-volume.js |
| realRegion | 19311 | 10 | — | 0260-volume.js |
| findRealRegion | 19321 | 58 | — | 0260-volume.js |
| signChanges | 19380 | 9 | — | 0260-volume.js |
| polar | 19389 | 1 | — | 0260-volume.js |
| regionExpr | 19392 | 6 | — | 0260-volume.js |
| regionNumeric | 19400 | 10 | — | 0260-volume.js |
| regionDigits | 19411 | 1 | — | 0260-volume.js |
| regionExact | 19417 | 1 | — | 0260-volume.js |
| regionIntegral | 19420 | 8 | — | 0260-volume.js |
| aboutValue | 19429 | 1 | — | 0260-volume.js |
| computeVolume | 19432 | 32 | — | 0260-volume.js |
| encOffer | 19467 | 9 | — | 0260-volume.js |
| computeSurface | 19478 | 71 | — | 0260-volume.js |
| encD | 19572 | 1 | — | 0260-volume.js |
| encGrid | 19574 | 5 | — | 0260-volume.js |
| encParts | 19580 | 22 | — | 0260-volume.js |
| encEdge | 19604 | 14 | — | 0260-volume.js |
| nearSimples | 19619 | 12 | — | 0260-volume.js |
| nearSimple | 19631 | 1 | — | 0260-volume.js |
| shiftSq | 19633 | 1 | — | 0260-volume.js |
| encValues | 19635 | 1 | — | 0260-volume.js |
| encRound | 19637 | 39 | — | 0260-volume.js |
| encRect | 19678 | 33 | — | 0260-volume.js |
| encSum | 19713 | 28 | — | 0260-volume.js |
| encNumeric | 19743 | 6 | — | 0260-volume.js |
| encText | 19750 | 12 | — | 0260-volume.js |
| encExpr | 19764 | 13 | — | 0260-volume.js |
| encIntegral | 19779 | 20 | — | 0260-volume.js |
| encRegion | 19802 | 34 | — | 0260-volume.js |
| computeEnclosed | 19837 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19927 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19928 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19941 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19953 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19974 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19976 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20076 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20149 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20166 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20166 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20168 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20176 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20191 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20199 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20205 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20240 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20250 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20262 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20346 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20352 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20361 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20440 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20442 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20451 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20476 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20507 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20573 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20593 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20606 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20617 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20618 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20624 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20685 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20686 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20687 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20724 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20738 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20739 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20745 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20769 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20778 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20813 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20820 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20823 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20830 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20848 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20855 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20883 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20889 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20890 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21080 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21093 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21143 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21151 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21167 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21201 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21219 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21220 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21227 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21233 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21245 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21250 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21265 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21284 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21305 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21355 | 10 | — | 0290-3d-plot-1.js |
| labText | 21366 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21369 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21370 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21381 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21396 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21401 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21420 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21435 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21464 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21466 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21468 | 1 | — | 0290-3d-plot-1.js |
| digits | 21470 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21480 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21484 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21491 | 29 | — | 0290-3d-plot-1.js |
| digText | 21521 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21530 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21532 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21534 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21538 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21550 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21630 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21639 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21655 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21662 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21835 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21862 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21891 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21912 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21924 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21937 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21950 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22008 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22011 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22040 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22118 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22149 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22190 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22235 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22242 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22248 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22257 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22262 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22268 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22269 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22270 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22274 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22275 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22276 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22284 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22336 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22360 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22417 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22447 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22480 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22504 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22511 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22570 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22577 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22788 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22807 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22850 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22853 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22854 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22856 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22860 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22866 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22981 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23030 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23050 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23185 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23198 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23255 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23376 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23541 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23584 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23785 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23806 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23808 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23819 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23838 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23869 | 1 | — | 0310-3d-plot-3.js |
| pp | 23871 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23874 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23881 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23891 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23898 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23936 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23976 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23984 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23991 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24021 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24023 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24030 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24047 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24061 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24136 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24251 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24321 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24350 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24403 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24428 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24487 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24499 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24751 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24755 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25542 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25555 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25576 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25607 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25827 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25828 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25830 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25839 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25840 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25842 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25845 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25846 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25852 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25863 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25864 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25877 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25910 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25924 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25944 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25967 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25991 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26011 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26028 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26033 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26039 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26053 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26054 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26071 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26097 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26111 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26135 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26148 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26175 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26718 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26724 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26728 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26729 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26730 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26736 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26755 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26813 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26817 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26823 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26831 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26844 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27049 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27106 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27109 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27112 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27113 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27114 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27140 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27147 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27159 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27168 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27188 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27211 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27217 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27221 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27240 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27278 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27322 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27356 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27358 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27359 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27365 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27367 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27379 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27392 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27404 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27415 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27434 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27447 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27469 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27476 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27488 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27493 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27538 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27566 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27581 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27629 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27877 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27902 | 14 | — | 0380-user-definitions.js |
| noteNames | 27917 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27936 | 8 | — | 0380-user-definitions.js |
| noArgument | 27945 | 1 | — | 0380-user-definitions.js |
| savedForm | 27947 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27952 | 30 | — | 0380-user-definitions.js |
| renameDef | 27986 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27997 | 5 | — | 0380-user-definitions.js |
| defsNow | 28035 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28041 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28057 | 1 | — | 0380-user-definitions.js |
| openDefs | 28058 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28213 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28221 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28240 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28268 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28278 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28279 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28288 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28299 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28309 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28353 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28374 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28386 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28399 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28412 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28413 | 28 | — | 0400-history-search-selection.js |
| selKey | 28446 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28447 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28471 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28496 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28504 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28533 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28541 | 12 | — | 0400-history-search-selection.js |
| selMore | 28553 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28626 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28631 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28643 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28644 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28660 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28669 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28699 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28713 | 7 | — | 0410-memory-keys.js |
| showMemory | 28720 | 11 | — | 0410-memory-keys.js |
| memOp | 28737 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28756 | 1 | — | 0410-memory-keys.js |
| memRecall | 28765 | 3 | — | 0410-memory-keys.js |
| memAdd | 28770 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28840 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28854 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28871 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28876 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28893 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28903 | 5 | — | 0420-what-is-new.js |
| CARDS | 28910 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28918 | 5 | — | 0420-what-is-new.js |
| closeNews | 28925 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28926 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28970 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28993 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28994 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28997 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29008 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29010 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29038 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29044 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29052 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29057 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29066 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29116 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29118 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29134 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29144 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29154 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29162 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29164 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29185 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29207 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29225 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29234 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29251 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29254 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29260 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29269 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29279 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29290 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29315 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29319 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29326 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29347 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29348 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29362 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29368 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29374 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29389 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29493 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29500 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29528 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29534 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29543 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29550 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29557 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29563 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29568 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29573 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29574 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29575 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29584 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29589 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29600 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29607 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29631 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29634 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29651 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29682 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29692 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29697 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29700 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29703 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29707 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29718 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29737 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29959 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29976 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29978 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29986 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29990 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29997 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30006 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30013 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30020 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30043 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30044 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30048 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30060 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30074 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30136 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30169 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30256 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30269 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30306 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30308 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30310 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30313 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30320 | 1 | — | 0440-everyday-calculations.js |
| grown | 30323 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30325 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30404 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30406 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30445 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30457 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30457 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30461 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30464 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30468 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30468 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30470 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30471 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30472 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30474 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30476 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30489 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30493 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30494 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30498 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30557 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30567 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30577 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30675 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30749 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30798 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30875 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30919 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30929 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30989 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30996 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30998 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31019 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31022 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31025 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31026 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31072 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31087 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31091 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31097 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31103 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31150 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31166 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31168 | 5 | — | 0460-statistics-1.js |
| statNum | 31174 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31189 | 5 | — | 0460-statistics-1.js |
| statVal | 31198 | 4 | — | 0460-statistics-1.js |
| statPlain | 31210 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31221 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31233 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31245 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31258 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31265 | 4 | — | 0460-statistics-1.js |
| statMedian | 31275 | 1 | — | 0460-statistics-1.js |
| statSum | 31279 | 5 | — | 0460-statistics-1.js |
| statOne | 31285 | 17 | — | 0460-statistics-1.js |
| allSame | 31305 | 1 | — | 0460-statistics-1.js |
| statLine | 31308 | 17 | — | 0460-statistics-1.js |
| statR2 | 31327 | 10 | — | 0460-statistics-1.js |
| statModels | 31338 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31455 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31469 | 1 | — | 0460-statistics-1.js |
| notePut | 31470 | 1 | — | 0460-statistics-1.js |
| noteSum | 31471 | 1 | — | 0460-statistics-1.js |
| cellPut | 31474 | 1 | — | 0460-statistics-1.js |
| cellSum | 31475 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31476 | 21 | — | 0460-statistics-1.js |
| slipKey | 31525 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31527 | 155 | — | 0460-statistics-1.js |
| importDecode | 31699 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31717 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31738 | 7 | — | 0460-statistics-1.js |
| importParse | 31746 | 33 | — | 0460-statistics-1.js |
| importFailText | 31779 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31793 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31808 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31884 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31908 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31914 | 2 | — | 0460-statistics-1.js |
| noteWord | 31918 | 1 | — | 0460-statistics-1.js |
| noteUses | 31920 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31934 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32624 | 9 | — | 0470-statistics-2.js |
| DISTS | 32634 | 7 | — | 0470-statistics-2.js |
| distCheck | 32643 | 7 | — | 0470-statistics-2.js |
| distPdf | 32651 | 14 | — | 0470-statistics-2.js |
| distMoments | 32686 | 7 | — | 0470-statistics-2.js |
| distRange | 32693 | 8 | — | 0470-statistics-2.js |
| distExpr | 32707 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32722 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32742 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32785 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32813 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32829 | 8 | — | 0470-statistics-2.js |
| tickNum | 32837 | 1 | — | 0470-statistics-2.js |
| binStep | 32841 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32852 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32854 | 1 | — | 0470-statistics-2.js |
| statsNow | 32860 | 1 | — | 0470-statistics-2.js |
| statsWith | 32867 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32879 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32902 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32916 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33670 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33676 | 5 | — | 0470-statistics-2.js |
| unitKind | 33691 | 1 | — | 0470-statistics-2.js |
| convUnits | 33694 | 1 | — | 0470-statistics-2.js |
| unitShort | 33696 | 1 | — | 0470-statistics-2.js |
| unitName | 33698 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33700 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33701 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33703 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33705 | 4 | — | 0470-statistics-2.js |
| plainText | 33715 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33717 | 6 | — | 0470-statistics-2.js |
| currencySign | 33724 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33731 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33733 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33736 | 1 | — | 0470-statistics-2.js |
| unitParts | 33738 | 12 | — | 0470-statistics-2.js |
| unitWords | 33751 | 1 | — | 0470-statistics-2.js |
| unitFind | 33753 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33775 | 33 | — | 0470-statistics-2.js |
| openConverter | 33810 | 5 | — | 0470-statistics-2.js |
| convertPane | 33822 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33829 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34293 | 1 | — | 0480-tools-1.js |
| toolMatches | 34294 | 6 | — | 0480-tools-1.js |
| toolTexts | 34305 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34318 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34327 | 4 | — | 0480-tools-1.js |
| toolMoment | 34336 | 1 | — | 0480-tools-1.js |
| toolCopy | 34337 | 1 | — | 0480-tools-1.js |
| toolKeep | 34338 | 1 | — | 0480-tools-1.js |
| toolMemo | 34340 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34341 | 1 | — | 0480-tools-1.js |
| itApi | 34342 | 8 | — | 0480-tools-1.js |
| loadCAD | 34351 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34357 | 4 | — | 0480-tools-1.js |
| cadApi | 34361 | 12 | — | 0480-tools-1.js |
| openCAD | 34373 | 4 | — | 0480-tools-1.js |
| pickCad | 34379 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34404 | 8 | — | 0480-tools-1.js |
| cadArrived | 34412 | 26 | — | 0480-tools-1.js |
| loadAR | 34439 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34442 | 4 | — | 0480-tools-1.js |
| arApi | 34448 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34455 | 3 | — | 0480-tools-1.js |
| loadTech | 34461 | 4 | — | 0480-tools-1.js |
| jsonOf | 34465 | 1 | — | 0480-tools-1.js |
| techApi | 34466 | 23 | — | 0480-tools-1.js |
| openTech | 34489 | 3 | — | 0480-tools-1.js |
| openToolLine | 34493 | 1 | — | 0480-tools-1.js |
| itKindOf | 34498 | 17 | — | 0480-tools-1.js |
| itWork | 34515 | 4 | — | 0480-tools-1.js |
| itPreview | 34520 | 8 | — | 0480-tools-1.js |
| itCommit | 34529 | 13 | — | 0480-tools-1.js |
| updateItBand | 34545 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34561 | 3 | — | 0480-tools-1.js |
| useTool | 34564 | 11 | — | 0480-tools-1.js |
| toolRow | 34575 | 5 | — | 0480-tools-1.js |
| openTools | 34580 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34646 | 2 | — | 0480-tools-1.js |
| PV | 34649 | 23 | — | 0480-tools-1.js |
| PHYS | 34674 | 146 | — | 0480-tools-1.js |
| sigDigits | 34821 | 8 | — | 0480-tools-1.js |
| sigRound | 34833 | 17 | — | 0480-tools-1.js |
| unitShow | 34851 | 1 | — | 0480-tools-1.js |
| supNum | 34852 | 1 | — | 0480-tools-1.js |
| unitDim | 34855 | 8 | — | 0480-tools-1.js |
| closedExpr | 34866 | 1 | — | 0480-tools-1.js |
| physValue | 34867 | 16 | — | 0480-tools-1.js |
| physParse | 34884 | 6 | — | 0480-tools-1.js |
| physAsk | 34903 | 1 | — | 0480-tools-1.js |
| physGate | 34905 | 21 | — | 0480-tools-1.js |
| physSolve | 34926 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34978 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35175 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35176 | 1 | — | 0480-tools-1.js |
| prRng | 35179 | 5 | — | 0480-tools-1.js |
| prGcd | 35184 | 1 | — | 0480-tools-1.js |
| prQ | 35185 | 1 | — | 0480-tools-1.js |
| prQtext | 35186 | 1 | — | 0480-tools-1.js |
| prPoly | 35189 | 9 | — | 0480-tools-1.js |
| prMake | 35199 | 75 | — | 0480-tools-1.js |
| prSteps | 35275 | 1 | — | 0480-tools-1.js |
| prAsk | 35276 | 6 | — | 0480-tools-1.js |
| prAnswer | 35283 | 8 | — | 0480-tools-1.js |
| prParts | 35292 | 7 | — | 0480-tools-1.js |
| prJudge | 35300 | 23 | — | 0480-tools-1.js |
| prHint | 35324 | 11 | — | 0480-tools-1.js |
| prRedo | 35335 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35336 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35337 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35341 | 2 | — | 0480-tools-1.js |
| prIsIT | 35343 | 1 | — | 0480-tools-1.js |
| prSub | 35344 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35345 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35346 | 76 | — | 0480-tools-1.js |
| prAskIT | 35422 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35448 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35460 | 18 | — | 0480-tools-1.js |
| prHintIT | 35479 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35507 | 32 | — | 0480-tools-1.js |
| itGoName | 35655 | 6 | — | 0490-tools-2.js |
| itGo | 35661 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35666 | 23 | — | 0490-tools-2.js |
| openITIndex | 35689 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35703 | 13 | — | 0490-tools-2.js |
| prPrint | 35716 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35726 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35836 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35920 | 1 | — | 0490-tools-2.js |
| cardOf | 35929 | 1 | — | 0490-tools-2.js |
| levelName | 35930 | 1 | — | 0490-tools-2.js |
| openLearn | 35931 | 30 | — | 0490-tools-2.js |
| cardGraph | 35962 | 37 | — | 0490-tools-2.js |
| cardExample | 36003 | 18 | — | 0490-tools-2.js |
| cardSection | 36021 | 1 | — | 0490-tools-2.js |
| symLearned | 36038 | 1 | — | 0490-tools-2.js |
| symDictInto | 36039 | 25 | — | 0490-tools-2.js |
| symExample | 36068 | 7 | — | 0490-tools-2.js |
| symSlider | 36076 | 28 | — | 0490-tools-2.js |
| openSymCard | 36105 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36132 | 33 | — | 0490-tools-2.js |
| openCard | 36166 | 34 | — | 0490-tools-2.js |
| autoArgs | 36201 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36202 | 27 | — | 0490-tools-2.js |
| keyWhere | 36233 | 8 | — | 0490-tools-2.js |
| howShown | 36241 | 1 | — | 0490-tools-2.js |
| howGo | 36242 | 1 | — | 0490-tools-2.js |
| howRow | 36243 | 9 | — | 0490-tools-2.js |
| cardForLine | 36253 | 24 | — | 0490-tools-2.js |
| cardKeys | 36278 | 1 | — | 0490-tools-2.js |
| cardHow | 36283 | 7 | — | 0490-tools-2.js |
| lsE | 36291 | 1 | — | 0490-tools-2.js |
| lsS | 36292 | 1 | — | 0490-tools-2.js |
| ownText | 36294 | 1 | — | 0490-tools-2.js |
| lessonFill | 36305 | 10 | — | 0490-tools-2.js |
| prHow | 36317 | 1 | — | 0490-tools-2.js |
| unitSheet | 36320 | 10 | — | 0490-tools-2.js |
| newestLine | 36333 | 1 | — | 0490-tools-2.js |
| openToolId | 36334 | 1 | — | 0490-tools-2.js |
| open3dTry | 36335 | 7 | — | 0490-tools-2.js |
| needLine | 36342 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36343 | 36 | — | 0490-tools-2.js |
| openAppCard | 36379 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36398 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36403 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36411 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36423 | 8 | — | 0500-lists.js |
| openLists | 36431 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36455 | 2 | — | 0510-result-actions.js |
| copyActs | 36457 | 1 | — | 0510-result-actions.js |
| valueSheet | 36458 | 6 | — | 0510-result-actions.js |
| resultSheet | 36472 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36485 | 7 | — | 0510-result-actions.js |
| keepResult | 36500 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36510 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36686 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36894 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36936 | 1 | — | 0520-settings.js |
| updateChips | 36937 | 12 | — | 0520-settings.js |
| fitBar | 36957 | 6 | — | 0520-settings.js |
| fitEntry | 36982 | 27 | — | 0520-settings.js |
| fieldInSight | 37011 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37021 | 10 | — | 0520-settings.js |
| precisionOther | 37032 | 6 | — | 0520-settings.js |
| cycle | 37038 | 7 | — | 0520-settings.js |
| quickNow | 37049 | 1 | — | 0520-settings.js |
| quickSheet | 37050 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37072 | 6 | — | 0520-settings.js |
| saveSettings | 37083 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37101 | 5 | — | 0530-about.js |
| shareApp | 37107 | 6 | — | 0530-about.js |
| sendFeedback | 37115 | 9 | — | 0530-about.js |
| openAbout | 37124 | 51 | — | 0530-about.js |
| loadLicenses | 37176 | 10 | — | 0530-about.js |
| openLicenses | 37186 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37215 | 1 | — | 0540-pro.js |
| proPrompt | 37221 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37258 | 5 | — | 0540-pro.js |
| openTerms | 37266 | 1 | — | 0540-pro.js |
| cautionLine | 37272 | 4 | — | 0540-pro.js |
| joinSentences | 37277 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37282 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37294 | 1 | — | 0540-pro.js |
| PRO_LINE | 37296 | 24 | — | 0540-pro.js |
| PRO_INFO | 37321 | 32 | — | 0540-pro.js |
| proFeatures | 37357 | 7 | — | 0540-pro.js |
| proIco | 37387 | 6 | — | 0540-pro.js |
| freeFeatures | 37394 | 6 | — | 0540-pro.js |
| openPro | 37400 | 7 | — | 0540-pro.js |
| proStrip | 37411 | 18 | — | 0540-pro.js |
| fillPro | 37429 | 78 | — | 0540-pro.js |
| buyPro | 37507 | 4 | — | 0540-pro.js |
| restorePro | 37511 | 5 | — | 0540-pro.js |
| proChanged | 37517 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37533 | 30 | — | 0550-export.js |
| plainNumber | 37568 | 4 | — | 0550-export.js |
| clearHistImport | 37580 | 4 | histImport | 0550-export.js |
| importHistory | 37584 | 6 | histImport | 0550-export.js |
| csvContext | 37605 | 6 | — | 0550-export.js |
| readContext | 37611 | 13 | — | 0550-export.js |
| mapSnapshot | 37624 | 1 | — | 0550-export.js |
| fitFormOk | 37629 | 1 | — | 0550-export.js |
| histArith | 37630 | 1 | — | 0550-export.js |
| histValueOk | 37631 | 1 | — | 0550-export.js |
| saysExact | 37634 | 1 | — | 0550-export.js |
| keptValueOk | 37635 | 1 | — | 0550-export.js |
| histDec | 37643 | 1 | — | 0550-export.js |
| histKindCell | 37651 | 1 | — | 0550-export.js |
| histValueCell | 37659 | 1 | — | 0550-export.js |
| histSolFits | 37662 | 9 | — | 0550-export.js |
| histValueFits | 37674 | 21 | — | 0550-export.js |
| histToolFromFile | 37699 | 15 | — | 0550-export.js |
| exprForm | 37718 | 1 | — | 0550-export.js |
| histKeyExpr | 37719 | 1 | — | 0550-export.js |
| histFromComma | 37721 | 7 | — | 0550-export.js |
| histFromFile | 37732 | 6 | — | 0550-export.js |
| histExprFromFile | 37741 | 4 | — | 0550-export.js |
| histMinute | 37747 | 1 | — | 0550-export.js |
| histFileSame | 37760 | 23 | — | 0550-export.js |
| histAnswerKey | 37786 | 6 | — | 0550-export.js |
| histSameLine | 37795 | 2 | — | 0550-export.js |
| renumberRead | 37801 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37816 | 6 | — | 0550-export.js |
| parseHistoryFile | 37823 | 98 | — | 0550-export.js |
| histCsvKey | 37946 | 1 | — | 0550-export.js |
| readHistoryFile | 37955 | 85 | histPinned | 0550-export.js |
| historyFileText | 38044 | 1 | — | 0550-export.js |
| exportHistory | 38047 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38071 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38076 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38084 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38094 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38100 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38109 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38127 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38157 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38180 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38192 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38203 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38241 | 7 | — | 0570-back-pause.js |
| resetKeys | 38252 | 5 | — | 0570-back-pause.js |
| resetSheet | 38257 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38282 | 12 | — | 0570-back-pause.js |
| undoReady | 38296 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38300 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38302 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38305 | 7 | — | 0570-back-pause.js |
| resetAll | 38312 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38342 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38351 | 23 | — | 0570-back-pause.js |
| defsOf | 38374 | 1 | — | 0570-back-pause.js |
| namesGone | 38376 | 10 | — | 0570-back-pause.js |
| putBackLater | 38389 | 7 | — | 0570-back-pause.js |
| lostSheet | 38398 | 10 | — | 0570-back-pause.js |
| resetUndo | 38408 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38469 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38478 | 4 | — | 0570-back-pause.js |
| plainObj | 38482 | 1 | — | 0570-back-pause.js |
| keptInner | 38484 | 1 | — | 0570-back-pause.js |
| nameOk | 38486 | 1 | — | 0570-back-pause.js |
| textOk | 38487 | 1 | — | 0570-back-pause.js |
| defVarOk | 38488 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38489 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38492 | 2 | — | 0570-back-pause.js |
| backupValue | 38495 | 57 | — | 0570-back-pause.js |
| backupCheck | 38555 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38604 | 4 | — | 0570-back-pause.js |
| utf8Size | 38629 | 10 | — | 0570-back-pause.js |
| megabytes | 38639 | 1 | — | 0570-back-pause.js |
| groupedInt | 38640 | 1 | — | 0570-back-pause.js |
| backupOver | 38642 | 35 | — | 0570-back-pause.js |
| backupData | 38678 | 24 | — | 0570-back-pause.js |
| backupExport | 38702 | 31 | — | 0570-back-pause.js |
| backupSaved | 38734 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38748 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38766 | 13 | — | 0570-back-pause.js |
| backupArrived | 38780 | 7 | — | 0570-back-pause.js |
| backupSheet | 38788 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38818 | 1 | — | 0570-back-pause.js |
| defineEach | 38820 | 13 | — | 0570-back-pause.js |
| backupApply | 38833 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38884 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38885 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38918 | 3 | — | 0580-boot.js |
| activeSkin | 38921 | 1 | — | 0580-boot.js |
| skinFace | 38923 | 6 | — | 0580-boot.js |
| openSettingAt | 38930 | 8 | — | 0580-boot.js |
| openThemes | 38939 | 5 | — | 0580-boot.js |
| closeSkinTip | 38949 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38950 | 21 | skinTip | 0580-boot.js |
| tellBars | 38974 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38984 | 7 | — | 0580-boot.js |
| addKeyHint | 38992 | 4 | — | 0580-boot.js |
| syncKeyHints | 38996 | 6 | — | 0580-boot.js |
| fitKeyHints | 39004 | 13 | — | 0580-boot.js |
| applyTheme | 39018 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39049 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39074 | 19 | — | 0580-boot.js |
| chooseLanguage | 39096 | 5 | — | 0580-boot.js |
| langAutoLabel | 39102 | 5 | — | 0580-boot.js |
| langAutoNote | 39107 | 1 | — | 0580-boot.js |
| setLanguage | 39108 | 25 | — | 0580-boot.js |
| boot | 39157 | 29 | — | 0580-boot.js |
| startupMark | 39191 | 8 | — | 0580-boot.js |
| startEngine | 39199 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
