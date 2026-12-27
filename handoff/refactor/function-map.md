# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,260、ページの関数の一番上の関数 1,803、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24753 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32914 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31932 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26173 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5756 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33827 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24497 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27627 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29735 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14822 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36684 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18205 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26842 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23582 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9729 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20888 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34976 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22575 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21660 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18428 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12244 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23374 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31525 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28056 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18992 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34672 | 146 | tools | 0480-tools-1.js |
| revShells | 17684 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17948 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5055 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15526 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12414 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1887 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2882 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1709 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11471 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1894 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2387 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28237 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8844 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2849 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28350 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31804 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1891 | 57 | 2 | keepLine, releaseKept |
| histSel | 1869 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1896 | 8 | 2 | liveCell, liveCellOff |
| page | 2178 | 8 | 2 | setPage, settingsChanged |
| sugData | 13564 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1871 | 5 | 2 | memAdd, memOp |
| backupTip | 38881 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1869 | 4 | 2 | closeNews, showNews |
| fromBand | 1897 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5678 | 4 | 2 | commit, commitWork |
| stopping | 5678 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38946 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1869 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1896 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1967 | 2 | 2 | autoFold, foldKeys |
| refitT | 865 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 949 | 1 | 2 | openSettings, saveSettings |
| livePending | 1895 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3602 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5678 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12903 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13564 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37575 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38189 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29151 | 4 | 1 | digitsMark |
| histReveal | 1900 | 3 | 1 | revealHistLine |
| pinch | 2027 | 3 | 1 | bindPinch |
| engineName | 37089 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1895 | 2 | 1 | showPreview |
| progEl | 2559 | 2 | 1 | progBand |
| rpnEl | 2759 | 2 | 1 | rpnPaint |
| previewTimer | 3602 | 2 | 1 | exprChanged |
| busyTimer | 5678 | 2 | 1 | commitWork |
| flashTimer | 6049 | 2 | 1 | flashRecorded |
| iRad | 15937 | 2 | 1 | computeCurveSolid |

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
| showUnitLine | 5528 | 25 | — | 0100-giac-1.js |
| showPreview | 5561 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5573 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5574 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5575 | 39 | — | 0100-giac-1.js |
| inchHint | 5617 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5631 | 1 | — | 0100-giac-1.js |
| symbolNote | 5634 | 21 | — | 0100-giac-1.js |
| inNote | 5656 | 4 | — | 0100-giac-1.js |
| inchNote | 5660 | 10 | — | 0100-giac-1.js |
| cutMessage | 5671 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5693 | 1 | — | 0100-giac-1.js |
| fieldStep | 5694 | 1 | — | 0100-giac-1.js |
| later | 5695 | 1 | — | 0100-giac-1.js |
| waits | 5696 | 1 | — | 0100-giac-1.js |
| commit | 5717 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5736 | 5 | — | 0100-giac-1.js |
| unanswered | 5743 | 7 | — | 0100-giac-1.js |
| exactCame | 5753 | 3 | — | 0100-giac-1.js |
| commitWork | 5756 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6041 | 1 | — | 0100-giac-1.js |
| keptStale | 6042 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6046 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6050 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6060 | 12 | — | 0100-giac-1.js |
| keepLine | 6072 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6113 | 20 | — | 0100-giac-1.js |
| releaseKept | 6135 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6167 | 1 | — | 0100-giac-1.js |
| keptCut | 6174 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6225 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6250 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6283 | 16 | — | 0100-giac-1.js |
| definitionKept | 6301 | 23 | — | 0100-giac-1.js |
| definitionMade | 6324 | 11 | — | 0100-giac-1.js |
| setInput | 6335 | 12 | — | 0100-giac-1.js |
| hasAns | 6353 | 1 | — | 0110-giac-2.js |
| ansResolved | 6354 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6375 | 7 | — | 0110-giac-2.js |
| announce | 6407 | 7 | — | 0110-giac-2.js |
| formBoxes | 6440 | 1 | — | 0110-giac-2.js |
| cfRow | 6442 | 1 | — | 0110-giac-2.js |
| cfCol | 6443 | 1 | — | 0110-giac-2.js |
| cfOp | 6444 | 1 | — | 0110-giac-2.js |
| cfBig | 6445 | 1 | — | 0110-giac-2.js |
| cfT | 6446 | 1 | — | 0110-giac-2.js |
| cfLbl | 6447 | 1 | — | 0110-giac-2.js |
| textWidth | 6547 | 1 | — | 0110-giac-2.js |
| cfTeX | 6549 | 1 | — | 0110-giac-2.js |
| renderTeX | 6550 | 4 | — | 0110-giac-2.js |
| scanBox | 6558 | 11 | — | 0110-giac-2.js |
| boxText | 6570 | 5 | — | 0110-giac-2.js |
| asUnknown | 6578 | 5 | — | 0110-giac-2.js |
| formUnknown | 6586 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6588 | 9 | — | 0110-giac-2.js |
| formVar | 6598 | 5 | — | 0110-giac-2.js |
| formValue | 6603 | 10 | — | 0110-giac-2.js |
| eqNames | 6614 | 4 | — | 0110-giac-2.js |
| countEq | 6618 | 1 | — | 0110-giac-2.js |
| formProblems | 6620 | 36 | — | 0110-giac-2.js |
| formMissing | 6657 | 9 | — | 0110-giac-2.js |
| openForm | 6667 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6790 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6852 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6876 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6926 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6930 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6965 | 7 | — | 0110-giac-2.js |
| showCellPos | 6972 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6977 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7006 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7016 | 1 | — | 0110-giac-2.js |
| buildEquations | 7017 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7051 | 2 | — | 0110-giac-2.js |
| removeEquation | 7053 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7064 | 6 | — | 0110-giac-2.js |
| eqSide | 7071 | 5 | — | 0110-giac-2.js |
| solveExpr | 7076 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7090 | 4 | — | 0110-giac-2.js |
| closeForm | 7094 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7106 | 4 | — | 0110-giac-2.js |
| focusBox | 7113 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7122 | 11 | — | 0110-giac-2.js |
| formEnter | 7136 | 17 | — | 0110-giac-2.js |
| formChanged | 7153 | 68 | — | 0110-giac-2.js |
| revealResult | 7225 | 14 | — | 0110-giac-2.js |
| formInsert | 7240 | 17 | — | 0110-giac-2.js |
| formCalculate | 7257 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7290 | 8 | — | 0110-giac-2.js |
| formRestore | 7298 | 8 | — | 0110-giac-2.js |
| formRemember | 7307 | 19 | — | 0110-giac-2.js |
| keepDraft | 7329 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7334 | 5 | — | 0110-giac-2.js |
| formStep | 7340 | 14 | — | 0110-giac-2.js |
| formClear | 7354 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7365 | 23 | — | 0110-giac-2.js |
| matrixCells | 7389 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7399 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7412 | 8 | — | 0110-giac-2.js |
| tableIn | 7429 | 18 | — | 0110-giac-2.js |
| splitRow | 7447 | 1 | — | 0110-giac-2.js |
| pasteValue | 7463 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7471 | 10 | — | 0110-giac-2.js |
| pastedValues | 7482 | 7 | — | 0110-giac-2.js |
| pastedCells | 7490 | 8 | — | 0110-giac-2.js |
| pasteText | 7500 | 6 | — | 0110-giac-2.js |
| clipApi | 7509 | 1 | — | 0110-giac-2.js |
| clipShow | 7512 | 4 | — | 0110-giac-2.js |
| clipLook | 7516 | 8 | — | 0110-giac-2.js |
| clipPaste | 7524 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7537 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7606 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7615 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7644 | 27 | — | 0110-giac-2.js |
| parseBlock | 7672 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7686 | 21 | — | 0110-giac-2.js |
| formPaste | 7707 | 28 | — | 0110-giac-2.js |
| splitTop | 7737 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7748 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7791 | 9 | — | 0110-giac-2.js |
| hasX | 7806 | 1 | — | 0110-giac-2.js |
| r6 | 7807 | 1 | — | 0110-giac-2.js |
| eqVars | 7808 | 4 | — | 0110-giac-2.js |
| formGraphable | 7812 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7832 | 12 | — | 0110-giac-2.js |
| around | 7844 | 1 | — | 0110-giac-2.js |
| pairText | 7846 | 1 | — | 0110-giac-2.js |
| formGraph | 7847 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7931 | 11 | — | 0120-giac-3.js |
| plotSystem | 7943 | 15 | — | 0120-giac-3.js |
| matrixRows | 7969 | 15 | — | 0120-giac-3.js |
| graphRoute | 7984 | 39 | — | 0120-giac-3.js |
| graphOf | 8023 | 23 | — | 0120-giac-3.js |
| graphLabel | 8047 | 2 | — | 0120-giac-3.js |
| plottable | 8054 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8063 | 1 | — | 0120-giac-3.js |
| beforeClose | 8065 | 4 | — | 0120-giac-3.js |
| selectBox | 8071 | 17 | — | 0120-giac-3.js |
| firstPart | 8090 | 1 | — | 0120-giac-3.js |
| referenceParts | 8104 | 1 | — | 0120-giac-3.js |
| referenceText | 8105 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8106 | 1 | — | 0120-giac-3.js |
| lineRefs | 8108 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8109 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8136 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8158 | 1 | — | 0120-giac-3.js |
| asValue | 8161 | 1 | — | 0120-giac-3.js |
| refsPut | 8163 | 23 | — | 0120-giac-3.js |
| putAns | 8192 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8203 | 1 | — | 0120-giac-3.js |
| isOwnName | 8214 | 1 | — | 0120-giac-3.js |
| ansApart | 8215 | 1 | — | 0120-giac-3.js |
| ansFixed | 8216 | 12 | — | 0120-giac-3.js |
| ansNot | 8228 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8242 | 1 | — | 0120-giac-3.js |
| hasConstant | 8275 | 4 | — | 0120-giac-3.js |
| rowValue | 8280 | 9 | — | 0120-giac-3.js |
| insertText | 8293 | 1 | — | 0120-giac-3.js |
| wrapValue | 8294 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8297 | 7 | — | 0120-giac-3.js |
| roundHowText | 8305 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8311 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8317 | 1 | — | 0120-giac-3.js |
| sureZeros | 8322 | 5 | — | 0120-giac-3.js |
| farFrom | 8328 | 8 | — | 0120-giac-3.js |
| halfUlp | 8337 | 1 | — | 0120-giac-3.js |
| keptValue | 8345 | 11 | — | 0120-giac-3.js |
| applyUnc | 8358 | 1 | — | 0120-giac-3.js |
| settlePM | 8363 | 1 | — | 0120-giac-3.js |
| settleUnc | 8368 | 23 | — | 0120-giac-3.js |
| pmRight | 8408 | 1 | — | 0120-giac-3.js |
| lossKind | 8409 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8424 | 1 | — | 0120-giac-3.js |
| lossFound | 8428 | 18 | — | 0120-giac-3.js |
| settleLoss | 8448 | 35 | — | 0120-giac-3.js |
| lossPreview | 8485 | 6 | — | 0120-giac-3.js |
| decParts | 8493 | 1 | — | 0120-giac-3.js |
| sigDigits | 8495 | 1 | — | 0120-giac-3.js |
| roundSig | 8497 | 1 | — | 0120-giac-3.js |
| decAgree | 8499 | 1 | — | 0120-giac-3.js |
| curPrecision | 8501 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8505 | 1 | — | 0120-giac-3.js |
| ansBack | 8521 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8539 | 1 | — | 0120-giac-3.js |
| bigGet | 8545 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8548 | 1 | — | 0120-giac-3.js |
| bigTried | 8549 | 1 | — | 0120-giac-3.js |
| hpGet | 8550 | 1 | — | 0120-giac-3.js |
| selUnc | 8554 | 5 | — | 0120-giac-3.js |
| lineUsable | 8560 | 1 | — | 0120-giac-3.js |
| refApprox | 8562 | 7 | — | 0120-giac-3.js |
| refineRefs | 8573 | 36 | — | 0120-giac-3.js |
| askExact | 8619 | 8 | — | 0120-giac-3.js |
| askValue | 8627 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8643 | 23 | — | 0120-giac-3.js |
| knowSure | 8668 | 26 | — | 0120-giac-3.js |
| sureRefs | 8695 | 6 | — | 0120-giac-3.js |
| lineAgain | 8706 | 1 | — | 0120-giac-3.js |
| ungrouped | 8707 | 1 | — | 0120-giac-3.js |
| bigExact | 8708 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8749 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8761 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8767 | 4 | — | 0120-giac-3.js |
| insertResult | 8772 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8811 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8820 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8822 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8828 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8829 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8837 | 1 | — | 0120-giac-3.js |
| renderHistory | 8845 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8884 | 4 | — | 0120-giac-3.js |
| drawOlder | 8888 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8903 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8907 | 12 | — | 0120-giac-3.js |
| historyItem | 8920 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8983 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9009 | 16 | — | 0120-giac-3.js |
| oneItems | 9032 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9033 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9034 | 11 | — | 0120-giac-3.js |
| oneLines | 9045 | 14 | — | 0120-giac-3.js |
| edgeFade | 9061 | 6 | — | 0120-giac-3.js |
| fadeSel | 9071 | 1 | — | 0120-giac-3.js |
| fadesIn | 9072 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9085 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9097 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9128 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9180 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9181 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9189 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9224 | 1 | — | 0120-giac-3.js |
| historyMenu | 9225 | 93 | — | 0120-giac-3.js |
| functionOfX | 9321 | 8 | — | 0120-giac-3.js |
| outerParens | 9330 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9349 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9408 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9418 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9428 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9441 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9446 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9458 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9460 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9473 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9476 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9496 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9502 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9503 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9510 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9540 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9541 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9545 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9563 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9681 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9729 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9920 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9982 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10017 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10038 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11152 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11166 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11169 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11175 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11176 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11193 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11197 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11198 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11210 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11220 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11282 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11322 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11455 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11497 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11504 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11505 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11517 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11518 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11519 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11520 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11526 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11552 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11566 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11573 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11589 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11658 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11700 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11709 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11718 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11727 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11737 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11753 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11761 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11767 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11783 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11788 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11800 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11801 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11803 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11806 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11812 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11825 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11826 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11828 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11835 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11853 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11864 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11869 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11890 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11900 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11910 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11917 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11925 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11926 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11975 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11979 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11989 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12038 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12056 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12057 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12058 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12059 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12062 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12067 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12074 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12077 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12090 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12092 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12103 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12111 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12139 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12141 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12155 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12171 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12205 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12219 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12226 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12227 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12239 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12244 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12406 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12416 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12434 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12443 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12464 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12470 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12491 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12497 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12507 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12522 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12554 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12559 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12598 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12628 | 4 | — | 0150-a-line-of-the.js |
| layers | 12632 | 17 | — | 0150-a-line-of-the.js |
| panel | 12651 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12696 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12771 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12779 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12796 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12847 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12877 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12904 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12909 | 14 | — | 0160-examples.js |
| runStarter | 12923 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12933 | 1 | — | 0160-examples.js |
| useExample | 13075 | 4 | — | 0160-examples.js |
| openExamples | 13079 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13115 | 8 | — | 0170-catalogs.js |
| readCatalog | 13130 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13185 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13193 | 7 | — | 0170-catalogs.js |
| catName | 13241 | 1 | — | 0170-catalogs.js |
| openCatalog | 13403 | 68 | — | 0170-catalogs.js |
| localName | 13476 | 8 | — | 0170-catalogs.js |
| catalogRow | 13484 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13524 | 6 | — | 0170-catalogs.js |
| argSep | 13532 | 1 | — | 0170-catalogs.js |
| syntaxText | 13533 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13544 | 4 | — | 0170-catalogs.js |
| useItem | 13548 | 5 | — | 0170-catalogs.js |
| unitText | 13591 | 5 | — | 0170-catalogs.js |
| loadSugData | 13596 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13603 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13631 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13647 | 15 | — | 0170-catalogs.js |
| unitsIn | 13664 | 14 | — | 0170-catalogs.js |
| unitNote | 13678 | 1 | — | 0170-catalogs.js |
| conversionChips | 13716 | 13 | — | 0170-catalogs.js |
| nameChips | 13731 | 40 | — | 0170-catalogs.js |
| unitCategory | 13772 | 4 | — | 0170-catalogs.js |
| showSuggest | 13776 | 11 | — | 0170-catalogs.js |
| applySuggest | 13788 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13815 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13857 | 62 | — | 0170-catalogs.js |
| argContext | 13925 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13943 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13980 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14012 | 1 | — | 0180-plot.js |
| topParts | 14014 | 12 | — | 0180-plot.js |
| topEquals | 14027 | 9 | — | 0180-plot.js |
| polarText | 14037 | 1 | — | 0180-plot.js |
| lineItems | 14039 | 28 | — | 0180-plot.js |
| equal2dKey | 14071 | 1 | — | 0180-plot.js |
| equal2dFor | 14072 | 9 | — | 0180-plot.js |
| plotItems | 14081 | 7 | — | 0180-plot.js |
| itemDefines | 14091 | 1 | — | 0180-plot.js |
| boxKind | 14106 | 1 | — | 0180-plot.js |
| tRange | 14108 | 1 | — | 0180-plot.js |
| sampleCurve | 14110 | 28 | — | 0180-plot.js |
| marchCells | 14140 | 48 | — | 0180-plot.js |
| gridAxis | 14188 | 1 | — | 0180-plot.js |
| computeImplicit | 14190 | 50 | — | 0180-plot.js |
| implicitWindow | 14241 | 8 | — | 0180-plot.js |
| shownExpr | 14252 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14264 | 1 | — | 0190-sliders.js |
| fkLetters | 14267 | 4 | — | 0190-sliders.js |
| sliderLetters | 14271 | 10 | — | 0190-sliders.js |
| withSliders | 14282 | 4 | — | 0190-sliders.js |
| sliderOf | 14289 | 9 | — | 0190-sliders.js |
| sliderSet | 14298 | 5 | — | 0190-sliders.js |
| sliderValues | 14303 | 5 | — | 0190-sliders.js |
| sliderShown | 14308 | 1 | — | 0190-sliders.js |
| sliderBox | 14311 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14439 | 22 | — | 0190-sliders.js |
| sliderGif | 14463 | 39 | — | 0190-sliders.js |
| frameWithBand | 14503 | 12 | — | 0190-sliders.js |
| closedCurve | 14517 | 6 | — | 0190-sliders.js |
| selfCrossings | 14529 | 35 | — | 0190-sliders.js |
| crossesItself | 14564 | 40 | — | 0190-sliders.js |
| polarCover | 14613 | 42 | — | 0190-sliders.js |
| overlapShare | 14655 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14695 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14726 | 1 | — | 0190-sliders.js |
| curveValue | 14727 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14748 | 23 | — | 0190-sliders.js |
| computeCurves | 14771 | 12 | — | 0190-sliders.js |
| curvesBox | 14784 | 8 | — | 0190-sliders.js |
| drawCurves | 14792 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14812 | 10 | — | 0190-sliders.js |
| openPlot | 14822 | 213 | — | 0190-sliders.js |
| openPlotWith | 15043 | 30 | — | 0190-sliders.js |
| askEngine | 15078 | 4 | — | 0190-sliders.js |
| askNumber | 15087 | 4 | — | 0190-sliders.js |
| askText | 15093 | 1 | — | 0190-sliders.js |
| withoutC | 15097 | 8 | — | 0190-sliders.js |
| applyPending | 15106 | 45 | — | 0190-sliders.js |
| compute | 15151 | 98 | — | 0190-sliders.js |
| autoView | 15249 | 50 | — | 0190-sliders.js |
| ctlRoom | 15300 | 4 | — | 0190-sliders.js |
| withoutRoom | 15305 | 5 | — | 0190-sliders.js |
| gifRoom | 15311 | 5 | — | 0190-sliders.js |
| niceStep | 15316 | 6 | — | 0190-sliders.js |
| fmt | 15323 | 7 | — | 0190-sliders.js |
| gridValues | 15332 | 8 | — | 0190-sliders.js |
| viewOk | 15341 | 4 | — | 0190-sliders.js |
| draw | 15345 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15456 | 27 | — | 0190-sliders.js |
| shortValue | 15485 | 10 | — | 0190-sliders.js |
| zoom | 15495 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15526 | 134 | — | 0190-sliders.js |
| showPoint | 15660 | 22 | — | 0190-sliders.js |
| setItems | 15683 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15715 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15763 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15764 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15769 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15785 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15789 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15790 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15805 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15834 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15848 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15873 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15940 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15941 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15943 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15947 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15959 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15973 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15979 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15988 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16014 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16032 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16056 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16068 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16077 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16080 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16082 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16090 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16110 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16133 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16141 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16143 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16157 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16183 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16185 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16191 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16214 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16216 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16236 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16259 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16265 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16272 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16294 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16325 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16331 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16341 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16373 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16393 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16395 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16405 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16423 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16431 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16438 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16455 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16467 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16480 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16482 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16487 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16493 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16494 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16496 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16497 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16504 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16514 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16522 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16574 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16595 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16600 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16608 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16623 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16655 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16724 | 65 | — | 0230-area.js |
| syncAreaBox | 16790 | 8 | — | 0230-area.js |
| setAreaOpen | 16800 | 11 | — | 0230-area.js |
| revToggled | 16813 | 11 | — | 0230-area.js |
| revFailed | 16832 | 6 | — | 0230-area.js |
| revLit | 16838 | 1 | — | 0230-area.js |
| revTo3d | 16839 | 25 | — | 0230-area.js |
| revHint | 16866 | 13 | — | 0230-area.js |
| revReady | 16881 | 7 | — | 0230-area.js |
| buildShapes | 16892 | 27 | — | 0230-area.js |
| buildShapes2d | 16919 | 1 | — | 0230-area.js |
| drawShape2d | 16922 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16934 | 23 | — | 0230-area.js |
| areaG | 16957 | 1 | — | 0230-area.js |
| areaTyped | 16961 | 1 | — | 0230-area.js |
| areaPairChanged | 16962 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17034 | 16 | — | 0230-area.js |
| findCrossings | 17054 | 44 | — | 0230-area.js |
| crossingsOver | 17101 | 12 | — | 0230-area.js |
| short | 17114 | 1 | — | 0230-area.js |
| splitRoots | 17116 | 8 | — | 0230-area.js |
| computeArea | 17127 | 12 | — | 0230-area.js |
| areaNotDrawn | 17140 | 10 | — | 0230-area.js |
| areaKey | 17151 | 4 | — | 0230-area.js |
| showAreaMode | 17155 | 7 | — | 0230-area.js |
| setAreaMode | 17162 | 11 | — | 0230-area.js |
| revealArea | 17174 | 9 | — | 0230-area.js |
| computeAreaOnly | 17184 | 95 | — | 0230-area.js |
| seriesY | 17281 | 11 | — | 0230-area.js |
| drawArea | 17292 | 88 | — | 0230-area.js |
| fmtK | 17381 | 5 | — | 0230-area.js |
| revState | 17387 | 4 | — | 0230-area.js |
| revUndoable | 17391 | 12 | — | 0230-area.js |
| revRestore | 17403 | 7 | — | 0230-area.js |
| revOpen | 17411 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17430 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17431 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17433 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17438 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17450 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17453 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17466 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17481 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17530 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17537 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17544 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17555 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17578 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17599 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17613 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17623 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17627 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17682 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17684 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17830 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17857 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17948 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18094 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18126 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18139 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18155 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18156 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18158 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18170 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18183 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18190 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18194 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18205 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18411 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18428 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18594 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18612 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18615 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18639 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18659 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18666 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18691 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18704 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18770 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18883 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18918 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18931 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18961 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18983 | 1 | — | 0260-volume.js |
| shapeTo3d | 18985 | 7 | — | 0260-volume.js |
| buildVolume3d | 18992 | 146 | — | 0260-volume.js |
| volumeAuto | 19140 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19152 | 7 | — | 0260-volume.js |
| drawSphere | 19161 | 26 | — | 0260-volume.js |
| clearVolume | 19188 | 8 | — | 0260-volume.js |
| setVolumeShade | 19198 | 15 | — | 0260-volume.js |
| solidNow | 19221 | 7 | — | 0260-volume.js |
| showSolidValues | 19228 | 17 | — | 0260-volume.js |
| solidRefresh | 19246 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19251 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19258 | 30 | — | 0260-volume.js |
| volumeSetup | 19289 | 10 | — | 0260-volume.js |
| realRegion | 19309 | 10 | — | 0260-volume.js |
| findRealRegion | 19319 | 58 | — | 0260-volume.js |
| signChanges | 19378 | 9 | — | 0260-volume.js |
| polar | 19387 | 1 | — | 0260-volume.js |
| regionExpr | 19390 | 6 | — | 0260-volume.js |
| regionNumeric | 19398 | 10 | — | 0260-volume.js |
| regionDigits | 19409 | 1 | — | 0260-volume.js |
| regionExact | 19415 | 1 | — | 0260-volume.js |
| regionIntegral | 19418 | 8 | — | 0260-volume.js |
| aboutValue | 19427 | 1 | — | 0260-volume.js |
| computeVolume | 19430 | 32 | — | 0260-volume.js |
| encOffer | 19465 | 9 | — | 0260-volume.js |
| computeSurface | 19476 | 71 | — | 0260-volume.js |
| encD | 19570 | 1 | — | 0260-volume.js |
| encGrid | 19572 | 5 | — | 0260-volume.js |
| encParts | 19578 | 22 | — | 0260-volume.js |
| encEdge | 19602 | 14 | — | 0260-volume.js |
| nearSimples | 19617 | 12 | — | 0260-volume.js |
| nearSimple | 19629 | 1 | — | 0260-volume.js |
| shiftSq | 19631 | 1 | — | 0260-volume.js |
| encValues | 19633 | 1 | — | 0260-volume.js |
| encRound | 19635 | 39 | — | 0260-volume.js |
| encRect | 19676 | 33 | — | 0260-volume.js |
| encSum | 19711 | 28 | — | 0260-volume.js |
| encNumeric | 19741 | 6 | — | 0260-volume.js |
| encText | 19748 | 12 | — | 0260-volume.js |
| encExpr | 19762 | 13 | — | 0260-volume.js |
| encIntegral | 19777 | 20 | — | 0260-volume.js |
| encRegion | 19800 | 34 | — | 0260-volume.js |
| computeEnclosed | 19835 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19925 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19926 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19939 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19951 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19972 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19974 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20074 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20147 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20164 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20164 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20166 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20174 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20189 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20197 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20203 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20238 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20248 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20260 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20344 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20350 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20359 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20438 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20440 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20449 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20474 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20505 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20571 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20591 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20604 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20615 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20616 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20622 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20680 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20685 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20722 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20736 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20737 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20743 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20767 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20776 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20811 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20818 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20821 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20828 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20846 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20853 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20881 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20887 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20888 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21078 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21091 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21141 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21149 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21165 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21199 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21217 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21218 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21225 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21231 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21243 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21248 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21263 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21282 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21303 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21353 | 10 | — | 0290-3d-plot-1.js |
| labText | 21364 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21367 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21368 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21379 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21394 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21399 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21418 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21433 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21462 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21464 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21466 | 1 | — | 0290-3d-plot-1.js |
| digits | 21468 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21478 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21482 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21489 | 29 | — | 0290-3d-plot-1.js |
| digText | 21519 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21528 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21530 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21532 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21536 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21548 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21628 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21637 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21653 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21660 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21833 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21860 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21889 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21910 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21922 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21935 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21948 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22006 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22009 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22038 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22116 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22147 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22188 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22233 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22240 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22246 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22255 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22260 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22266 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22267 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22268 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22272 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22273 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22274 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22282 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22334 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22358 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22415 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22445 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22478 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22502 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22509 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22568 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22575 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22786 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22805 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22848 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22851 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22852 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22854 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22858 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22864 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22979 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23028 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23048 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23183 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23196 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23253 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23374 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23539 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23582 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23783 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23804 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23806 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23817 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23836 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23867 | 1 | — | 0310-3d-plot-3.js |
| pp | 23869 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23872 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23879 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23889 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23896 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23934 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23974 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23982 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23989 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24019 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24021 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24028 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24045 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24059 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24134 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24249 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24319 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24348 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24401 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24426 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24485 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24497 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24749 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24753 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25540 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25553 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25574 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25605 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25825 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25826 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25828 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25837 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25838 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25840 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25843 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25844 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25850 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25861 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25862 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25875 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25908 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25922 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25942 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25965 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25989 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26009 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26026 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26031 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26037 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26051 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26052 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26069 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26095 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26109 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26133 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26146 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26173 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26716 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26722 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26726 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26727 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26728 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26734 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26753 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26811 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26815 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26821 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26829 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26842 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27047 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27104 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27107 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27110 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27111 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27112 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27138 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27145 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27157 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27166 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27186 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27209 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27215 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27219 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27238 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27276 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27320 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27354 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27356 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27357 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27363 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27365 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27377 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27390 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27402 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27413 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27432 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27445 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27467 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27474 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27486 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27491 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27536 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27564 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27579 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27627 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27875 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27900 | 14 | — | 0380-user-definitions.js |
| noteNames | 27915 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27934 | 8 | — | 0380-user-definitions.js |
| noArgument | 27943 | 1 | — | 0380-user-definitions.js |
| savedForm | 27945 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27950 | 30 | — | 0380-user-definitions.js |
| renameDef | 27984 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27995 | 5 | — | 0380-user-definitions.js |
| defsNow | 28033 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28039 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28055 | 1 | — | 0380-user-definitions.js |
| openDefs | 28056 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28211 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28219 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28238 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28266 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28276 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28277 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28286 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28297 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28307 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28351 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28372 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28384 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28397 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28410 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28411 | 28 | — | 0400-history-search-selection.js |
| selKey | 28444 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28445 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28469 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28494 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28502 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28531 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28539 | 12 | — | 0400-history-search-selection.js |
| selMore | 28551 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28624 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28629 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28641 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28642 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28658 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28667 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28697 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28711 | 7 | — | 0410-memory-keys.js |
| showMemory | 28718 | 11 | — | 0410-memory-keys.js |
| memOp | 28735 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28754 | 1 | — | 0410-memory-keys.js |
| memRecall | 28763 | 3 | — | 0410-memory-keys.js |
| memAdd | 28768 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28838 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28852 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28869 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28874 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28891 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28901 | 5 | — | 0420-what-is-new.js |
| CARDS | 28908 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28916 | 5 | — | 0420-what-is-new.js |
| closeNews | 28923 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28924 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28968 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28991 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28992 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28995 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29006 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29008 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29036 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29042 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29050 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29055 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29064 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29114 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29116 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29132 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29142 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29152 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29160 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29162 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29183 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29205 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29223 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29232 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29249 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29252 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29258 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29267 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29277 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29288 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29313 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29317 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29324 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29345 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29346 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29360 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29366 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29372 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29387 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29491 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29498 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29526 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29532 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29541 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29548 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29555 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29561 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29566 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29571 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29572 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29573 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29582 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29587 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29598 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29605 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29629 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29632 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29649 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29680 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29690 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29695 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29698 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29701 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29705 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29716 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29735 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29957 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29974 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29976 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29984 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29988 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29995 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30004 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30011 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30018 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30041 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30042 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30046 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30058 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30072 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30134 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30167 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30254 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30267 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30304 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30306 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30308 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30311 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30318 | 1 | — | 0440-everyday-calculations.js |
| grown | 30321 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30323 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30402 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30404 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30443 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30453 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30457 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30459 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30462 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30468 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30469 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30470 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30472 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30474 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30487 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30491 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30492 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30496 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30555 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30565 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30575 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30673 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30747 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30796 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30873 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30917 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30927 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30987 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30994 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30996 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31017 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31020 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31023 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31024 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31070 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31085 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31089 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31095 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31101 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31148 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31164 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31166 | 5 | — | 0460-statistics-1.js |
| statNum | 31172 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31187 | 5 | — | 0460-statistics-1.js |
| statVal | 31196 | 4 | — | 0460-statistics-1.js |
| statPlain | 31208 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31219 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31231 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31243 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31256 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31263 | 4 | — | 0460-statistics-1.js |
| statMedian | 31273 | 1 | — | 0460-statistics-1.js |
| statSum | 31277 | 5 | — | 0460-statistics-1.js |
| statOne | 31283 | 17 | — | 0460-statistics-1.js |
| allSame | 31303 | 1 | — | 0460-statistics-1.js |
| statLine | 31306 | 17 | — | 0460-statistics-1.js |
| statR2 | 31325 | 10 | — | 0460-statistics-1.js |
| statModels | 31336 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31453 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31467 | 1 | — | 0460-statistics-1.js |
| notePut | 31468 | 1 | — | 0460-statistics-1.js |
| noteSum | 31469 | 1 | — | 0460-statistics-1.js |
| cellPut | 31472 | 1 | — | 0460-statistics-1.js |
| cellSum | 31473 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31474 | 21 | — | 0460-statistics-1.js |
| slipKey | 31523 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31525 | 155 | — | 0460-statistics-1.js |
| importDecode | 31697 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31715 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31736 | 7 | — | 0460-statistics-1.js |
| importParse | 31744 | 33 | — | 0460-statistics-1.js |
| importFailText | 31777 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31791 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31806 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31882 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31906 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31912 | 2 | — | 0460-statistics-1.js |
| noteWord | 31916 | 1 | — | 0460-statistics-1.js |
| noteUses | 31918 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31932 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32622 | 9 | — | 0470-statistics-2.js |
| DISTS | 32632 | 7 | — | 0470-statistics-2.js |
| distCheck | 32641 | 7 | — | 0470-statistics-2.js |
| distPdf | 32649 | 14 | — | 0470-statistics-2.js |
| distMoments | 32684 | 7 | — | 0470-statistics-2.js |
| distRange | 32691 | 8 | — | 0470-statistics-2.js |
| distExpr | 32705 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32720 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32740 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32783 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32811 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32827 | 8 | — | 0470-statistics-2.js |
| tickNum | 32835 | 1 | — | 0470-statistics-2.js |
| binStep | 32839 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32850 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32852 | 1 | — | 0470-statistics-2.js |
| statsNow | 32858 | 1 | — | 0470-statistics-2.js |
| statsWith | 32865 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32877 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32900 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32914 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33668 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33674 | 5 | — | 0470-statistics-2.js |
| unitKind | 33689 | 1 | — | 0470-statistics-2.js |
| convUnits | 33692 | 1 | — | 0470-statistics-2.js |
| unitShort | 33694 | 1 | — | 0470-statistics-2.js |
| unitName | 33696 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33698 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33699 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33701 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33703 | 4 | — | 0470-statistics-2.js |
| plainText | 33713 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33715 | 6 | — | 0470-statistics-2.js |
| currencySign | 33722 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33729 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33731 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33734 | 1 | — | 0470-statistics-2.js |
| unitParts | 33736 | 12 | — | 0470-statistics-2.js |
| unitWords | 33749 | 1 | — | 0470-statistics-2.js |
| unitFind | 33751 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33773 | 33 | — | 0470-statistics-2.js |
| openConverter | 33808 | 5 | — | 0470-statistics-2.js |
| convertPane | 33820 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33827 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34291 | 1 | — | 0480-tools-1.js |
| toolMatches | 34292 | 6 | — | 0480-tools-1.js |
| toolTexts | 34303 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34316 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34325 | 4 | — | 0480-tools-1.js |
| toolMoment | 34334 | 1 | — | 0480-tools-1.js |
| toolCopy | 34335 | 1 | — | 0480-tools-1.js |
| toolKeep | 34336 | 1 | — | 0480-tools-1.js |
| toolMemo | 34338 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34339 | 1 | — | 0480-tools-1.js |
| itApi | 34340 | 8 | — | 0480-tools-1.js |
| loadCAD | 34349 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34355 | 4 | — | 0480-tools-1.js |
| cadApi | 34359 | 12 | — | 0480-tools-1.js |
| openCAD | 34371 | 4 | — | 0480-tools-1.js |
| pickCad | 34377 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34402 | 8 | — | 0480-tools-1.js |
| cadArrived | 34410 | 26 | — | 0480-tools-1.js |
| loadAR | 34437 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34440 | 4 | — | 0480-tools-1.js |
| arApi | 34446 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34453 | 3 | — | 0480-tools-1.js |
| loadTech | 34459 | 4 | — | 0480-tools-1.js |
| jsonOf | 34463 | 1 | — | 0480-tools-1.js |
| techApi | 34464 | 23 | — | 0480-tools-1.js |
| openTech | 34487 | 3 | — | 0480-tools-1.js |
| openToolLine | 34491 | 1 | — | 0480-tools-1.js |
| itKindOf | 34496 | 17 | — | 0480-tools-1.js |
| itWork | 34513 | 4 | — | 0480-tools-1.js |
| itPreview | 34518 | 8 | — | 0480-tools-1.js |
| itCommit | 34527 | 13 | — | 0480-tools-1.js |
| updateItBand | 34543 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34559 | 3 | — | 0480-tools-1.js |
| useTool | 34562 | 11 | — | 0480-tools-1.js |
| toolRow | 34573 | 5 | — | 0480-tools-1.js |
| openTools | 34578 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34644 | 2 | — | 0480-tools-1.js |
| PV | 34647 | 23 | — | 0480-tools-1.js |
| PHYS | 34672 | 146 | — | 0480-tools-1.js |
| sigDigits | 34819 | 8 | — | 0480-tools-1.js |
| sigRound | 34831 | 17 | — | 0480-tools-1.js |
| unitShow | 34849 | 1 | — | 0480-tools-1.js |
| supNum | 34850 | 1 | — | 0480-tools-1.js |
| unitDim | 34853 | 8 | — | 0480-tools-1.js |
| closedExpr | 34864 | 1 | — | 0480-tools-1.js |
| physValue | 34865 | 16 | — | 0480-tools-1.js |
| physParse | 34882 | 6 | — | 0480-tools-1.js |
| physAsk | 34901 | 1 | — | 0480-tools-1.js |
| physGate | 34903 | 21 | — | 0480-tools-1.js |
| physSolve | 34924 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34976 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35173 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35174 | 1 | — | 0480-tools-1.js |
| prRng | 35177 | 5 | — | 0480-tools-1.js |
| prGcd | 35182 | 1 | — | 0480-tools-1.js |
| prQ | 35183 | 1 | — | 0480-tools-1.js |
| prQtext | 35184 | 1 | — | 0480-tools-1.js |
| prPoly | 35187 | 9 | — | 0480-tools-1.js |
| prMake | 35197 | 75 | — | 0480-tools-1.js |
| prSteps | 35273 | 1 | — | 0480-tools-1.js |
| prAsk | 35274 | 6 | — | 0480-tools-1.js |
| prAnswer | 35281 | 8 | — | 0480-tools-1.js |
| prParts | 35290 | 7 | — | 0480-tools-1.js |
| prJudge | 35298 | 23 | — | 0480-tools-1.js |
| prHint | 35322 | 11 | — | 0480-tools-1.js |
| prRedo | 35333 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35334 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35335 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35339 | 2 | — | 0480-tools-1.js |
| prIsIT | 35341 | 1 | — | 0480-tools-1.js |
| prSub | 35342 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35343 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35344 | 76 | — | 0480-tools-1.js |
| prAskIT | 35420 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35446 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35458 | 18 | — | 0480-tools-1.js |
| prHintIT | 35477 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35505 | 32 | — | 0480-tools-1.js |
| itGoName | 35653 | 6 | — | 0490-tools-2.js |
| itGo | 35659 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35664 | 23 | — | 0490-tools-2.js |
| openITIndex | 35687 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35701 | 13 | — | 0490-tools-2.js |
| prPrint | 35714 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35724 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35834 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35918 | 1 | — | 0490-tools-2.js |
| cardOf | 35927 | 1 | — | 0490-tools-2.js |
| levelName | 35928 | 1 | — | 0490-tools-2.js |
| openLearn | 35929 | 30 | — | 0490-tools-2.js |
| cardGraph | 35960 | 37 | — | 0490-tools-2.js |
| cardExample | 36001 | 18 | — | 0490-tools-2.js |
| cardSection | 36019 | 1 | — | 0490-tools-2.js |
| symLearned | 36036 | 1 | — | 0490-tools-2.js |
| symDictInto | 36037 | 25 | — | 0490-tools-2.js |
| symExample | 36066 | 7 | — | 0490-tools-2.js |
| symSlider | 36074 | 28 | — | 0490-tools-2.js |
| openSymCard | 36103 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36130 | 33 | — | 0490-tools-2.js |
| openCard | 36164 | 34 | — | 0490-tools-2.js |
| autoArgs | 36199 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36200 | 27 | — | 0490-tools-2.js |
| keyWhere | 36231 | 8 | — | 0490-tools-2.js |
| howShown | 36239 | 1 | — | 0490-tools-2.js |
| howGo | 36240 | 1 | — | 0490-tools-2.js |
| howRow | 36241 | 9 | — | 0490-tools-2.js |
| cardForLine | 36251 | 24 | — | 0490-tools-2.js |
| cardKeys | 36276 | 1 | — | 0490-tools-2.js |
| cardHow | 36281 | 7 | — | 0490-tools-2.js |
| lsE | 36289 | 1 | — | 0490-tools-2.js |
| lsS | 36290 | 1 | — | 0490-tools-2.js |
| ownText | 36292 | 1 | — | 0490-tools-2.js |
| lessonFill | 36303 | 10 | — | 0490-tools-2.js |
| prHow | 36315 | 1 | — | 0490-tools-2.js |
| unitSheet | 36318 | 10 | — | 0490-tools-2.js |
| newestLine | 36331 | 1 | — | 0490-tools-2.js |
| openToolId | 36332 | 1 | — | 0490-tools-2.js |
| open3dTry | 36333 | 7 | — | 0490-tools-2.js |
| needLine | 36340 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36341 | 36 | — | 0490-tools-2.js |
| openAppCard | 36377 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36396 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36401 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36409 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36421 | 8 | — | 0500-lists.js |
| openLists | 36429 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36453 | 2 | — | 0510-result-actions.js |
| copyActs | 36455 | 1 | — | 0510-result-actions.js |
| valueSheet | 36456 | 6 | — | 0510-result-actions.js |
| resultSheet | 36470 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36483 | 7 | — | 0510-result-actions.js |
| keepResult | 36498 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36508 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36684 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36892 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36934 | 1 | — | 0520-settings.js |
| updateChips | 36935 | 12 | — | 0520-settings.js |
| fitBar | 36955 | 6 | — | 0520-settings.js |
| fitEntry | 36980 | 27 | — | 0520-settings.js |
| fieldInSight | 37009 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37019 | 10 | — | 0520-settings.js |
| precisionOther | 37030 | 6 | — | 0520-settings.js |
| cycle | 37036 | 7 | — | 0520-settings.js |
| quickNow | 37047 | 1 | — | 0520-settings.js |
| quickSheet | 37048 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37070 | 6 | — | 0520-settings.js |
| saveSettings | 37081 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37099 | 5 | — | 0530-about.js |
| shareApp | 37105 | 6 | — | 0530-about.js |
| sendFeedback | 37113 | 9 | — | 0530-about.js |
| openAbout | 37122 | 51 | — | 0530-about.js |
| loadLicenses | 37174 | 10 | — | 0530-about.js |
| openLicenses | 37184 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37213 | 1 | — | 0540-pro.js |
| proPrompt | 37219 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37256 | 5 | — | 0540-pro.js |
| openTerms | 37264 | 1 | — | 0540-pro.js |
| cautionLine | 37270 | 4 | — | 0540-pro.js |
| joinSentences | 37275 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37280 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37292 | 1 | — | 0540-pro.js |
| PRO_LINE | 37294 | 24 | — | 0540-pro.js |
| PRO_INFO | 37319 | 32 | — | 0540-pro.js |
| proFeatures | 37355 | 7 | — | 0540-pro.js |
| proIco | 37385 | 6 | — | 0540-pro.js |
| freeFeatures | 37392 | 6 | — | 0540-pro.js |
| openPro | 37398 | 7 | — | 0540-pro.js |
| proStrip | 37409 | 18 | — | 0540-pro.js |
| fillPro | 37427 | 78 | — | 0540-pro.js |
| buyPro | 37505 | 4 | — | 0540-pro.js |
| restorePro | 37509 | 5 | — | 0540-pro.js |
| proChanged | 37515 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37531 | 30 | — | 0550-export.js |
| plainNumber | 37566 | 4 | — | 0550-export.js |
| clearHistImport | 37578 | 4 | histImport | 0550-export.js |
| importHistory | 37582 | 6 | histImport | 0550-export.js |
| csvContext | 37603 | 6 | — | 0550-export.js |
| readContext | 37609 | 13 | — | 0550-export.js |
| mapSnapshot | 37622 | 1 | — | 0550-export.js |
| fitFormOk | 37627 | 1 | — | 0550-export.js |
| histArith | 37628 | 1 | — | 0550-export.js |
| histValueOk | 37629 | 1 | — | 0550-export.js |
| saysExact | 37632 | 1 | — | 0550-export.js |
| keptValueOk | 37633 | 1 | — | 0550-export.js |
| histDec | 37641 | 1 | — | 0550-export.js |
| histKindCell | 37649 | 1 | — | 0550-export.js |
| histValueCell | 37657 | 1 | — | 0550-export.js |
| histSolFits | 37660 | 9 | — | 0550-export.js |
| histValueFits | 37672 | 21 | — | 0550-export.js |
| histToolFromFile | 37697 | 15 | — | 0550-export.js |
| exprForm | 37716 | 1 | — | 0550-export.js |
| histKeyExpr | 37717 | 1 | — | 0550-export.js |
| histFromComma | 37719 | 7 | — | 0550-export.js |
| histFromFile | 37730 | 6 | — | 0550-export.js |
| histExprFromFile | 37739 | 4 | — | 0550-export.js |
| histMinute | 37745 | 1 | — | 0550-export.js |
| histFileSame | 37758 | 23 | — | 0550-export.js |
| histAnswerKey | 37784 | 6 | — | 0550-export.js |
| histSameLine | 37793 | 2 | — | 0550-export.js |
| renumberRead | 37799 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37814 | 6 | — | 0550-export.js |
| parseHistoryFile | 37821 | 98 | — | 0550-export.js |
| histCsvKey | 37944 | 1 | — | 0550-export.js |
| readHistoryFile | 37953 | 85 | histPinned | 0550-export.js |
| historyFileText | 38042 | 1 | — | 0550-export.js |
| exportHistory | 38045 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38069 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38074 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38082 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38092 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38098 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38107 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38125 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38155 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38178 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38190 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38201 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38239 | 7 | — | 0570-back-pause.js |
| resetKeys | 38250 | 5 | — | 0570-back-pause.js |
| resetSheet | 38255 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38280 | 12 | — | 0570-back-pause.js |
| undoReady | 38294 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38298 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38300 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38303 | 7 | — | 0570-back-pause.js |
| resetAll | 38310 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38340 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38349 | 23 | — | 0570-back-pause.js |
| defsOf | 38372 | 1 | — | 0570-back-pause.js |
| namesGone | 38374 | 10 | — | 0570-back-pause.js |
| putBackLater | 38387 | 7 | — | 0570-back-pause.js |
| lostSheet | 38396 | 10 | — | 0570-back-pause.js |
| resetUndo | 38406 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38467 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38476 | 4 | — | 0570-back-pause.js |
| plainObj | 38480 | 1 | — | 0570-back-pause.js |
| keptInner | 38482 | 1 | — | 0570-back-pause.js |
| nameOk | 38484 | 1 | — | 0570-back-pause.js |
| textOk | 38485 | 1 | — | 0570-back-pause.js |
| defVarOk | 38486 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38487 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38490 | 2 | — | 0570-back-pause.js |
| backupValue | 38493 | 57 | — | 0570-back-pause.js |
| backupCheck | 38553 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38602 | 4 | — | 0570-back-pause.js |
| utf8Size | 38627 | 10 | — | 0570-back-pause.js |
| megabytes | 38637 | 1 | — | 0570-back-pause.js |
| groupedInt | 38638 | 1 | — | 0570-back-pause.js |
| backupOver | 38640 | 35 | — | 0570-back-pause.js |
| backupData | 38676 | 24 | — | 0570-back-pause.js |
| backupExport | 38700 | 31 | — | 0570-back-pause.js |
| backupSaved | 38732 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38746 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38764 | 13 | — | 0570-back-pause.js |
| backupArrived | 38778 | 7 | — | 0570-back-pause.js |
| backupSheet | 38786 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38816 | 1 | — | 0570-back-pause.js |
| defineEach | 38818 | 13 | — | 0570-back-pause.js |
| backupApply | 38831 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38882 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38883 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38916 | 3 | — | 0580-boot.js |
| activeSkin | 38919 | 1 | — | 0580-boot.js |
| skinFace | 38921 | 6 | — | 0580-boot.js |
| openSettingAt | 38928 | 8 | — | 0580-boot.js |
| openThemes | 38937 | 5 | — | 0580-boot.js |
| closeSkinTip | 38947 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38948 | 21 | skinTip | 0580-boot.js |
| tellBars | 38972 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38982 | 7 | — | 0580-boot.js |
| addKeyHint | 38990 | 4 | — | 0580-boot.js |
| syncKeyHints | 38994 | 6 | — | 0580-boot.js |
| fitKeyHints | 39002 | 13 | — | 0580-boot.js |
| applyTheme | 39016 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39047 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39072 | 19 | — | 0580-boot.js |
| chooseLanguage | 39094 | 5 | — | 0580-boot.js |
| langAutoLabel | 39100 | 5 | — | 0580-boot.js |
| langAutoNote | 39105 | 1 | — | 0580-boot.js |
| setLanguage | 39106 | 25 | — | 0580-boot.js |
| boot | 39155 | 29 | — | 0580-boot.js |
| startupMark | 39189 | 8 | — | 0580-boot.js |
| startEngine | 39197 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
