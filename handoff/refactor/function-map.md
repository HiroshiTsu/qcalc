# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,256、ページの関数の一番上の関数 1,803、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24749 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32910 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31928 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26169 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5752 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33823 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24493 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27623 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29731 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14818 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36680 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18201 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26838 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23578 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9725 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20884 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34972 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22571 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21656 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18424 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12240 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23370 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31521 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28052 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18988 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34668 | 146 | tools | 0480-tools-1.js |
| revShells | 17680 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17944 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5055 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15522 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12410 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1887 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2882 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1709 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11467 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1894 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2387 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28233 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8840 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2849 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28346 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31800 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1891 | 57 | 2 | keepLine, releaseKept |
| histSel | 1869 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1896 | 8 | 2 | liveCell, liveCellOff |
| page | 2178 | 8 | 2 | setPage, settingsChanged |
| sugData | 13560 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1871 | 5 | 2 | memAdd, memOp |
| backupTip | 38877 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1869 | 4 | 2 | closeNews, showNews |
| fromBand | 1897 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5674 | 4 | 2 | commit, commitWork |
| stopping | 5674 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38942 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1869 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1896 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1967 | 2 | 2 | autoFold, foldKeys |
| refitT | 865 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 949 | 1 | 2 | openSettings, saveSettings |
| livePending | 1895 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3602 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5674 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12899 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13560 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37571 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38185 | 1 | 2 | fileSaved, saveText |
| S | 914 | 81 | 1 | openSettings |
| NF | 981 | 46 | 1 | applyNumFmt |
| commaMode | 981 | 30 | 1 | applyNumFmt |
| engineReady | 3602 | 11 | 1 | startEngine |
| ansNos | 1727 | 10 | 1 | setAnsNos |
| PRO | 1267 | 6 | 1 | proChanged |
| dualKeys | 2387 | 6 | 1 | applyDualKeys |
| keysFolded | 2431 | 6 | 1 | foldKeys |
| rpnKeys | 2342 | 5 | 1 | buildKeypad |
| histTouching | 1910 | 4 | 1 | histTouchEnd |
| digitsSeen | 29147 | 4 | 1 | digitsMark |
| histReveal | 1900 | 3 | 1 | revealHistLine |
| pinch | 2027 | 3 | 1 | bindPinch |
| engineName | 37085 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1895 | 2 | 1 | showPreview |
| progEl | 2559 | 2 | 1 | progBand |
| rpnEl | 2759 | 2 | 1 | rpnPaint |
| previewTimer | 3602 | 2 | 1 | exprChanged |
| busyTimer | 5674 | 2 | 1 | commitWork |
| flashTimer | 6045 | 2 | 1 | flashRecorded |
| iRad | 15933 | 2 | 1 | computeCurveSolid |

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
| stickEnd | 1921 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1927 | 1 | — | 0080-elements-1.js |
| histUser | 1928 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1929 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1955 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1970 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1981 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2003 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2009 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2028 | 1 | — | 0080-elements-1.js |
| pinchApply | 2031 | 9 | — | 0080-elements-1.js |
| freezeLong | 2044 | 9 | — | 0080-elements-1.js |
| thawLong | 2053 | 1 | — | 0080-elements-1.js |
| bindPinch | 2054 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2164 | 1 | — | 0080-elements-1.js |
| makeKey | 2203 | 46 | — | 0080-elements-1.js |
| bindPress | 2252 | 25 | — | 0080-elements-1.js |
| openVarPop | 2280 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2292 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2298 | 1 | — | 0080-elements-1.js |
| symPage | 2302 | 23 | — | 0080-elements-1.js |
| symFields | 2326 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2343 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2389 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2412 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2413 | 12 | — | 0080-elements-1.js |
| foldKeys | 2432 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2448 | 35 | — | 0080-elements-1.js |
| setPage | 2483 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2496 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2509 | 9 | — | 0080-elements-1.js |
| progOn | 2529 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2530 | 4 | — | 0080-elements-1.js |
| progType | 2535 | 7 | — | 0080-elements-1.js |
| progInt | 2543 | 5 | — | 0080-elements-1.js |
| progParts | 2548 | 11 | — | 0080-elements-1.js |
| progBand | 2560 | 10 | progEl | 0080-elements-1.js |
| progSave | 2570 | 1 | — | 0080-elements-1.js |
| rpnClean | 2586 | 10 | — | 0080-elements-1.js |
| rpnItem | 2597 | 8 | — | 0080-elements-1.js |
| rpnLine | 2606 | 1 | — | 0080-elements-1.js |
| rpnFill | 2608 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2615 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2622 | 1 | — | 0080-elements-1.js |
| rpnSave | 2624 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2625 | 1 | — | 0080-elements-1.js |
| rpnKey | 2629 | 7 | — | 0080-elements-1.js |
| rpnArg | 2639 | 14 | — | 0080-elements-1.js |
| rpnWork | 2656 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2666 | 1 | — | 0080-elements-1.js |
| rpnTake | 2667 | 16 | — | 0080-elements-1.js |
| rpnOp | 2683 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2708 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2719 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2730 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2736 | 7 | — | 0080-elements-1.js |
| rpnShown | 2747 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2760 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2789 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2792 | 6 | — | 0080-elements-1.js |
| progRefresh | 2799 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2804 | 37 | — | 0080-elements-1.js |
| offerUndo | 2850 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2855 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2873 | 6 | — | 0080-elements-1.js |
| nfOpts | 2883 | 1 | — | 0080-elements-1.js |
| tgt | 2887 | 1 | — | 0080-elements-1.js |
| boxed | 2887 | 1 | — | 0080-elements-1.js |
| targetChanged | 2890 | 1 | — | 0080-elements-1.js |
| boxSelected | 2892 | 1 | — | 0080-elements-1.js |
| stepOver | 2894 | 1 | — | 0080-elements-1.js |
| insert | 2895 | 34 | — | 0080-elements-1.js |
| naturalKey | 2934 | 17 | — | 0080-elements-1.js |
| naturalMove | 2953 | 11 | — | 0080-elements-1.js |
| mlOn | 2972 | 1 | — | 0080-elements-1.js |
| mlSetup | 2983 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3014 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3016 | 1 | — | 0080-elements-1.js |
| mlFromField | 3020 | 22 | — | 0080-elements-1.js |
| mlPlain | 3042 | 5 | — | 0080-elements-1.js |
| mlChanged | 3049 | 9 | — | 0080-elements-1.js |
| mlText | 3058 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3059 | 2 | — | 0080-elements-1.js |
| mlWords | 3062 | 5 | — | 0080-elements-1.js |
| mlInsert | 3068 | 14 | — | 0080-elements-1.js |
| mlAction | 3083 | 8 | — | 0080-elements-1.js |
| action | 3091 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3181 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3300 | 14 | — | 0080-elements-1.js |
| autosize | 3314 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3336 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3343 | 15 | — | 0080-elements-1.js |
| revealX | 3358 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3381 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3416 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3417 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3453 | 1 | — | 0086-key-modes.js |
| kmParen | 3455 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3461 | 5 | — | 0086-key-modes.js |
| kmBuild | 3466 | 12 | — | 0086-key-modes.js |
| firstModes | 3479 | 5 | — | 0086-key-modes.js |
| kmTitle | 3484 | 1 | — | 0086-key-modes.js |
| kmChoose | 3485 | 5 | — | 0086-key-modes.js |
| kmSet | 3490 | 4 | — | 0086-key-modes.js |
| kmSync | 3495 | 23 | — | 0086-key-modes.js |
| kmLeave | 3519 | 1 | — | 0086-key-modes.js |
| focusExpr | 3520 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3534 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3553 | 9 | — | 0090-elements-2.js |
| givenExpr | 3569 | 23 | — | 0090-elements-2.js |
| normalizeField | 3592 | 7 | — | 0090-elements-2.js |
| noteField | 3609 | 9 | — | 0090-elements-2.js |
| stepField | 3618 | 13 | — | 0090-elements-2.js |
| syncTyping | 3633 | 1 | — | 0090-elements-2.js |
| exprChanged | 3634 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3655 | 1 | — | 0090-elements-2.js |
| asRead | 3656 | 1 | — | 0090-elements-2.js |
| treeProblem | 3658 | 23 | — | 0090-elements-2.js |
| isOpen | 3682 | 1 | — | 0090-elements-2.js |
| updateMathView | 3686 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3719 | 9 | — | 0090-elements-2.js |
| mathMarks | 3731 | 9 | — | 0090-elements-2.js |
| naturalSource | 3746 | 8 | — | 0090-elements-2.js |
| revealAt | 3754 | 10 | — | 0090-elements-2.js |
| revealIn | 3765 | 5 | — | 0090-elements-2.js |
| inputNotes | 3816 | 72 | — | 0090-elements-2.js |
| withNotes | 3890 | 10 | — | 0090-elements-2.js |
| previewFor | 3902 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3927 | 9 | — | 0090-elements-2.js |
| previewRefs | 3939 | 9 | — | 0090-elements-2.js |
| stopPreview | 3950 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3951 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3990 | 17 | — | 0090-elements-2.js |
| resultOf | 4009 | 1 | — | 0090-elements-2.js |
| shownText | 4010 | 6 | — | 0090-elements-2.js |
| displayResult | 4016 | 7 | — | 0090-elements-2.js |
| typedAgain | 4027 | 5 | — | 0090-elements-2.js |
| copyResultText | 4032 | 5 | — | 0090-elements-2.js |
| latexOf | 4040 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4074 | 20 | — | 0090-elements-2.js |
| ungroupText | 4096 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4102 | 4 | — | 0090-elements-2.js |
| resultText | 4106 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4117 | 40 | — | 0090-elements-2.js |
| supText | 4170 | 1 | — | 0090-elements-2.js |
| topApprox | 4172 | 13 | — | 0090-elements-2.js |
| answerWords | 4188 | 6 | — | 0090-elements-2.js |
| resultLines | 4195 | 7 | — | 0090-elements-2.js |
| hasUnits | 4203 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4209 | 7 | — | 0090-elements-2.js |
| numberNodes | 4219 | 41 | — | 0090-elements-2.js |
| plainInto | 4261 | 14 | — | 0090-elements-2.js |
| groupText | 4281 | 14 | — | 0090-elements-2.js |
| mathWords | 4299 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4363 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4394 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4431 | 7 | — | 0090-elements-2.js |
| showResult | 4438 | 20 | — | 0090-elements-2.js |
| showReply | 4458 | 1 | — | 0090-elements-2.js |
| fitLines | 4461 | 34 | — | 0090-elements-2.js |
| isMathWord | 4498 | 1 | — | 0090-elements-2.js |
| mathResult | 4501 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4712 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4713 | 6 | — | 0090-elements-2.js |
| argName | 4799 | 8 | — | 0090-elements-2.js |
| argNames | 4807 | 1 | — | 0090-elements-2.js |
| kindText | 4808 | 7 | — | 0090-elements-2.js |
| localMessage | 4817 | 16 | — | 0090-elements-2.js |
| sayable | 4841 | 1 | — | 0090-elements-2.js |
| POLE | 4842 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4843 | 1 | — | 0090-elements-2.js |
| typedCall | 4845 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4849 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4860 | 1 | — | 0100-giac-1.js |
| casKind | 4864 | 4 | — | 0100-giac-1.js |
| lateReply | 4868 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4870 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4883 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4884 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4894 | 7 | — | 0100-giac-1.js |
| casHint | 4902 | 13 | — | 0100-giac-1.js |
| casLoad | 4918 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4922 | 9 | — | 0100-giac-1.js |
| casFailText | 4933 | 1 | — | 0100-giac-1.js |
| casPlain | 4940 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4941 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4946 | 6 | — | 0100-giac-1.js |
| casChecks | 4955 | 1 | — | 0100-giac-1.js |
| casSame | 4956 | 1 | — | 0100-giac-1.js |
| casClose | 4956 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4957 | 1 | — | 0100-giac-1.js |
| casCheck | 4957 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4964 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4994 | 21 | — | 0100-giac-1.js |
| casAngled | 5020 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5026 | 16 | — | 0100-giac-1.js |
| casSigned | 5045 | 9 | — | 0100-giac-1.js |
| casTry | 5055 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5203 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5226 | 64 | — | 0100-giac-1.js |
| whyNone | 5291 | 6 | — | 0100-giac-1.js |
| topArgs | 5298 | 10 | — | 0100-giac-1.js |
| orderNote | 5310 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5313 | 1 | — | 0100-giac-1.js |
| engineForm | 5314 | 1 | — | 0100-giac-1.js |
| exactAgain | 5325 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5336 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5374 | 15 | — | 0100-giac-1.js |
| quantityName | 5389 | 1 | — | 0100-giac-1.js |
| dimText | 5391 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5403 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5413 | 11 | — | 0100-giac-1.js |
| targetOf | 5425 | 19 | — | 0100-giac-1.js |
| dimSum | 5445 | 1 | — | 0100-giac-1.js |
| powersOf | 5446 | 1 | — | 0100-giac-1.js |
| sourceOf | 5448 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5467 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5468 | 1 | — | 0100-giac-1.js |
| otherKind | 5469 | 1 | — | 0100-giac-1.js |
| nearKind | 5472 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5524 | 25 | — | 0100-giac-1.js |
| showPreview | 5557 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5569 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5570 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5571 | 39 | — | 0100-giac-1.js |
| inchHint | 5613 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5627 | 1 | — | 0100-giac-1.js |
| symbolNote | 5630 | 21 | — | 0100-giac-1.js |
| inNote | 5652 | 4 | — | 0100-giac-1.js |
| inchNote | 5656 | 10 | — | 0100-giac-1.js |
| cutMessage | 5667 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5689 | 1 | — | 0100-giac-1.js |
| fieldStep | 5690 | 1 | — | 0100-giac-1.js |
| later | 5691 | 1 | — | 0100-giac-1.js |
| waits | 5692 | 1 | — | 0100-giac-1.js |
| commit | 5713 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5732 | 5 | — | 0100-giac-1.js |
| unanswered | 5739 | 7 | — | 0100-giac-1.js |
| exactCame | 5749 | 3 | — | 0100-giac-1.js |
| commitWork | 5752 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6037 | 1 | — | 0100-giac-1.js |
| keptStale | 6038 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6042 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6046 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6056 | 12 | — | 0100-giac-1.js |
| keepLine | 6068 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6109 | 20 | — | 0100-giac-1.js |
| releaseKept | 6131 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6163 | 1 | — | 0100-giac-1.js |
| keptCut | 6170 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6221 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6246 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6279 | 16 | — | 0100-giac-1.js |
| definitionKept | 6297 | 23 | — | 0100-giac-1.js |
| definitionMade | 6320 | 11 | — | 0100-giac-1.js |
| setInput | 6331 | 12 | — | 0100-giac-1.js |
| hasAns | 6349 | 1 | — | 0110-giac-2.js |
| ansResolved | 6350 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6371 | 7 | — | 0110-giac-2.js |
| announce | 6403 | 7 | — | 0110-giac-2.js |
| formBoxes | 6436 | 1 | — | 0110-giac-2.js |
| cfRow | 6438 | 1 | — | 0110-giac-2.js |
| cfCol | 6439 | 1 | — | 0110-giac-2.js |
| cfOp | 6440 | 1 | — | 0110-giac-2.js |
| cfBig | 6441 | 1 | — | 0110-giac-2.js |
| cfT | 6442 | 1 | — | 0110-giac-2.js |
| cfLbl | 6443 | 1 | — | 0110-giac-2.js |
| textWidth | 6543 | 1 | — | 0110-giac-2.js |
| cfTeX | 6545 | 1 | — | 0110-giac-2.js |
| renderTeX | 6546 | 4 | — | 0110-giac-2.js |
| scanBox | 6554 | 11 | — | 0110-giac-2.js |
| boxText | 6566 | 5 | — | 0110-giac-2.js |
| asUnknown | 6574 | 5 | — | 0110-giac-2.js |
| formUnknown | 6582 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6584 | 9 | — | 0110-giac-2.js |
| formVar | 6594 | 5 | — | 0110-giac-2.js |
| formValue | 6599 | 10 | — | 0110-giac-2.js |
| eqNames | 6610 | 4 | — | 0110-giac-2.js |
| countEq | 6614 | 1 | — | 0110-giac-2.js |
| formProblems | 6616 | 36 | — | 0110-giac-2.js |
| formMissing | 6653 | 9 | — | 0110-giac-2.js |
| openForm | 6663 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6786 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6848 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6872 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6922 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6926 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6961 | 7 | — | 0110-giac-2.js |
| showCellPos | 6968 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6973 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7002 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7012 | 1 | — | 0110-giac-2.js |
| buildEquations | 7013 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7047 | 2 | — | 0110-giac-2.js |
| removeEquation | 7049 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7060 | 6 | — | 0110-giac-2.js |
| eqSide | 7067 | 5 | — | 0110-giac-2.js |
| solveExpr | 7072 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7086 | 4 | — | 0110-giac-2.js |
| closeForm | 7090 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7102 | 4 | — | 0110-giac-2.js |
| focusBox | 7109 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7118 | 11 | — | 0110-giac-2.js |
| formEnter | 7132 | 17 | — | 0110-giac-2.js |
| formChanged | 7149 | 68 | — | 0110-giac-2.js |
| revealResult | 7221 | 14 | — | 0110-giac-2.js |
| formInsert | 7236 | 17 | — | 0110-giac-2.js |
| formCalculate | 7253 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7286 | 8 | — | 0110-giac-2.js |
| formRestore | 7294 | 8 | — | 0110-giac-2.js |
| formRemember | 7303 | 19 | — | 0110-giac-2.js |
| keepDraft | 7325 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7330 | 5 | — | 0110-giac-2.js |
| formStep | 7336 | 14 | — | 0110-giac-2.js |
| formClear | 7350 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7361 | 23 | — | 0110-giac-2.js |
| matrixCells | 7385 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7395 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7408 | 8 | — | 0110-giac-2.js |
| tableIn | 7425 | 18 | — | 0110-giac-2.js |
| splitRow | 7443 | 1 | — | 0110-giac-2.js |
| pasteValue | 7459 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7467 | 10 | — | 0110-giac-2.js |
| pastedValues | 7478 | 7 | — | 0110-giac-2.js |
| pastedCells | 7486 | 8 | — | 0110-giac-2.js |
| pasteText | 7496 | 6 | — | 0110-giac-2.js |
| clipApi | 7505 | 1 | — | 0110-giac-2.js |
| clipShow | 7508 | 4 | — | 0110-giac-2.js |
| clipLook | 7512 | 8 | — | 0110-giac-2.js |
| clipPaste | 7520 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7533 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7602 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7611 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7640 | 27 | — | 0110-giac-2.js |
| parseBlock | 7668 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7682 | 21 | — | 0110-giac-2.js |
| formPaste | 7703 | 28 | — | 0110-giac-2.js |
| splitTop | 7733 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7744 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7787 | 9 | — | 0110-giac-2.js |
| hasX | 7802 | 1 | — | 0110-giac-2.js |
| r6 | 7803 | 1 | — | 0110-giac-2.js |
| eqVars | 7804 | 4 | — | 0110-giac-2.js |
| formGraphable | 7808 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7828 | 12 | — | 0110-giac-2.js |
| around | 7840 | 1 | — | 0110-giac-2.js |
| pairText | 7842 | 1 | — | 0110-giac-2.js |
| formGraph | 7843 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7927 | 11 | — | 0120-giac-3.js |
| plotSystem | 7939 | 15 | — | 0120-giac-3.js |
| matrixRows | 7965 | 15 | — | 0120-giac-3.js |
| graphRoute | 7980 | 39 | — | 0120-giac-3.js |
| graphOf | 8019 | 23 | — | 0120-giac-3.js |
| graphLabel | 8043 | 2 | — | 0120-giac-3.js |
| plottable | 8050 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8059 | 1 | — | 0120-giac-3.js |
| beforeClose | 8061 | 4 | — | 0120-giac-3.js |
| selectBox | 8067 | 17 | — | 0120-giac-3.js |
| firstPart | 8086 | 1 | — | 0120-giac-3.js |
| referenceParts | 8100 | 1 | — | 0120-giac-3.js |
| referenceText | 8101 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8102 | 1 | — | 0120-giac-3.js |
| lineRefs | 8104 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8105 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8132 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8154 | 1 | — | 0120-giac-3.js |
| asValue | 8157 | 1 | — | 0120-giac-3.js |
| refsPut | 8159 | 23 | — | 0120-giac-3.js |
| putAns | 8188 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8199 | 1 | — | 0120-giac-3.js |
| isOwnName | 8210 | 1 | — | 0120-giac-3.js |
| ansApart | 8211 | 1 | — | 0120-giac-3.js |
| ansFixed | 8212 | 12 | — | 0120-giac-3.js |
| ansNot | 8224 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8238 | 1 | — | 0120-giac-3.js |
| hasConstant | 8271 | 4 | — | 0120-giac-3.js |
| rowValue | 8276 | 9 | — | 0120-giac-3.js |
| insertText | 8289 | 1 | — | 0120-giac-3.js |
| wrapValue | 8290 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8293 | 7 | — | 0120-giac-3.js |
| roundHowText | 8301 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8307 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8313 | 1 | — | 0120-giac-3.js |
| sureZeros | 8318 | 5 | — | 0120-giac-3.js |
| farFrom | 8324 | 8 | — | 0120-giac-3.js |
| halfUlp | 8333 | 1 | — | 0120-giac-3.js |
| keptValue | 8341 | 11 | — | 0120-giac-3.js |
| applyUnc | 8354 | 1 | — | 0120-giac-3.js |
| settlePM | 8359 | 1 | — | 0120-giac-3.js |
| settleUnc | 8364 | 23 | — | 0120-giac-3.js |
| pmRight | 8404 | 1 | — | 0120-giac-3.js |
| lossKind | 8405 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8420 | 1 | — | 0120-giac-3.js |
| lossFound | 8424 | 18 | — | 0120-giac-3.js |
| settleLoss | 8444 | 35 | — | 0120-giac-3.js |
| lossPreview | 8481 | 6 | — | 0120-giac-3.js |
| decParts | 8489 | 1 | — | 0120-giac-3.js |
| sigDigits | 8491 | 1 | — | 0120-giac-3.js |
| roundSig | 8493 | 1 | — | 0120-giac-3.js |
| decAgree | 8495 | 1 | — | 0120-giac-3.js |
| curPrecision | 8497 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8501 | 1 | — | 0120-giac-3.js |
| ansBack | 8517 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8535 | 1 | — | 0120-giac-3.js |
| bigGet | 8541 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8544 | 1 | — | 0120-giac-3.js |
| bigTried | 8545 | 1 | — | 0120-giac-3.js |
| hpGet | 8546 | 1 | — | 0120-giac-3.js |
| selUnc | 8550 | 5 | — | 0120-giac-3.js |
| lineUsable | 8556 | 1 | — | 0120-giac-3.js |
| refApprox | 8558 | 7 | — | 0120-giac-3.js |
| refineRefs | 8569 | 36 | — | 0120-giac-3.js |
| askExact | 8615 | 8 | — | 0120-giac-3.js |
| askValue | 8623 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8639 | 23 | — | 0120-giac-3.js |
| knowSure | 8664 | 26 | — | 0120-giac-3.js |
| sureRefs | 8691 | 6 | — | 0120-giac-3.js |
| lineAgain | 8702 | 1 | — | 0120-giac-3.js |
| ungrouped | 8703 | 1 | — | 0120-giac-3.js |
| bigExact | 8704 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8745 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8757 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8763 | 4 | — | 0120-giac-3.js |
| insertResult | 8768 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8807 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8816 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8818 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8824 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8825 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8833 | 1 | — | 0120-giac-3.js |
| renderHistory | 8841 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8880 | 4 | — | 0120-giac-3.js |
| drawOlder | 8884 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8899 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8903 | 12 | — | 0120-giac-3.js |
| historyItem | 8916 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8979 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9005 | 16 | — | 0120-giac-3.js |
| oneItems | 9028 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9029 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9030 | 11 | — | 0120-giac-3.js |
| oneLines | 9041 | 14 | — | 0120-giac-3.js |
| edgeFade | 9057 | 6 | — | 0120-giac-3.js |
| fadeSel | 9067 | 1 | — | 0120-giac-3.js |
| fadesIn | 9068 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9081 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9093 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9124 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9176 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9177 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9185 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9220 | 1 | — | 0120-giac-3.js |
| historyMenu | 9221 | 93 | — | 0120-giac-3.js |
| functionOfX | 9317 | 8 | — | 0120-giac-3.js |
| outerParens | 9326 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9345 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9404 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9414 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9424 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9437 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9442 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9454 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9456 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9469 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9472 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9492 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9498 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9499 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9506 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9536 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9537 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9541 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9559 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9677 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9725 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9916 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9978 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10013 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10034 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11148 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11162 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11165 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11171 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11172 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11189 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11193 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11194 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11206 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11216 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11278 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11318 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11451 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11493 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11500 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11501 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11513 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11514 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11515 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11516 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11522 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11548 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11562 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11569 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11585 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11654 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11696 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11705 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11714 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11723 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11733 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11749 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11757 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11763 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11779 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11784 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11796 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11797 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11799 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11802 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11808 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11821 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11822 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11824 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11831 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11849 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11860 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11865 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11886 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11896 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11906 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11913 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11921 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11922 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11971 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11975 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11985 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12034 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12052 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12053 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12054 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12055 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12058 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12063 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12070 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12073 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12086 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12088 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12099 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12107 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12135 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12137 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12151 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12167 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12201 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12215 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12222 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12223 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12235 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12240 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12402 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12412 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12430 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12439 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12460 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12466 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12487 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12493 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12503 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12518 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12550 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12555 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12594 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12624 | 4 | — | 0150-a-line-of-the.js |
| layers | 12628 | 17 | — | 0150-a-line-of-the.js |
| panel | 12647 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12692 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12767 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12775 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12792 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12843 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12873 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12900 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12905 | 14 | — | 0160-examples.js |
| runStarter | 12919 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12929 | 1 | — | 0160-examples.js |
| useExample | 13071 | 4 | — | 0160-examples.js |
| openExamples | 13075 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13111 | 8 | — | 0170-catalogs.js |
| readCatalog | 13126 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13181 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13189 | 7 | — | 0170-catalogs.js |
| catName | 13237 | 1 | — | 0170-catalogs.js |
| openCatalog | 13399 | 68 | — | 0170-catalogs.js |
| localName | 13472 | 8 | — | 0170-catalogs.js |
| catalogRow | 13480 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13520 | 6 | — | 0170-catalogs.js |
| argSep | 13528 | 1 | — | 0170-catalogs.js |
| syntaxText | 13529 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13540 | 4 | — | 0170-catalogs.js |
| useItem | 13544 | 5 | — | 0170-catalogs.js |
| unitText | 13587 | 5 | — | 0170-catalogs.js |
| loadSugData | 13592 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13599 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13627 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13643 | 15 | — | 0170-catalogs.js |
| unitsIn | 13660 | 14 | — | 0170-catalogs.js |
| unitNote | 13674 | 1 | — | 0170-catalogs.js |
| conversionChips | 13712 | 13 | — | 0170-catalogs.js |
| nameChips | 13727 | 40 | — | 0170-catalogs.js |
| unitCategory | 13768 | 4 | — | 0170-catalogs.js |
| showSuggest | 13772 | 11 | — | 0170-catalogs.js |
| applySuggest | 13784 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13811 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13853 | 62 | — | 0170-catalogs.js |
| argContext | 13921 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13939 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13976 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14008 | 1 | — | 0180-plot.js |
| topParts | 14010 | 12 | — | 0180-plot.js |
| topEquals | 14023 | 9 | — | 0180-plot.js |
| polarText | 14033 | 1 | — | 0180-plot.js |
| lineItems | 14035 | 28 | — | 0180-plot.js |
| equal2dKey | 14067 | 1 | — | 0180-plot.js |
| equal2dFor | 14068 | 9 | — | 0180-plot.js |
| plotItems | 14077 | 7 | — | 0180-plot.js |
| itemDefines | 14087 | 1 | — | 0180-plot.js |
| boxKind | 14102 | 1 | — | 0180-plot.js |
| tRange | 14104 | 1 | — | 0180-plot.js |
| sampleCurve | 14106 | 28 | — | 0180-plot.js |
| marchCells | 14136 | 48 | — | 0180-plot.js |
| gridAxis | 14184 | 1 | — | 0180-plot.js |
| computeImplicit | 14186 | 50 | — | 0180-plot.js |
| implicitWindow | 14237 | 8 | — | 0180-plot.js |
| shownExpr | 14248 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14260 | 1 | — | 0190-sliders.js |
| fkLetters | 14263 | 4 | — | 0190-sliders.js |
| sliderLetters | 14267 | 10 | — | 0190-sliders.js |
| withSliders | 14278 | 4 | — | 0190-sliders.js |
| sliderOf | 14285 | 9 | — | 0190-sliders.js |
| sliderSet | 14294 | 5 | — | 0190-sliders.js |
| sliderValues | 14299 | 5 | — | 0190-sliders.js |
| sliderShown | 14304 | 1 | — | 0190-sliders.js |
| sliderBox | 14307 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14435 | 22 | — | 0190-sliders.js |
| sliderGif | 14459 | 39 | — | 0190-sliders.js |
| frameWithBand | 14499 | 12 | — | 0190-sliders.js |
| closedCurve | 14513 | 6 | — | 0190-sliders.js |
| selfCrossings | 14525 | 35 | — | 0190-sliders.js |
| crossesItself | 14560 | 40 | — | 0190-sliders.js |
| polarCover | 14609 | 42 | — | 0190-sliders.js |
| overlapShare | 14651 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14691 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14722 | 1 | — | 0190-sliders.js |
| curveValue | 14723 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14744 | 23 | — | 0190-sliders.js |
| computeCurves | 14767 | 12 | — | 0190-sliders.js |
| curvesBox | 14780 | 8 | — | 0190-sliders.js |
| drawCurves | 14788 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14808 | 10 | — | 0190-sliders.js |
| openPlot | 14818 | 213 | — | 0190-sliders.js |
| openPlotWith | 15039 | 30 | — | 0190-sliders.js |
| askEngine | 15074 | 4 | — | 0190-sliders.js |
| askNumber | 15083 | 4 | — | 0190-sliders.js |
| askText | 15089 | 1 | — | 0190-sliders.js |
| withoutC | 15093 | 8 | — | 0190-sliders.js |
| applyPending | 15102 | 45 | — | 0190-sliders.js |
| compute | 15147 | 98 | — | 0190-sliders.js |
| autoView | 15245 | 50 | — | 0190-sliders.js |
| ctlRoom | 15296 | 4 | — | 0190-sliders.js |
| withoutRoom | 15301 | 5 | — | 0190-sliders.js |
| gifRoom | 15307 | 5 | — | 0190-sliders.js |
| niceStep | 15312 | 6 | — | 0190-sliders.js |
| fmt | 15319 | 7 | — | 0190-sliders.js |
| gridValues | 15328 | 8 | — | 0190-sliders.js |
| viewOk | 15337 | 4 | — | 0190-sliders.js |
| draw | 15341 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15452 | 27 | — | 0190-sliders.js |
| shortValue | 15481 | 10 | — | 0190-sliders.js |
| zoom | 15491 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15522 | 134 | — | 0190-sliders.js |
| showPoint | 15656 | 22 | — | 0190-sliders.js |
| setItems | 15679 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15711 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15759 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15760 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15765 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15781 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15785 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15786 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15801 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15830 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15844 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15869 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15931 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15936 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15937 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15939 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15943 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15955 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15969 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15975 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15984 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16010 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16028 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16052 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16064 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16073 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16076 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16078 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16086 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16106 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16129 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16137 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16139 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16153 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16179 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16181 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16187 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16202 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16210 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16212 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16232 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16255 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16261 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16268 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16290 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16321 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16327 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16337 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16369 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16389 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16391 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16401 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16419 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16427 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16434 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16451 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16463 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16476 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16478 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16483 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16489 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16490 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16492 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16493 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16500 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16510 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16518 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16570 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16591 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16596 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16604 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16619 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16651 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16720 | 65 | — | 0230-area.js |
| syncAreaBox | 16786 | 8 | — | 0230-area.js |
| setAreaOpen | 16796 | 11 | — | 0230-area.js |
| revToggled | 16809 | 11 | — | 0230-area.js |
| revFailed | 16828 | 6 | — | 0230-area.js |
| revLit | 16834 | 1 | — | 0230-area.js |
| revTo3d | 16835 | 25 | — | 0230-area.js |
| revHint | 16862 | 13 | — | 0230-area.js |
| revReady | 16877 | 7 | — | 0230-area.js |
| buildShapes | 16888 | 27 | — | 0230-area.js |
| buildShapes2d | 16915 | 1 | — | 0230-area.js |
| drawShape2d | 16918 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16930 | 23 | — | 0230-area.js |
| areaG | 16953 | 1 | — | 0230-area.js |
| areaTyped | 16957 | 1 | — | 0230-area.js |
| areaPairChanged | 16958 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17030 | 16 | — | 0230-area.js |
| findCrossings | 17050 | 44 | — | 0230-area.js |
| crossingsOver | 17097 | 12 | — | 0230-area.js |
| short | 17110 | 1 | — | 0230-area.js |
| splitRoots | 17112 | 8 | — | 0230-area.js |
| computeArea | 17123 | 12 | — | 0230-area.js |
| areaNotDrawn | 17136 | 10 | — | 0230-area.js |
| areaKey | 17147 | 4 | — | 0230-area.js |
| showAreaMode | 17151 | 7 | — | 0230-area.js |
| setAreaMode | 17158 | 11 | — | 0230-area.js |
| revealArea | 17170 | 9 | — | 0230-area.js |
| computeAreaOnly | 17180 | 95 | — | 0230-area.js |
| seriesY | 17277 | 11 | — | 0230-area.js |
| drawArea | 17288 | 88 | — | 0230-area.js |
| fmtK | 17377 | 5 | — | 0230-area.js |
| revState | 17383 | 4 | — | 0230-area.js |
| revUndoable | 17387 | 12 | — | 0230-area.js |
| revRestore | 17399 | 7 | — | 0230-area.js |
| revOpen | 17407 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17426 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17427 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17429 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17434 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17446 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17449 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17462 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17477 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17526 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17533 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17540 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17551 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17574 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17595 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17609 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17619 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17623 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17678 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17680 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17826 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17853 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17944 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18090 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18122 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18135 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18151 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18152 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18154 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18166 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18179 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18186 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18190 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18201 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18407 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18424 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18590 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18608 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18611 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18635 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18655 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18662 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18687 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18700 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18766 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18879 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18914 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18927 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18957 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18979 | 1 | — | 0260-volume.js |
| shapeTo3d | 18981 | 7 | — | 0260-volume.js |
| buildVolume3d | 18988 | 146 | — | 0260-volume.js |
| volumeAuto | 19136 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19148 | 7 | — | 0260-volume.js |
| drawSphere | 19157 | 26 | — | 0260-volume.js |
| clearVolume | 19184 | 8 | — | 0260-volume.js |
| setVolumeShade | 19194 | 15 | — | 0260-volume.js |
| solidNow | 19217 | 7 | — | 0260-volume.js |
| showSolidValues | 19224 | 17 | — | 0260-volume.js |
| solidRefresh | 19242 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19247 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19254 | 30 | — | 0260-volume.js |
| volumeSetup | 19285 | 10 | — | 0260-volume.js |
| realRegion | 19305 | 10 | — | 0260-volume.js |
| findRealRegion | 19315 | 58 | — | 0260-volume.js |
| signChanges | 19374 | 9 | — | 0260-volume.js |
| polar | 19383 | 1 | — | 0260-volume.js |
| regionExpr | 19386 | 6 | — | 0260-volume.js |
| regionNumeric | 19394 | 10 | — | 0260-volume.js |
| regionDigits | 19405 | 1 | — | 0260-volume.js |
| regionExact | 19411 | 1 | — | 0260-volume.js |
| regionIntegral | 19414 | 8 | — | 0260-volume.js |
| aboutValue | 19423 | 1 | — | 0260-volume.js |
| computeVolume | 19426 | 32 | — | 0260-volume.js |
| encOffer | 19461 | 9 | — | 0260-volume.js |
| computeSurface | 19472 | 71 | — | 0260-volume.js |
| encD | 19566 | 1 | — | 0260-volume.js |
| encGrid | 19568 | 5 | — | 0260-volume.js |
| encParts | 19574 | 22 | — | 0260-volume.js |
| encEdge | 19598 | 14 | — | 0260-volume.js |
| nearSimples | 19613 | 12 | — | 0260-volume.js |
| nearSimple | 19625 | 1 | — | 0260-volume.js |
| shiftSq | 19627 | 1 | — | 0260-volume.js |
| encValues | 19629 | 1 | — | 0260-volume.js |
| encRound | 19631 | 39 | — | 0260-volume.js |
| encRect | 19672 | 33 | — | 0260-volume.js |
| encSum | 19707 | 28 | — | 0260-volume.js |
| encNumeric | 19737 | 6 | — | 0260-volume.js |
| encText | 19744 | 12 | — | 0260-volume.js |
| encExpr | 19758 | 13 | — | 0260-volume.js |
| encIntegral | 19773 | 20 | — | 0260-volume.js |
| encRegion | 19796 | 34 | — | 0260-volume.js |
| computeEnclosed | 19831 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19921 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19922 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19935 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19947 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19968 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19970 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20070 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20143 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20160 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20160 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20162 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20170 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20185 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20193 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20199 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20234 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20244 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20256 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20340 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20346 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20355 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20434 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20436 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20445 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20470 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20501 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20567 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20587 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20600 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20611 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20612 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20618 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20676 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20677 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20677 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20678 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20679 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20680 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20718 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20732 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20733 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20739 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20763 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20772 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20807 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20814 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20817 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20824 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20842 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20849 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20877 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20883 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20884 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21074 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21087 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21137 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21145 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21161 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21195 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21213 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21214 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21221 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21227 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21239 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21244 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21259 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21278 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21299 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21349 | 10 | — | 0290-3d-plot-1.js |
| labText | 21360 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21363 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21364 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21375 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21390 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21395 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21414 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21429 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21458 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21460 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21462 | 1 | — | 0290-3d-plot-1.js |
| digits | 21464 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21474 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21478 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21485 | 29 | — | 0290-3d-plot-1.js |
| digText | 21515 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21524 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21526 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21528 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21532 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21544 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21624 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21633 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21649 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21656 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21829 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21856 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21885 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21906 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21918 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21931 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21944 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22002 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22005 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22034 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22112 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22143 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22184 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22229 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22236 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22242 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22251 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22256 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22262 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22263 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22264 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22268 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22269 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22270 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22278 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22330 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22354 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22411 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22441 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22474 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22498 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22505 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22564 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22571 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22782 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22801 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22844 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22847 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22848 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22850 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22854 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22860 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22975 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23024 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23044 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23179 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23192 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23249 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23370 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23535 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23578 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23779 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23800 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23802 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23813 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23832 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23863 | 1 | — | 0310-3d-plot-3.js |
| pp | 23865 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23868 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23875 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23885 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23892 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23930 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23970 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23978 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23985 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24015 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24017 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24024 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24041 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24055 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24130 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24245 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24315 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24344 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24397 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24422 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24481 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24493 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24745 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24749 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25536 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25549 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25570 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25601 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25821 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25822 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25824 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25833 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25834 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25836 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25839 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25840 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25846 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25857 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25858 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25871 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25904 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25918 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25938 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25961 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25985 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26005 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26022 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26027 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26033 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26047 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26048 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26065 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26091 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26105 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26129 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26142 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26169 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26712 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26718 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26722 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26723 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26724 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26730 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26749 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26807 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26811 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26817 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26825 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26838 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27043 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27100 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27103 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27106 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27107 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27108 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27134 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27141 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27153 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27162 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27182 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27205 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27211 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27215 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27234 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27272 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27316 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27350 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27352 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27353 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27359 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27361 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27373 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27386 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27398 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27409 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27428 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27441 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27463 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27470 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27482 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27487 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27532 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27560 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27575 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27623 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27871 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27896 | 14 | — | 0380-user-definitions.js |
| noteNames | 27911 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27930 | 8 | — | 0380-user-definitions.js |
| noArgument | 27939 | 1 | — | 0380-user-definitions.js |
| savedForm | 27941 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27946 | 30 | — | 0380-user-definitions.js |
| renameDef | 27980 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27991 | 5 | — | 0380-user-definitions.js |
| defsNow | 28029 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28035 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28051 | 1 | — | 0380-user-definitions.js |
| openDefs | 28052 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28207 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28215 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28234 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28262 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28272 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28273 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28282 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28293 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28303 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28347 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28368 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28380 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28393 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28406 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28407 | 28 | — | 0400-history-search-selection.js |
| selKey | 28440 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28441 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28465 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28490 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28498 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28527 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28535 | 12 | — | 0400-history-search-selection.js |
| selMore | 28547 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28620 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28625 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28637 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28638 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28654 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28663 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28693 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28707 | 7 | — | 0410-memory-keys.js |
| showMemory | 28714 | 11 | — | 0410-memory-keys.js |
| memOp | 28731 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28750 | 1 | — | 0410-memory-keys.js |
| memRecall | 28759 | 3 | — | 0410-memory-keys.js |
| memAdd | 28764 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28834 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28848 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28865 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28870 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28887 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28897 | 5 | — | 0420-what-is-new.js |
| CARDS | 28904 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28912 | 5 | — | 0420-what-is-new.js |
| closeNews | 28919 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28920 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28964 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28987 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28988 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28991 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29002 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29004 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29032 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29038 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29046 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29051 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29060 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29110 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29112 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29128 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29138 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29148 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29156 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29158 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29179 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29201 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29219 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29228 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29245 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29248 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29254 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29263 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29273 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29284 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29309 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29313 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29320 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29341 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29342 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29356 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29362 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29368 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29383 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29487 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29494 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29522 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29528 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29537 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29544 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29551 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29557 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29562 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29567 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29568 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29569 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29578 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29583 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29594 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29601 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29625 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29628 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29645 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29676 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29686 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29691 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29694 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29697 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29701 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29712 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29731 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29953 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29970 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29972 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29980 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29984 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29991 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30000 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30007 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30014 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30037 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30038 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30042 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30054 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30068 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30130 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30163 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30250 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30263 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30300 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30302 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30304 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30307 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30314 | 1 | — | 0440-everyday-calculations.js |
| grown | 30317 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30319 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30398 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30400 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30439 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30451 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30451 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30453 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30458 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30462 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30462 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30464 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30465 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30468 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30470 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30483 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30487 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30488 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30492 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30551 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30561 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30571 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30669 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30743 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30792 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30869 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30913 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30923 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30983 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30990 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30992 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31013 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31019 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31020 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31066 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31081 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31085 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31091 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31097 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31144 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31160 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31162 | 5 | — | 0460-statistics-1.js |
| statNum | 31168 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31183 | 5 | — | 0460-statistics-1.js |
| statVal | 31192 | 4 | — | 0460-statistics-1.js |
| statPlain | 31204 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31215 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31227 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31239 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31252 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31259 | 4 | — | 0460-statistics-1.js |
| statMedian | 31269 | 1 | — | 0460-statistics-1.js |
| statSum | 31273 | 5 | — | 0460-statistics-1.js |
| statOne | 31279 | 17 | — | 0460-statistics-1.js |
| allSame | 31299 | 1 | — | 0460-statistics-1.js |
| statLine | 31302 | 17 | — | 0460-statistics-1.js |
| statR2 | 31321 | 10 | — | 0460-statistics-1.js |
| statModels | 31332 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31449 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31463 | 1 | — | 0460-statistics-1.js |
| notePut | 31464 | 1 | — | 0460-statistics-1.js |
| noteSum | 31465 | 1 | — | 0460-statistics-1.js |
| cellPut | 31468 | 1 | — | 0460-statistics-1.js |
| cellSum | 31469 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31470 | 21 | — | 0460-statistics-1.js |
| slipKey | 31519 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31521 | 155 | — | 0460-statistics-1.js |
| importDecode | 31693 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31711 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31732 | 7 | — | 0460-statistics-1.js |
| importParse | 31740 | 33 | — | 0460-statistics-1.js |
| importFailText | 31773 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31787 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31802 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31878 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31902 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31908 | 2 | — | 0460-statistics-1.js |
| noteWord | 31912 | 1 | — | 0460-statistics-1.js |
| noteUses | 31914 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31928 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32618 | 9 | — | 0470-statistics-2.js |
| DISTS | 32628 | 7 | — | 0470-statistics-2.js |
| distCheck | 32637 | 7 | — | 0470-statistics-2.js |
| distPdf | 32645 | 14 | — | 0470-statistics-2.js |
| distMoments | 32680 | 7 | — | 0470-statistics-2.js |
| distRange | 32687 | 8 | — | 0470-statistics-2.js |
| distExpr | 32701 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32716 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32736 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32779 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32807 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32823 | 8 | — | 0470-statistics-2.js |
| tickNum | 32831 | 1 | — | 0470-statistics-2.js |
| binStep | 32835 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32846 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32848 | 1 | — | 0470-statistics-2.js |
| statsNow | 32854 | 1 | — | 0470-statistics-2.js |
| statsWith | 32861 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32873 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32896 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32910 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33664 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33670 | 5 | — | 0470-statistics-2.js |
| unitKind | 33685 | 1 | — | 0470-statistics-2.js |
| convUnits | 33688 | 1 | — | 0470-statistics-2.js |
| unitShort | 33690 | 1 | — | 0470-statistics-2.js |
| unitName | 33692 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33694 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33695 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33697 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33699 | 4 | — | 0470-statistics-2.js |
| plainText | 33709 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33711 | 6 | — | 0470-statistics-2.js |
| currencySign | 33718 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33725 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33727 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33730 | 1 | — | 0470-statistics-2.js |
| unitParts | 33732 | 12 | — | 0470-statistics-2.js |
| unitWords | 33745 | 1 | — | 0470-statistics-2.js |
| unitFind | 33747 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33769 | 33 | — | 0470-statistics-2.js |
| openConverter | 33804 | 5 | — | 0470-statistics-2.js |
| convertPane | 33816 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33823 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34287 | 1 | — | 0480-tools-1.js |
| toolMatches | 34288 | 6 | — | 0480-tools-1.js |
| toolTexts | 34299 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34312 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34321 | 4 | — | 0480-tools-1.js |
| toolMoment | 34330 | 1 | — | 0480-tools-1.js |
| toolCopy | 34331 | 1 | — | 0480-tools-1.js |
| toolKeep | 34332 | 1 | — | 0480-tools-1.js |
| toolMemo | 34334 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34335 | 1 | — | 0480-tools-1.js |
| itApi | 34336 | 8 | — | 0480-tools-1.js |
| loadCAD | 34345 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34351 | 4 | — | 0480-tools-1.js |
| cadApi | 34355 | 12 | — | 0480-tools-1.js |
| openCAD | 34367 | 4 | — | 0480-tools-1.js |
| pickCad | 34373 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34398 | 8 | — | 0480-tools-1.js |
| cadArrived | 34406 | 26 | — | 0480-tools-1.js |
| loadAR | 34433 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34436 | 4 | — | 0480-tools-1.js |
| arApi | 34442 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34449 | 3 | — | 0480-tools-1.js |
| loadTech | 34455 | 4 | — | 0480-tools-1.js |
| jsonOf | 34459 | 1 | — | 0480-tools-1.js |
| techApi | 34460 | 23 | — | 0480-tools-1.js |
| openTech | 34483 | 3 | — | 0480-tools-1.js |
| openToolLine | 34487 | 1 | — | 0480-tools-1.js |
| itKindOf | 34492 | 17 | — | 0480-tools-1.js |
| itWork | 34509 | 4 | — | 0480-tools-1.js |
| itPreview | 34514 | 8 | — | 0480-tools-1.js |
| itCommit | 34523 | 13 | — | 0480-tools-1.js |
| updateItBand | 34539 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34555 | 3 | — | 0480-tools-1.js |
| useTool | 34558 | 11 | — | 0480-tools-1.js |
| toolRow | 34569 | 5 | — | 0480-tools-1.js |
| openTools | 34574 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34640 | 2 | — | 0480-tools-1.js |
| PV | 34643 | 23 | — | 0480-tools-1.js |
| PHYS | 34668 | 146 | — | 0480-tools-1.js |
| sigDigits | 34815 | 8 | — | 0480-tools-1.js |
| sigRound | 34827 | 17 | — | 0480-tools-1.js |
| unitShow | 34845 | 1 | — | 0480-tools-1.js |
| supNum | 34846 | 1 | — | 0480-tools-1.js |
| unitDim | 34849 | 8 | — | 0480-tools-1.js |
| closedExpr | 34860 | 1 | — | 0480-tools-1.js |
| physValue | 34861 | 16 | — | 0480-tools-1.js |
| physParse | 34878 | 6 | — | 0480-tools-1.js |
| physAsk | 34897 | 1 | — | 0480-tools-1.js |
| physGate | 34899 | 21 | — | 0480-tools-1.js |
| physSolve | 34920 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34972 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35169 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35170 | 1 | — | 0480-tools-1.js |
| prRng | 35173 | 5 | — | 0480-tools-1.js |
| prGcd | 35178 | 1 | — | 0480-tools-1.js |
| prQ | 35179 | 1 | — | 0480-tools-1.js |
| prQtext | 35180 | 1 | — | 0480-tools-1.js |
| prPoly | 35183 | 9 | — | 0480-tools-1.js |
| prMake | 35193 | 75 | — | 0480-tools-1.js |
| prSteps | 35269 | 1 | — | 0480-tools-1.js |
| prAsk | 35270 | 6 | — | 0480-tools-1.js |
| prAnswer | 35277 | 8 | — | 0480-tools-1.js |
| prParts | 35286 | 7 | — | 0480-tools-1.js |
| prJudge | 35294 | 23 | — | 0480-tools-1.js |
| prHint | 35318 | 11 | — | 0480-tools-1.js |
| prRedo | 35329 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35330 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35331 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35335 | 2 | — | 0480-tools-1.js |
| prIsIT | 35337 | 1 | — | 0480-tools-1.js |
| prSub | 35338 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35339 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35340 | 76 | — | 0480-tools-1.js |
| prAskIT | 35416 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35442 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35454 | 18 | — | 0480-tools-1.js |
| prHintIT | 35473 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35501 | 32 | — | 0480-tools-1.js |
| itGoName | 35649 | 6 | — | 0490-tools-2.js |
| itGo | 35655 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35660 | 23 | — | 0490-tools-2.js |
| openITIndex | 35683 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35697 | 13 | — | 0490-tools-2.js |
| prPrint | 35710 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35720 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35830 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35914 | 1 | — | 0490-tools-2.js |
| cardOf | 35923 | 1 | — | 0490-tools-2.js |
| levelName | 35924 | 1 | — | 0490-tools-2.js |
| openLearn | 35925 | 30 | — | 0490-tools-2.js |
| cardGraph | 35956 | 37 | — | 0490-tools-2.js |
| cardExample | 35997 | 18 | — | 0490-tools-2.js |
| cardSection | 36015 | 1 | — | 0490-tools-2.js |
| symLearned | 36032 | 1 | — | 0490-tools-2.js |
| symDictInto | 36033 | 25 | — | 0490-tools-2.js |
| symExample | 36062 | 7 | — | 0490-tools-2.js |
| symSlider | 36070 | 28 | — | 0490-tools-2.js |
| openSymCard | 36099 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36126 | 33 | — | 0490-tools-2.js |
| openCard | 36160 | 34 | — | 0490-tools-2.js |
| autoArgs | 36195 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36196 | 27 | — | 0490-tools-2.js |
| keyWhere | 36227 | 8 | — | 0490-tools-2.js |
| howShown | 36235 | 1 | — | 0490-tools-2.js |
| howGo | 36236 | 1 | — | 0490-tools-2.js |
| howRow | 36237 | 9 | — | 0490-tools-2.js |
| cardForLine | 36247 | 24 | — | 0490-tools-2.js |
| cardKeys | 36272 | 1 | — | 0490-tools-2.js |
| cardHow | 36277 | 7 | — | 0490-tools-2.js |
| lsE | 36285 | 1 | — | 0490-tools-2.js |
| lsS | 36286 | 1 | — | 0490-tools-2.js |
| ownText | 36288 | 1 | — | 0490-tools-2.js |
| lessonFill | 36299 | 10 | — | 0490-tools-2.js |
| prHow | 36311 | 1 | — | 0490-tools-2.js |
| unitSheet | 36314 | 10 | — | 0490-tools-2.js |
| newestLine | 36327 | 1 | — | 0490-tools-2.js |
| openToolId | 36328 | 1 | — | 0490-tools-2.js |
| open3dTry | 36329 | 7 | — | 0490-tools-2.js |
| needLine | 36336 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36337 | 36 | — | 0490-tools-2.js |
| openAppCard | 36373 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36392 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36397 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36405 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36417 | 8 | — | 0500-lists.js |
| openLists | 36425 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36449 | 2 | — | 0510-result-actions.js |
| copyActs | 36451 | 1 | — | 0510-result-actions.js |
| valueSheet | 36452 | 6 | — | 0510-result-actions.js |
| resultSheet | 36466 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36479 | 7 | — | 0510-result-actions.js |
| keepResult | 36494 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36504 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36680 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36888 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36930 | 1 | — | 0520-settings.js |
| updateChips | 36931 | 12 | — | 0520-settings.js |
| fitBar | 36951 | 6 | — | 0520-settings.js |
| fitEntry | 36976 | 27 | — | 0520-settings.js |
| fieldInSight | 37005 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37015 | 10 | — | 0520-settings.js |
| precisionOther | 37026 | 6 | — | 0520-settings.js |
| cycle | 37032 | 7 | — | 0520-settings.js |
| quickNow | 37043 | 1 | — | 0520-settings.js |
| quickSheet | 37044 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37066 | 6 | — | 0520-settings.js |
| saveSettings | 37077 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37095 | 5 | — | 0530-about.js |
| shareApp | 37101 | 6 | — | 0530-about.js |
| sendFeedback | 37109 | 9 | — | 0530-about.js |
| openAbout | 37118 | 51 | — | 0530-about.js |
| loadLicenses | 37170 | 10 | — | 0530-about.js |
| openLicenses | 37180 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37209 | 1 | — | 0540-pro.js |
| proPrompt | 37215 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37252 | 5 | — | 0540-pro.js |
| openTerms | 37260 | 1 | — | 0540-pro.js |
| cautionLine | 37266 | 4 | — | 0540-pro.js |
| joinSentences | 37271 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37276 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37288 | 1 | — | 0540-pro.js |
| PRO_LINE | 37290 | 24 | — | 0540-pro.js |
| PRO_INFO | 37315 | 32 | — | 0540-pro.js |
| proFeatures | 37351 | 7 | — | 0540-pro.js |
| proIco | 37381 | 6 | — | 0540-pro.js |
| freeFeatures | 37388 | 6 | — | 0540-pro.js |
| openPro | 37394 | 7 | — | 0540-pro.js |
| proStrip | 37405 | 18 | — | 0540-pro.js |
| fillPro | 37423 | 78 | — | 0540-pro.js |
| buyPro | 37501 | 4 | — | 0540-pro.js |
| restorePro | 37505 | 5 | — | 0540-pro.js |
| proChanged | 37511 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37527 | 30 | — | 0550-export.js |
| plainNumber | 37562 | 4 | — | 0550-export.js |
| clearHistImport | 37574 | 4 | histImport | 0550-export.js |
| importHistory | 37578 | 6 | histImport | 0550-export.js |
| csvContext | 37599 | 6 | — | 0550-export.js |
| readContext | 37605 | 13 | — | 0550-export.js |
| mapSnapshot | 37618 | 1 | — | 0550-export.js |
| fitFormOk | 37623 | 1 | — | 0550-export.js |
| histArith | 37624 | 1 | — | 0550-export.js |
| histValueOk | 37625 | 1 | — | 0550-export.js |
| saysExact | 37628 | 1 | — | 0550-export.js |
| keptValueOk | 37629 | 1 | — | 0550-export.js |
| histDec | 37637 | 1 | — | 0550-export.js |
| histKindCell | 37645 | 1 | — | 0550-export.js |
| histValueCell | 37653 | 1 | — | 0550-export.js |
| histSolFits | 37656 | 9 | — | 0550-export.js |
| histValueFits | 37668 | 21 | — | 0550-export.js |
| histToolFromFile | 37693 | 15 | — | 0550-export.js |
| exprForm | 37712 | 1 | — | 0550-export.js |
| histKeyExpr | 37713 | 1 | — | 0550-export.js |
| histFromComma | 37715 | 7 | — | 0550-export.js |
| histFromFile | 37726 | 6 | — | 0550-export.js |
| histExprFromFile | 37735 | 4 | — | 0550-export.js |
| histMinute | 37741 | 1 | — | 0550-export.js |
| histFileSame | 37754 | 23 | — | 0550-export.js |
| histAnswerKey | 37780 | 6 | — | 0550-export.js |
| histSameLine | 37789 | 2 | — | 0550-export.js |
| renumberRead | 37795 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37810 | 6 | — | 0550-export.js |
| parseHistoryFile | 37817 | 98 | — | 0550-export.js |
| histCsvKey | 37940 | 1 | — | 0550-export.js |
| readHistoryFile | 37949 | 85 | histPinned | 0550-export.js |
| historyFileText | 38038 | 1 | — | 0550-export.js |
| exportHistory | 38041 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38065 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38070 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38078 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38088 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38094 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38103 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38121 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38151 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38174 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38186 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38197 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38235 | 7 | — | 0570-back-pause.js |
| resetKeys | 38246 | 5 | — | 0570-back-pause.js |
| resetSheet | 38251 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38276 | 12 | — | 0570-back-pause.js |
| undoReady | 38290 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38294 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38296 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38299 | 7 | — | 0570-back-pause.js |
| resetAll | 38306 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38336 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38345 | 23 | — | 0570-back-pause.js |
| defsOf | 38368 | 1 | — | 0570-back-pause.js |
| namesGone | 38370 | 10 | — | 0570-back-pause.js |
| putBackLater | 38383 | 7 | — | 0570-back-pause.js |
| lostSheet | 38392 | 10 | — | 0570-back-pause.js |
| resetUndo | 38402 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38463 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38472 | 4 | — | 0570-back-pause.js |
| plainObj | 38476 | 1 | — | 0570-back-pause.js |
| keptInner | 38478 | 1 | — | 0570-back-pause.js |
| nameOk | 38480 | 1 | — | 0570-back-pause.js |
| textOk | 38481 | 1 | — | 0570-back-pause.js |
| defVarOk | 38482 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38483 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38486 | 2 | — | 0570-back-pause.js |
| backupValue | 38489 | 57 | — | 0570-back-pause.js |
| backupCheck | 38549 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38598 | 4 | — | 0570-back-pause.js |
| utf8Size | 38623 | 10 | — | 0570-back-pause.js |
| megabytes | 38633 | 1 | — | 0570-back-pause.js |
| groupedInt | 38634 | 1 | — | 0570-back-pause.js |
| backupOver | 38636 | 35 | — | 0570-back-pause.js |
| backupData | 38672 | 24 | — | 0570-back-pause.js |
| backupExport | 38696 | 31 | — | 0570-back-pause.js |
| backupSaved | 38728 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38742 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38760 | 13 | — | 0570-back-pause.js |
| backupArrived | 38774 | 7 | — | 0570-back-pause.js |
| backupSheet | 38782 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38812 | 1 | — | 0570-back-pause.js |
| defineEach | 38814 | 13 | — | 0570-back-pause.js |
| backupApply | 38827 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38878 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38879 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38912 | 3 | — | 0580-boot.js |
| activeSkin | 38915 | 1 | — | 0580-boot.js |
| skinFace | 38917 | 6 | — | 0580-boot.js |
| openSettingAt | 38924 | 8 | — | 0580-boot.js |
| openThemes | 38933 | 5 | — | 0580-boot.js |
| closeSkinTip | 38943 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38944 | 21 | skinTip | 0580-boot.js |
| tellBars | 38968 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38978 | 7 | — | 0580-boot.js |
| addKeyHint | 38986 | 4 | — | 0580-boot.js |
| syncKeyHints | 38990 | 6 | — | 0580-boot.js |
| fitKeyHints | 38998 | 13 | — | 0580-boot.js |
| applyTheme | 39012 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39043 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39068 | 19 | — | 0580-boot.js |
| chooseLanguage | 39090 | 5 | — | 0580-boot.js |
| langAutoLabel | 39096 | 5 | — | 0580-boot.js |
| langAutoNote | 39101 | 1 | — | 0580-boot.js |
| setLanguage | 39102 | 25 | — | 0580-boot.js |
| boot | 39151 | 29 | — | 0580-boot.js |
| startupMark | 39185 | 8 | — | 0580-boot.js |
| startEngine | 39193 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
