# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,284、ページの関数の一番上の関数 1,803、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24774 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32934 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31952 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26194 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5759 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33851 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24518 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27648 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29755 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14843 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36708 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18226 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26863 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23603 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9731 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20909 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35000 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22596 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21681 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18449 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12246 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23395 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31545 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28077 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19013 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34696 | 146 | tools | 0480-tools-1.js |
| revShells | 17705 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17969 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5058 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15547 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12416 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1887 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2882 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1709 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11473 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1894 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2387 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28258 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8846 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2849 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28371 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31824 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1891 | 57 | 2 | keepLine, releaseKept |
| histSel | 1869 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1896 | 8 | 2 | liveCell, liveCellOff |
| page | 2178 | 8 | 2 | setPage, settingsChanged |
| sugData | 13585 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1871 | 5 | 2 | memAdd, memOp |
| backupTip | 38905 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1869 | 4 | 2 | closeNews, showNews |
| fromBand | 1897 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5681 | 4 | 2 | commit, commitWork |
| stopping | 5681 | 4 | 2 | commit, commitWork |
| ansLater | 570 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38970 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 348 | 2 | 2 | hideToast, toast |
| histQuery | 1869 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1896 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1967 | 2 | 2 | autoFold, foldKeys |
| refitT | 865 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 949 | 1 | 2 | openSettings, saveSettings |
| livePending | 1895 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3603 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5681 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12905 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13585 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37599 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38213 | 1 | 2 | fileSaved, saveText |
| S | 914 | 81 | 1 | openSettings |
| NF | 981 | 46 | 1 | applyNumFmt |
| commaMode | 981 | 30 | 1 | applyNumFmt |
| engineReady | 3603 | 11 | 1 | startEngine |
| ansNos | 1727 | 10 | 1 | setAnsNos |
| PRO | 1267 | 6 | 1 | proChanged |
| dualKeys | 2387 | 6 | 1 | applyDualKeys |
| keysFolded | 2431 | 6 | 1 | foldKeys |
| rpnKeys | 2342 | 5 | 1 | buildKeypad |
| histTouching | 1910 | 4 | 1 | histTouchEnd |
| digitsSeen | 29171 | 4 | 1 | digitsMark |
| histReveal | 1900 | 3 | 1 | revealHistLine |
| pinch | 2027 | 3 | 1 | bindPinch |
| engineName | 37113 | 3 | 1 | startEngine |
| ansFromPage | 580 | 2 | 1 | setAnsFromPage |
| liveRes | 1895 | 2 | 1 | showPreview |
| progEl | 2559 | 2 | 1 | progBand |
| rpnEl | 2759 | 2 | 1 | rpnPaint |
| previewTimer | 3603 | 2 | 1 | exprChanged |
| busyTimer | 5681 | 2 | 1 | commitWork |
| flashTimer | 6052 | 2 | 1 | flashRecorded |
| iRad | 15958 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 341 | 1 | — | 0020-helpers.js |
| vibrate | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 7 | toastTimer | 0020-helpers.js |
| copyText | 394 | 4 | — | 0020-helpers.js |
| openUrl | 398 | 4 | — | 0020-helpers.js |
| manualLang | 412 | 1 | — | 0020-helpers.js |
| manualUrl | 413 | 1 | — | 0020-helpers.js |
| manualPdf | 414 | 1 | — | 0020-helpers.js |
| loadManual | 415 | 11 | — | 0020-helpers.js |
| openManualWeb | 427 | 4 | — | 0020-helpers.js |
| openManual | 432 | 13 | — | 0020-helpers.js |
| renderManual | 445 | 33 | — | 0020-helpers.js |
| manualGo | 478 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 536 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 586 | 1 | ansFromPage | 0030-bridge.js |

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
| givenExpr | 3569 | 24 | — | 0090-elements-2.js |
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
| noEndZeros | 4212 | 7 | — | 0090-elements-2.js |
| numberNodes | 4222 | 41 | — | 0090-elements-2.js |
| plainInto | 4264 | 14 | — | 0090-elements-2.js |
| groupText | 4284 | 14 | — | 0090-elements-2.js |
| mathWords | 4302 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4366 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4397 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4434 | 7 | — | 0090-elements-2.js |
| showResult | 4441 | 20 | — | 0090-elements-2.js |
| showReply | 4461 | 1 | — | 0090-elements-2.js |
| fitLines | 4464 | 34 | — | 0090-elements-2.js |
| isMathWord | 4501 | 1 | — | 0090-elements-2.js |
| mathResult | 4504 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4715 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4716 | 6 | — | 0090-elements-2.js |
| argName | 4802 | 8 | — | 0090-elements-2.js |
| argNames | 4810 | 1 | — | 0090-elements-2.js |
| kindText | 4811 | 7 | — | 0090-elements-2.js |
| localMessage | 4820 | 16 | — | 0090-elements-2.js |
| sayable | 4844 | 1 | — | 0090-elements-2.js |
| POLE | 4845 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4846 | 1 | — | 0090-elements-2.js |
| typedCall | 4848 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4852 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4863 | 1 | — | 0100-giac-1.js |
| casKind | 4867 | 4 | — | 0100-giac-1.js |
| lateReply | 4871 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4873 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4886 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4887 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4897 | 7 | — | 0100-giac-1.js |
| casHint | 4905 | 13 | — | 0100-giac-1.js |
| casLoad | 4921 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4925 | 9 | — | 0100-giac-1.js |
| casFailText | 4936 | 1 | — | 0100-giac-1.js |
| casPlain | 4943 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4944 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4949 | 6 | — | 0100-giac-1.js |
| casChecks | 4958 | 1 | — | 0100-giac-1.js |
| casSame | 4959 | 1 | — | 0100-giac-1.js |
| casClose | 4959 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4960 | 1 | — | 0100-giac-1.js |
| casCheck | 4960 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4967 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4997 | 21 | — | 0100-giac-1.js |
| casAngled | 5023 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5029 | 16 | — | 0100-giac-1.js |
| casSigned | 5048 | 9 | — | 0100-giac-1.js |
| casTry | 5058 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5206 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5229 | 64 | — | 0100-giac-1.js |
| whyNone | 5294 | 6 | — | 0100-giac-1.js |
| topArgs | 5301 | 10 | — | 0100-giac-1.js |
| orderNote | 5313 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5316 | 1 | — | 0100-giac-1.js |
| engineForm | 5317 | 1 | — | 0100-giac-1.js |
| exactAgain | 5328 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5339 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5377 | 15 | — | 0100-giac-1.js |
| quantityName | 5392 | 1 | — | 0100-giac-1.js |
| dimText | 5394 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5406 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5416 | 11 | — | 0100-giac-1.js |
| targetOf | 5428 | 19 | — | 0100-giac-1.js |
| dimSum | 5448 | 1 | — | 0100-giac-1.js |
| powersOf | 5449 | 1 | — | 0100-giac-1.js |
| sourceOf | 5451 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5470 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5471 | 1 | — | 0100-giac-1.js |
| otherKind | 5472 | 1 | — | 0100-giac-1.js |
| nearKind | 5475 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5531 | 25 | — | 0100-giac-1.js |
| showPreview | 5564 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5576 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5577 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5578 | 39 | — | 0100-giac-1.js |
| inchHint | 5620 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5634 | 1 | — | 0100-giac-1.js |
| symbolNote | 5637 | 21 | — | 0100-giac-1.js |
| inNote | 5659 | 4 | — | 0100-giac-1.js |
| inchNote | 5663 | 10 | — | 0100-giac-1.js |
| cutMessage | 5674 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5696 | 1 | — | 0100-giac-1.js |
| fieldStep | 5697 | 1 | — | 0100-giac-1.js |
| later | 5698 | 1 | — | 0100-giac-1.js |
| waits | 5699 | 1 | — | 0100-giac-1.js |
| commit | 5720 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5739 | 5 | — | 0100-giac-1.js |
| unanswered | 5746 | 7 | — | 0100-giac-1.js |
| exactCame | 5756 | 3 | — | 0100-giac-1.js |
| commitWork | 5759 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6044 | 1 | — | 0100-giac-1.js |
| keptStale | 6045 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6049 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6053 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6063 | 12 | — | 0100-giac-1.js |
| keepLine | 6075 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6116 | 20 | — | 0100-giac-1.js |
| releaseKept | 6138 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6170 | 1 | — | 0100-giac-1.js |
| keptCut | 6177 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6228 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6253 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6286 | 16 | — | 0100-giac-1.js |
| definitionKept | 6304 | 23 | — | 0100-giac-1.js |
| definitionMade | 6327 | 11 | — | 0100-giac-1.js |
| setInput | 6338 | 12 | — | 0100-giac-1.js |
| hasAns | 6356 | 1 | — | 0110-giac-2.js |
| ansResolved | 6357 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6378 | 7 | — | 0110-giac-2.js |
| announce | 6410 | 7 | — | 0110-giac-2.js |
| formBoxes | 6443 | 1 | — | 0110-giac-2.js |
| cfRow | 6445 | 1 | — | 0110-giac-2.js |
| cfCol | 6446 | 1 | — | 0110-giac-2.js |
| cfOp | 6447 | 1 | — | 0110-giac-2.js |
| cfBig | 6448 | 1 | — | 0110-giac-2.js |
| cfT | 6449 | 1 | — | 0110-giac-2.js |
| cfLbl | 6450 | 1 | — | 0110-giac-2.js |
| textWidth | 6550 | 1 | — | 0110-giac-2.js |
| cfTeX | 6552 | 1 | — | 0110-giac-2.js |
| renderTeX | 6553 | 4 | — | 0110-giac-2.js |
| scanBox | 6561 | 11 | — | 0110-giac-2.js |
| boxText | 6573 | 5 | — | 0110-giac-2.js |
| asUnknown | 6581 | 5 | — | 0110-giac-2.js |
| formUnknown | 6589 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6591 | 9 | — | 0110-giac-2.js |
| formVar | 6601 | 5 | — | 0110-giac-2.js |
| formValue | 6606 | 10 | — | 0110-giac-2.js |
| eqNames | 6617 | 4 | — | 0110-giac-2.js |
| countEq | 6621 | 1 | — | 0110-giac-2.js |
| formProblems | 6623 | 36 | — | 0110-giac-2.js |
| formMissing | 6660 | 9 | — | 0110-giac-2.js |
| openForm | 6670 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6793 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6855 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6879 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6929 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6933 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6968 | 7 | — | 0110-giac-2.js |
| showCellPos | 6975 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6980 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7009 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7019 | 1 | — | 0110-giac-2.js |
| buildEquations | 7020 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7054 | 2 | — | 0110-giac-2.js |
| removeEquation | 7056 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7067 | 6 | — | 0110-giac-2.js |
| eqSide | 7074 | 5 | — | 0110-giac-2.js |
| solveExpr | 7079 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7093 | 4 | — | 0110-giac-2.js |
| closeForm | 7097 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7109 | 4 | — | 0110-giac-2.js |
| focusBox | 7116 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7125 | 11 | — | 0110-giac-2.js |
| formEnter | 7139 | 17 | — | 0110-giac-2.js |
| formChanged | 7156 | 68 | — | 0110-giac-2.js |
| revealResult | 7228 | 14 | — | 0110-giac-2.js |
| formInsert | 7243 | 17 | — | 0110-giac-2.js |
| formCalculate | 7260 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7293 | 8 | — | 0110-giac-2.js |
| formRestore | 7301 | 8 | — | 0110-giac-2.js |
| formRemember | 7310 | 19 | — | 0110-giac-2.js |
| keepDraft | 7332 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7337 | 5 | — | 0110-giac-2.js |
| formStep | 7343 | 14 | — | 0110-giac-2.js |
| formClear | 7357 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7368 | 23 | — | 0110-giac-2.js |
| matrixCells | 7392 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7402 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7415 | 8 | — | 0110-giac-2.js |
| tableIn | 7432 | 18 | — | 0110-giac-2.js |
| splitRow | 7450 | 1 | — | 0110-giac-2.js |
| pasteValue | 7466 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7474 | 10 | — | 0110-giac-2.js |
| pastedValues | 7485 | 7 | — | 0110-giac-2.js |
| pastedCells | 7493 | 8 | — | 0110-giac-2.js |
| pasteText | 7503 | 6 | — | 0110-giac-2.js |
| clipApi | 7512 | 1 | — | 0110-giac-2.js |
| clipShow | 7515 | 4 | — | 0110-giac-2.js |
| clipLook | 7519 | 8 | — | 0110-giac-2.js |
| clipPaste | 7527 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7540 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7609 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7618 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7647 | 27 | — | 0110-giac-2.js |
| parseBlock | 7675 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7689 | 21 | — | 0110-giac-2.js |
| formPaste | 7710 | 28 | — | 0110-giac-2.js |
| splitTop | 7740 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7751 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7794 | 9 | — | 0110-giac-2.js |
| hasX | 7809 | 1 | — | 0110-giac-2.js |
| r6 | 7810 | 1 | — | 0110-giac-2.js |
| eqVars | 7811 | 4 | — | 0110-giac-2.js |
| formGraphable | 7815 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7835 | 12 | — | 0110-giac-2.js |
| around | 7847 | 1 | — | 0110-giac-2.js |
| pairText | 7849 | 1 | — | 0110-giac-2.js |
| formGraph | 7850 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7934 | 11 | — | 0120-giac-3.js |
| plotSystem | 7946 | 15 | — | 0120-giac-3.js |
| matrixRows | 7972 | 15 | — | 0120-giac-3.js |
| graphRoute | 7987 | 39 | — | 0120-giac-3.js |
| graphOf | 8026 | 23 | — | 0120-giac-3.js |
| graphLabel | 8050 | 2 | — | 0120-giac-3.js |
| plottable | 8057 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8066 | 1 | — | 0120-giac-3.js |
| beforeClose | 8068 | 4 | — | 0120-giac-3.js |
| selectBox | 8074 | 17 | — | 0120-giac-3.js |
| firstPart | 8093 | 1 | — | 0120-giac-3.js |
| referenceParts | 8107 | 1 | — | 0120-giac-3.js |
| referenceText | 8108 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8109 | 1 | — | 0120-giac-3.js |
| lineRefs | 8111 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8112 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8139 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8161 | 1 | — | 0120-giac-3.js |
| asValue | 8164 | 1 | — | 0120-giac-3.js |
| refsPut | 8166 | 23 | — | 0120-giac-3.js |
| putAns | 8195 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8206 | 1 | — | 0120-giac-3.js |
| isOwnName | 8217 | 1 | — | 0120-giac-3.js |
| ansApart | 8218 | 1 | — | 0120-giac-3.js |
| ansFixed | 8219 | 12 | — | 0120-giac-3.js |
| ansNot | 8231 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8245 | 1 | — | 0120-giac-3.js |
| hasConstant | 8278 | 4 | — | 0120-giac-3.js |
| rowValue | 8283 | 9 | — | 0120-giac-3.js |
| insertText | 8296 | 1 | — | 0120-giac-3.js |
| wrapValue | 8297 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8300 | 7 | — | 0120-giac-3.js |
| roundHowText | 8308 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8314 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8320 | 1 | — | 0120-giac-3.js |
| sureZeros | 8325 | 5 | — | 0120-giac-3.js |
| farFrom | 8331 | 8 | — | 0120-giac-3.js |
| halfUlp | 8340 | 1 | — | 0120-giac-3.js |
| keptValue | 8348 | 10 | — | 0120-giac-3.js |
| applyUnc | 8360 | 1 | — | 0120-giac-3.js |
| settlePM | 8365 | 1 | — | 0120-giac-3.js |
| settleUnc | 8370 | 23 | — | 0120-giac-3.js |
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
| addPrefixed | 13198 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13206 | 7 | — | 0170-catalogs.js |
| catName | 13254 | 1 | — | 0170-catalogs.js |
| openCatalog | 13424 | 68 | — | 0170-catalogs.js |
| localName | 13497 | 8 | — | 0170-catalogs.js |
| catalogRow | 13505 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13545 | 6 | — | 0170-catalogs.js |
| argSep | 13553 | 1 | — | 0170-catalogs.js |
| syntaxText | 13554 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13565 | 4 | — | 0170-catalogs.js |
| useItem | 13569 | 5 | — | 0170-catalogs.js |
| unitText | 13612 | 5 | — | 0170-catalogs.js |
| loadSugData | 13617 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13624 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13652 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13668 | 15 | — | 0170-catalogs.js |
| unitsIn | 13685 | 14 | — | 0170-catalogs.js |
| unitNote | 13699 | 1 | — | 0170-catalogs.js |
| conversionChips | 13737 | 13 | — | 0170-catalogs.js |
| nameChips | 13752 | 40 | — | 0170-catalogs.js |
| unitCategory | 13793 | 4 | — | 0170-catalogs.js |
| showSuggest | 13797 | 11 | — | 0170-catalogs.js |
| applySuggest | 13809 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13836 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13878 | 62 | — | 0170-catalogs.js |
| argContext | 13946 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13964 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14001 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14033 | 1 | — | 0180-plot.js |
| topParts | 14035 | 12 | — | 0180-plot.js |
| topEquals | 14048 | 9 | — | 0180-plot.js |
| polarText | 14058 | 1 | — | 0180-plot.js |
| lineItems | 14060 | 28 | — | 0180-plot.js |
| equal2dKey | 14092 | 1 | — | 0180-plot.js |
| equal2dFor | 14093 | 9 | — | 0180-plot.js |
| plotItems | 14102 | 7 | — | 0180-plot.js |
| itemDefines | 14112 | 1 | — | 0180-plot.js |
| boxKind | 14127 | 1 | — | 0180-plot.js |
| tRange | 14129 | 1 | — | 0180-plot.js |
| sampleCurve | 14131 | 28 | — | 0180-plot.js |
| marchCells | 14161 | 48 | — | 0180-plot.js |
| gridAxis | 14209 | 1 | — | 0180-plot.js |
| computeImplicit | 14211 | 50 | — | 0180-plot.js |
| implicitWindow | 14262 | 8 | — | 0180-plot.js |
| shownExpr | 14273 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14285 | 1 | — | 0190-sliders.js |
| fkLetters | 14288 | 4 | — | 0190-sliders.js |
| sliderLetters | 14292 | 10 | — | 0190-sliders.js |
| withSliders | 14303 | 4 | — | 0190-sliders.js |
| sliderOf | 14310 | 9 | — | 0190-sliders.js |
| sliderSet | 14319 | 5 | — | 0190-sliders.js |
| sliderValues | 14324 | 5 | — | 0190-sliders.js |
| sliderShown | 14329 | 1 | — | 0190-sliders.js |
| sliderBox | 14332 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14460 | 22 | — | 0190-sliders.js |
| sliderGif | 14484 | 39 | — | 0190-sliders.js |
| frameWithBand | 14524 | 12 | — | 0190-sliders.js |
| closedCurve | 14538 | 6 | — | 0190-sliders.js |
| selfCrossings | 14550 | 35 | — | 0190-sliders.js |
| crossesItself | 14585 | 40 | — | 0190-sliders.js |
| polarCover | 14634 | 42 | — | 0190-sliders.js |
| overlapShare | 14676 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14716 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14747 | 1 | — | 0190-sliders.js |
| curveValue | 14748 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14769 | 23 | — | 0190-sliders.js |
| computeCurves | 14792 | 12 | — | 0190-sliders.js |
| curvesBox | 14805 | 8 | — | 0190-sliders.js |
| drawCurves | 14813 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14833 | 10 | — | 0190-sliders.js |
| openPlot | 14843 | 213 | — | 0190-sliders.js |
| openPlotWith | 15064 | 30 | — | 0190-sliders.js |
| askEngine | 15099 | 4 | — | 0190-sliders.js |
| askNumber | 15108 | 4 | — | 0190-sliders.js |
| askText | 15114 | 1 | — | 0190-sliders.js |
| withoutC | 15118 | 8 | — | 0190-sliders.js |
| applyPending | 15127 | 45 | — | 0190-sliders.js |
| compute | 15172 | 98 | — | 0190-sliders.js |
| autoView | 15270 | 50 | — | 0190-sliders.js |
| ctlRoom | 15321 | 4 | — | 0190-sliders.js |
| withoutRoom | 15326 | 5 | — | 0190-sliders.js |
| gifRoom | 15332 | 5 | — | 0190-sliders.js |
| niceStep | 15337 | 6 | — | 0190-sliders.js |
| fmt | 15344 | 7 | — | 0190-sliders.js |
| gridValues | 15353 | 8 | — | 0190-sliders.js |
| viewOk | 15362 | 4 | — | 0190-sliders.js |
| draw | 15366 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15477 | 27 | — | 0190-sliders.js |
| shortValue | 15506 | 10 | — | 0190-sliders.js |
| zoom | 15516 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15547 | 134 | — | 0190-sliders.js |
| showPoint | 15681 | 22 | — | 0190-sliders.js |
| setItems | 15704 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15736 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15784 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15785 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15790 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15806 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15810 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15811 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15826 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15855 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15869 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15894 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15956 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15961 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15962 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15964 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15968 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15980 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15994 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16000 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16009 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16035 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16053 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16077 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16089 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16098 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16101 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16103 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16111 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16131 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16154 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16164 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16178 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16204 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16206 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16212 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16227 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16235 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16237 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16257 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16280 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16286 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16293 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16315 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16346 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16352 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16362 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16394 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16414 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16416 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16426 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16444 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16452 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16459 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16476 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16488 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16501 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16503 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16508 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16514 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16515 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16517 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16518 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16525 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16535 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16543 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16595 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16616 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16621 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16629 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16644 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16676 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16745 | 65 | — | 0230-area.js |
| syncAreaBox | 16811 | 8 | — | 0230-area.js |
| setAreaOpen | 16821 | 11 | — | 0230-area.js |
| revToggled | 16834 | 11 | — | 0230-area.js |
| revFailed | 16853 | 6 | — | 0230-area.js |
| revLit | 16859 | 1 | — | 0230-area.js |
| revTo3d | 16860 | 25 | — | 0230-area.js |
| revHint | 16887 | 13 | — | 0230-area.js |
| revReady | 16902 | 7 | — | 0230-area.js |
| buildShapes | 16913 | 27 | — | 0230-area.js |
| buildShapes2d | 16940 | 1 | — | 0230-area.js |
| drawShape2d | 16943 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16955 | 23 | — | 0230-area.js |
| areaG | 16978 | 1 | — | 0230-area.js |
| areaTyped | 16982 | 1 | — | 0230-area.js |
| areaPairChanged | 16983 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17055 | 16 | — | 0230-area.js |
| findCrossings | 17075 | 44 | — | 0230-area.js |
| crossingsOver | 17122 | 12 | — | 0230-area.js |
| short | 17135 | 1 | — | 0230-area.js |
| splitRoots | 17137 | 8 | — | 0230-area.js |
| computeArea | 17148 | 12 | — | 0230-area.js |
| areaNotDrawn | 17161 | 10 | — | 0230-area.js |
| areaKey | 17172 | 4 | — | 0230-area.js |
| showAreaMode | 17176 | 7 | — | 0230-area.js |
| setAreaMode | 17183 | 11 | — | 0230-area.js |
| revealArea | 17195 | 9 | — | 0230-area.js |
| computeAreaOnly | 17205 | 95 | — | 0230-area.js |
| seriesY | 17302 | 11 | — | 0230-area.js |
| drawArea | 17313 | 88 | — | 0230-area.js |
| fmtK | 17402 | 5 | — | 0230-area.js |
| revState | 17408 | 4 | — | 0230-area.js |
| revUndoable | 17412 | 12 | — | 0230-area.js |
| revRestore | 17424 | 7 | — | 0230-area.js |
| revOpen | 17432 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17451 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17452 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17454 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17459 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17471 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17474 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17487 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17502 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17551 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17558 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17565 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17576 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17599 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17620 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17634 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17644 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17648 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17703 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17705 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17851 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17878 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17969 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18115 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18147 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18160 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18176 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18177 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18179 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18191 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18204 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18211 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18215 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18226 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18432 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18449 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18615 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18633 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18636 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18660 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18680 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18687 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18712 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18725 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18791 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18904 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18939 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18952 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18982 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19004 | 1 | — | 0260-volume.js |
| shapeTo3d | 19006 | 7 | — | 0260-volume.js |
| buildVolume3d | 19013 | 146 | — | 0260-volume.js |
| volumeAuto | 19161 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19173 | 7 | — | 0260-volume.js |
| drawSphere | 19182 | 26 | — | 0260-volume.js |
| clearVolume | 19209 | 8 | — | 0260-volume.js |
| setVolumeShade | 19219 | 15 | — | 0260-volume.js |
| solidNow | 19242 | 7 | — | 0260-volume.js |
| showSolidValues | 19249 | 17 | — | 0260-volume.js |
| solidRefresh | 19267 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19272 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19279 | 30 | — | 0260-volume.js |
| volumeSetup | 19310 | 10 | — | 0260-volume.js |
| realRegion | 19330 | 10 | — | 0260-volume.js |
| findRealRegion | 19340 | 58 | — | 0260-volume.js |
| signChanges | 19399 | 9 | — | 0260-volume.js |
| polar | 19408 | 1 | — | 0260-volume.js |
| regionExpr | 19411 | 6 | — | 0260-volume.js |
| regionNumeric | 19419 | 10 | — | 0260-volume.js |
| regionDigits | 19430 | 1 | — | 0260-volume.js |
| regionExact | 19436 | 1 | — | 0260-volume.js |
| regionIntegral | 19439 | 8 | — | 0260-volume.js |
| aboutValue | 19448 | 1 | — | 0260-volume.js |
| computeVolume | 19451 | 32 | — | 0260-volume.js |
| encOffer | 19486 | 9 | — | 0260-volume.js |
| computeSurface | 19497 | 71 | — | 0260-volume.js |
| encD | 19591 | 1 | — | 0260-volume.js |
| encGrid | 19593 | 5 | — | 0260-volume.js |
| encParts | 19599 | 22 | — | 0260-volume.js |
| encEdge | 19623 | 14 | — | 0260-volume.js |
| nearSimples | 19638 | 12 | — | 0260-volume.js |
| nearSimple | 19650 | 1 | — | 0260-volume.js |
| shiftSq | 19652 | 1 | — | 0260-volume.js |
| encValues | 19654 | 1 | — | 0260-volume.js |
| encRound | 19656 | 39 | — | 0260-volume.js |
| encRect | 19697 | 33 | — | 0260-volume.js |
| encSum | 19732 | 28 | — | 0260-volume.js |
| encNumeric | 19762 | 6 | — | 0260-volume.js |
| encText | 19769 | 12 | — | 0260-volume.js |
| encExpr | 19783 | 13 | — | 0260-volume.js |
| encIntegral | 19798 | 20 | — | 0260-volume.js |
| encRegion | 19821 | 34 | — | 0260-volume.js |
| computeEnclosed | 19856 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19946 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19947 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19960 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19972 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19993 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19995 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20095 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20168 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20185 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20185 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20187 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20195 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20210 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20218 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20224 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20259 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20269 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20281 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20365 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20371 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20380 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20459 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20461 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20470 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20495 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20526 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20592 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20612 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20625 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20636 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20637 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20643 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20701 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20702 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20702 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20703 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20704 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20705 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20706 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20743 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20757 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20758 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20764 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20788 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20797 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20832 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20839 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20842 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20849 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20867 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20874 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20902 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20908 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20909 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21099 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21112 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21162 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21170 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21186 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21220 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21238 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21239 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21246 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21252 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21264 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21269 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21284 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21303 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21324 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21374 | 10 | — | 0290-3d-plot-1.js |
| labText | 21385 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21388 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21389 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21400 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21415 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21420 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21439 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21454 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21483 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21485 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21487 | 1 | — | 0290-3d-plot-1.js |
| digits | 21489 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21499 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21503 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21510 | 29 | — | 0290-3d-plot-1.js |
| digText | 21540 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21549 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21551 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21553 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21557 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21569 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21649 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21658 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21674 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21681 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21854 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21881 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21910 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21931 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21943 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21956 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21969 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22027 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22030 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22059 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22137 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22168 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22209 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22254 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22261 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22267 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22276 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22281 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22287 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22288 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22289 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22293 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22294 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22295 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22303 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22355 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22379 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22436 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22466 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22499 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22523 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22530 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22589 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22596 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22807 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22826 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22869 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22872 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22873 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22875 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22879 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22885 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23000 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23049 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23069 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23204 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23217 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23274 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23395 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23560 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23603 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23804 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23825 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23827 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23838 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23857 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23888 | 1 | — | 0310-3d-plot-3.js |
| pp | 23890 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23893 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23900 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23910 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23917 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23955 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23995 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24003 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24010 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24040 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24042 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24049 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24066 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24080 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24155 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24270 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24340 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24369 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24422 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24447 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24506 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24518 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24770 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24774 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25561 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25574 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25595 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25626 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25846 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25847 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25849 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25858 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25859 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25861 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25864 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25865 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25871 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25882 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25883 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25896 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25929 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25943 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25963 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25986 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26010 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26030 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26047 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26052 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26058 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26072 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26073 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26090 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26116 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26130 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26154 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26167 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26194 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26737 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26743 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26747 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26748 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26749 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26755 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26774 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26832 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26836 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26842 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26850 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26863 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27068 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27125 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27128 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27131 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27132 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27133 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27159 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27166 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27178 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27187 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27207 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27230 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27236 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27240 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27259 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27297 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27341 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27375 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27377 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27378 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27384 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27386 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27398 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27411 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27423 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27434 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27453 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27466 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27488 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27495 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27507 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27512 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27557 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27585 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27600 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27648 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27896 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27921 | 14 | — | 0380-user-definitions.js |
| noteNames | 27936 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27955 | 8 | — | 0380-user-definitions.js |
| noArgument | 27964 | 1 | — | 0380-user-definitions.js |
| savedForm | 27966 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27971 | 30 | — | 0380-user-definitions.js |
| renameDef | 28005 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28016 | 5 | — | 0380-user-definitions.js |
| defsNow | 28054 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28060 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28076 | 1 | — | 0380-user-definitions.js |
| openDefs | 28077 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28232 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28240 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28259 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28287 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28297 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28298 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28307 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28318 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28328 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28372 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28393 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28405 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28418 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28431 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28432 | 28 | — | 0400-history-search-selection.js |
| selKey | 28465 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28466 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28490 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28515 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28523 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28552 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28560 | 12 | — | 0400-history-search-selection.js |
| selMore | 28572 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28645 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28650 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28662 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28663 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28679 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28688 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28718 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28732 | 7 | — | 0410-memory-keys.js |
| showMemory | 28739 | 10 | — | 0410-memory-keys.js |
| memOp | 28755 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28774 | 1 | — | 0410-memory-keys.js |
| memRecall | 28783 | 3 | — | 0410-memory-keys.js |
| memAdd | 28788 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28858 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28872 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28889 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28894 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28911 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28921 | 5 | — | 0420-what-is-new.js |
| CARDS | 28928 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28936 | 5 | — | 0420-what-is-new.js |
| closeNews | 28943 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28944 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28988 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29011 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29012 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29015 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29026 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29028 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29056 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29062 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29070 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29075 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29084 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29134 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29136 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29152 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29162 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29172 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29180 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29182 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29203 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29225 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29243 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29252 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29269 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29272 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29278 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29287 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29297 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29308 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29333 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29337 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29344 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29365 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29366 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29380 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29386 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29392 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29407 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29511 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29518 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29546 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29552 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29561 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29568 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29575 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29581 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29586 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29591 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29592 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29593 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29602 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29607 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29618 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29625 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29649 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29652 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29669 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29700 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29710 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29715 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29718 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29721 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29725 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29736 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29755 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29977 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29994 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29996 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30004 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30008 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30015 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30024 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30031 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30038 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30061 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30062 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30066 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30078 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30092 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30154 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30187 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30274 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30287 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30324 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30326 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30328 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30331 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30338 | 1 | — | 0440-everyday-calculations.js |
| grown | 30341 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30343 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30422 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30424 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30463 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30470 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30472 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30473 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30475 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30475 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30477 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30479 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30482 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30486 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30486 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30488 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30489 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30490 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30492 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30494 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30507 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30516 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30575 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30585 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30595 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30693 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30767 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30816 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30893 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30937 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30947 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31007 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31016 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31036 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31037 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31038 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31040 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31043 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31044 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31090 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31105 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31109 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31115 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31121 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31168 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31184 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31186 | 5 | — | 0460-statistics-1.js |
| statNum | 31192 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31207 | 5 | — | 0460-statistics-1.js |
| statVal | 31216 | 4 | — | 0460-statistics-1.js |
| statPlain | 31228 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31239 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31251 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31263 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31276 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31283 | 4 | — | 0460-statistics-1.js |
| statMedian | 31293 | 1 | — | 0460-statistics-1.js |
| statSum | 31297 | 5 | — | 0460-statistics-1.js |
| statOne | 31303 | 17 | — | 0460-statistics-1.js |
| allSame | 31323 | 1 | — | 0460-statistics-1.js |
| statLine | 31326 | 17 | — | 0460-statistics-1.js |
| statR2 | 31345 | 10 | — | 0460-statistics-1.js |
| statModels | 31356 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31473 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31487 | 1 | — | 0460-statistics-1.js |
| notePut | 31488 | 1 | — | 0460-statistics-1.js |
| noteSum | 31489 | 1 | — | 0460-statistics-1.js |
| cellPut | 31492 | 1 | — | 0460-statistics-1.js |
| cellSum | 31493 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31494 | 21 | — | 0460-statistics-1.js |
| slipKey | 31543 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31545 | 155 | — | 0460-statistics-1.js |
| importDecode | 31717 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31735 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31756 | 7 | — | 0460-statistics-1.js |
| importParse | 31764 | 33 | — | 0460-statistics-1.js |
| importFailText | 31797 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31811 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31826 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31902 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31926 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31932 | 2 | — | 0460-statistics-1.js |
| noteWord | 31936 | 1 | — | 0460-statistics-1.js |
| noteUses | 31938 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31952 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32642 | 9 | — | 0470-statistics-2.js |
| DISTS | 32652 | 7 | — | 0470-statistics-2.js |
| distCheck | 32661 | 7 | — | 0470-statistics-2.js |
| distPdf | 32669 | 14 | — | 0470-statistics-2.js |
| distMoments | 32704 | 7 | — | 0470-statistics-2.js |
| distRange | 32711 | 8 | — | 0470-statistics-2.js |
| distExpr | 32725 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32740 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32760 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32803 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32831 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32847 | 8 | — | 0470-statistics-2.js |
| tickNum | 32855 | 1 | — | 0470-statistics-2.js |
| binStep | 32859 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32870 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32872 | 1 | — | 0470-statistics-2.js |
| statsNow | 32878 | 1 | — | 0470-statistics-2.js |
| statsWith | 32885 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32897 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32920 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32934 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33688 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33694 | 5 | — | 0470-statistics-2.js |
| unitKind | 33712 | 1 | — | 0470-statistics-2.js |
| convUnits | 33715 | 1 | — | 0470-statistics-2.js |
| unitShort | 33717 | 1 | — | 0470-statistics-2.js |
| unitName | 33719 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33721 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33722 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33724 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33726 | 4 | — | 0470-statistics-2.js |
| plainText | 33736 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33738 | 6 | — | 0470-statistics-2.js |
| currencySign | 33745 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33752 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33754 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33757 | 1 | — | 0470-statistics-2.js |
| unitParts | 33759 | 13 | — | 0470-statistics-2.js |
| unitWords | 33773 | 1 | — | 0470-statistics-2.js |
| unitFind | 33775 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33797 | 33 | — | 0470-statistics-2.js |
| openConverter | 33832 | 5 | — | 0470-statistics-2.js |
| convertPane | 33844 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33851 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34315 | 1 | — | 0480-tools-1.js |
| toolMatches | 34316 | 6 | — | 0480-tools-1.js |
| toolTexts | 34327 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34340 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34349 | 4 | — | 0480-tools-1.js |
| toolMoment | 34358 | 1 | — | 0480-tools-1.js |
| toolCopy | 34359 | 1 | — | 0480-tools-1.js |
| toolKeep | 34360 | 1 | — | 0480-tools-1.js |
| toolMemo | 34362 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34363 | 1 | — | 0480-tools-1.js |
| itApi | 34364 | 8 | — | 0480-tools-1.js |
| loadCAD | 34373 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34379 | 4 | — | 0480-tools-1.js |
| cadApi | 34383 | 12 | — | 0480-tools-1.js |
| openCAD | 34395 | 4 | — | 0480-tools-1.js |
| pickCad | 34401 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34426 | 8 | — | 0480-tools-1.js |
| cadArrived | 34434 | 26 | — | 0480-tools-1.js |
| loadAR | 34461 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34464 | 4 | — | 0480-tools-1.js |
| arApi | 34470 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34477 | 3 | — | 0480-tools-1.js |
| loadTech | 34483 | 4 | — | 0480-tools-1.js |
| jsonOf | 34487 | 1 | — | 0480-tools-1.js |
| techApi | 34488 | 23 | — | 0480-tools-1.js |
| openTech | 34511 | 3 | — | 0480-tools-1.js |
| openToolLine | 34515 | 1 | — | 0480-tools-1.js |
| itKindOf | 34520 | 17 | — | 0480-tools-1.js |
| itWork | 34537 | 4 | — | 0480-tools-1.js |
| itPreview | 34542 | 8 | — | 0480-tools-1.js |
| itCommit | 34551 | 13 | — | 0480-tools-1.js |
| updateItBand | 34567 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34583 | 3 | — | 0480-tools-1.js |
| useTool | 34586 | 11 | — | 0480-tools-1.js |
| toolRow | 34597 | 5 | — | 0480-tools-1.js |
| openTools | 34602 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34668 | 2 | — | 0480-tools-1.js |
| PV | 34671 | 23 | — | 0480-tools-1.js |
| PHYS | 34696 | 146 | — | 0480-tools-1.js |
| sigDigits | 34843 | 8 | — | 0480-tools-1.js |
| sigRound | 34855 | 17 | — | 0480-tools-1.js |
| unitShow | 34873 | 1 | — | 0480-tools-1.js |
| supNum | 34874 | 1 | — | 0480-tools-1.js |
| unitDim | 34877 | 8 | — | 0480-tools-1.js |
| closedExpr | 34888 | 1 | — | 0480-tools-1.js |
| physValue | 34889 | 16 | — | 0480-tools-1.js |
| physParse | 34906 | 6 | — | 0480-tools-1.js |
| physAsk | 34925 | 1 | — | 0480-tools-1.js |
| physGate | 34927 | 21 | — | 0480-tools-1.js |
| physSolve | 34948 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35000 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35197 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35198 | 1 | — | 0480-tools-1.js |
| prRng | 35201 | 5 | — | 0480-tools-1.js |
| prGcd | 35206 | 1 | — | 0480-tools-1.js |
| prQ | 35207 | 1 | — | 0480-tools-1.js |
| prQtext | 35208 | 1 | — | 0480-tools-1.js |
| prPoly | 35211 | 9 | — | 0480-tools-1.js |
| prMake | 35221 | 75 | — | 0480-tools-1.js |
| prSteps | 35297 | 1 | — | 0480-tools-1.js |
| prAsk | 35298 | 6 | — | 0480-tools-1.js |
| prAnswer | 35305 | 8 | — | 0480-tools-1.js |
| prParts | 35314 | 7 | — | 0480-tools-1.js |
| prJudge | 35322 | 23 | — | 0480-tools-1.js |
| prHint | 35346 | 11 | — | 0480-tools-1.js |
| prRedo | 35357 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35358 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35359 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35363 | 2 | — | 0480-tools-1.js |
| prIsIT | 35365 | 1 | — | 0480-tools-1.js |
| prSub | 35366 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35367 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35368 | 76 | — | 0480-tools-1.js |
| prAskIT | 35444 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35470 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35482 | 18 | — | 0480-tools-1.js |
| prHintIT | 35501 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35529 | 32 | — | 0480-tools-1.js |
| itGoName | 35677 | 6 | — | 0490-tools-2.js |
| itGo | 35683 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35688 | 23 | — | 0490-tools-2.js |
| openITIndex | 35711 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35725 | 13 | — | 0490-tools-2.js |
| prPrint | 35738 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35748 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35858 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35942 | 1 | — | 0490-tools-2.js |
| cardOf | 35951 | 1 | — | 0490-tools-2.js |
| levelName | 35952 | 1 | — | 0490-tools-2.js |
| openLearn | 35953 | 30 | — | 0490-tools-2.js |
| cardGraph | 35984 | 37 | — | 0490-tools-2.js |
| cardExample | 36025 | 18 | — | 0490-tools-2.js |
| cardSection | 36043 | 1 | — | 0490-tools-2.js |
| symLearned | 36060 | 1 | — | 0490-tools-2.js |
| symDictInto | 36061 | 25 | — | 0490-tools-2.js |
| symExample | 36090 | 7 | — | 0490-tools-2.js |
| symSlider | 36098 | 28 | — | 0490-tools-2.js |
| openSymCard | 36127 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36154 | 33 | — | 0490-tools-2.js |
| openCard | 36188 | 34 | — | 0490-tools-2.js |
| autoArgs | 36223 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36224 | 27 | — | 0490-tools-2.js |
| keyWhere | 36255 | 8 | — | 0490-tools-2.js |
| howShown | 36263 | 1 | — | 0490-tools-2.js |
| howGo | 36264 | 1 | — | 0490-tools-2.js |
| howRow | 36265 | 9 | — | 0490-tools-2.js |
| cardForLine | 36275 | 24 | — | 0490-tools-2.js |
| cardKeys | 36300 | 1 | — | 0490-tools-2.js |
| cardHow | 36305 | 7 | — | 0490-tools-2.js |
| lsE | 36313 | 1 | — | 0490-tools-2.js |
| lsS | 36314 | 1 | — | 0490-tools-2.js |
| ownText | 36316 | 1 | — | 0490-tools-2.js |
| lessonFill | 36327 | 10 | — | 0490-tools-2.js |
| prHow | 36339 | 1 | — | 0490-tools-2.js |
| unitSheet | 36342 | 10 | — | 0490-tools-2.js |
| newestLine | 36355 | 1 | — | 0490-tools-2.js |
| openToolId | 36356 | 1 | — | 0490-tools-2.js |
| open3dTry | 36357 | 7 | — | 0490-tools-2.js |
| needLine | 36364 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36365 | 36 | — | 0490-tools-2.js |
| openAppCard | 36401 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36420 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36425 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36433 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36445 | 8 | — | 0500-lists.js |
| openLists | 36453 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36477 | 2 | — | 0510-result-actions.js |
| copyActs | 36479 | 1 | — | 0510-result-actions.js |
| valueSheet | 36480 | 6 | — | 0510-result-actions.js |
| resultSheet | 36494 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36507 | 7 | — | 0510-result-actions.js |
| keepResult | 36522 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36532 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36708 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36916 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36958 | 1 | — | 0520-settings.js |
| updateChips | 36959 | 12 | — | 0520-settings.js |
| fitBar | 36979 | 6 | — | 0520-settings.js |
| fitEntry | 37004 | 27 | — | 0520-settings.js |
| fieldInSight | 37033 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37043 | 10 | — | 0520-settings.js |
| precisionOther | 37054 | 6 | — | 0520-settings.js |
| cycle | 37060 | 7 | — | 0520-settings.js |
| quickNow | 37071 | 1 | — | 0520-settings.js |
| quickSheet | 37072 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37094 | 6 | — | 0520-settings.js |
| saveSettings | 37105 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37123 | 5 | — | 0530-about.js |
| shareApp | 37129 | 6 | — | 0530-about.js |
| sendFeedback | 37137 | 9 | — | 0530-about.js |
| openAbout | 37146 | 51 | — | 0530-about.js |
| loadLicenses | 37198 | 10 | — | 0530-about.js |
| openLicenses | 37208 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37237 | 1 | — | 0540-pro.js |
| proPrompt | 37243 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37280 | 5 | — | 0540-pro.js |
| openTerms | 37288 | 1 | — | 0540-pro.js |
| cautionLine | 37294 | 4 | — | 0540-pro.js |
| joinSentences | 37299 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37304 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37316 | 1 | — | 0540-pro.js |
| PRO_LINE | 37318 | 24 | — | 0540-pro.js |
| PRO_INFO | 37343 | 32 | — | 0540-pro.js |
| proFeatures | 37379 | 7 | — | 0540-pro.js |
| proIco | 37409 | 6 | — | 0540-pro.js |
| freeFeatures | 37416 | 6 | — | 0540-pro.js |
| openPro | 37422 | 7 | — | 0540-pro.js |
| proStrip | 37433 | 18 | — | 0540-pro.js |
| fillPro | 37451 | 78 | — | 0540-pro.js |
| buyPro | 37529 | 4 | — | 0540-pro.js |
| restorePro | 37533 | 5 | — | 0540-pro.js |
| proChanged | 37539 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37555 | 30 | — | 0550-export.js |
| plainNumber | 37590 | 4 | — | 0550-export.js |
| clearHistImport | 37602 | 4 | histImport | 0550-export.js |
| importHistory | 37606 | 6 | histImport | 0550-export.js |
| csvContext | 37627 | 6 | — | 0550-export.js |
| readContext | 37633 | 13 | — | 0550-export.js |
| mapSnapshot | 37646 | 1 | — | 0550-export.js |
| fitFormOk | 37651 | 1 | — | 0550-export.js |
| histArith | 37652 | 1 | — | 0550-export.js |
| histValueOk | 37653 | 1 | — | 0550-export.js |
| saysExact | 37656 | 1 | — | 0550-export.js |
| keptValueOk | 37657 | 1 | — | 0550-export.js |
| histDec | 37665 | 1 | — | 0550-export.js |
| histKindCell | 37673 | 1 | — | 0550-export.js |
| histValueCell | 37681 | 1 | — | 0550-export.js |
| histSolFits | 37684 | 9 | — | 0550-export.js |
| histValueFits | 37696 | 21 | — | 0550-export.js |
| histToolFromFile | 37721 | 15 | — | 0550-export.js |
| exprForm | 37740 | 1 | — | 0550-export.js |
| histKeyExpr | 37741 | 1 | — | 0550-export.js |
| histFromComma | 37743 | 7 | — | 0550-export.js |
| histFromFile | 37754 | 6 | — | 0550-export.js |
| histExprFromFile | 37763 | 4 | — | 0550-export.js |
| histMinute | 37769 | 1 | — | 0550-export.js |
| histFileSame | 37782 | 23 | — | 0550-export.js |
| histAnswerKey | 37808 | 6 | — | 0550-export.js |
| histSameLine | 37817 | 2 | — | 0550-export.js |
| renumberRead | 37823 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37838 | 6 | — | 0550-export.js |
| parseHistoryFile | 37845 | 98 | — | 0550-export.js |
| histCsvKey | 37968 | 1 | — | 0550-export.js |
| readHistoryFile | 37977 | 85 | histPinned | 0550-export.js |
| historyFileText | 38066 | 1 | — | 0550-export.js |
| exportHistory | 38069 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38093 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38098 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38106 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38116 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38122 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38131 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38149 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38179 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38202 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38214 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38225 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38263 | 7 | — | 0570-back-pause.js |
| resetKeys | 38274 | 5 | — | 0570-back-pause.js |
| resetSheet | 38279 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38304 | 12 | — | 0570-back-pause.js |
| undoReady | 38318 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38322 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38324 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38327 | 7 | — | 0570-back-pause.js |
| resetAll | 38334 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38364 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38373 | 23 | — | 0570-back-pause.js |
| defsOf | 38396 | 1 | — | 0570-back-pause.js |
| namesGone | 38398 | 10 | — | 0570-back-pause.js |
| putBackLater | 38411 | 7 | — | 0570-back-pause.js |
| lostSheet | 38420 | 10 | — | 0570-back-pause.js |
| resetUndo | 38430 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38491 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38500 | 4 | — | 0570-back-pause.js |
| plainObj | 38504 | 1 | — | 0570-back-pause.js |
| keptInner | 38506 | 1 | — | 0570-back-pause.js |
| nameOk | 38508 | 1 | — | 0570-back-pause.js |
| textOk | 38509 | 1 | — | 0570-back-pause.js |
| defVarOk | 38510 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38511 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38514 | 2 | — | 0570-back-pause.js |
| backupValue | 38517 | 57 | — | 0570-back-pause.js |
| backupCheck | 38577 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38626 | 4 | — | 0570-back-pause.js |
| utf8Size | 38651 | 10 | — | 0570-back-pause.js |
| megabytes | 38661 | 1 | — | 0570-back-pause.js |
| groupedInt | 38662 | 1 | — | 0570-back-pause.js |
| backupOver | 38664 | 35 | — | 0570-back-pause.js |
| backupData | 38700 | 24 | — | 0570-back-pause.js |
| backupExport | 38724 | 31 | — | 0570-back-pause.js |
| backupSaved | 38756 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38770 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38788 | 13 | — | 0570-back-pause.js |
| backupArrived | 38802 | 7 | — | 0570-back-pause.js |
| backupSheet | 38810 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38840 | 1 | — | 0570-back-pause.js |
| defineEach | 38842 | 13 | — | 0570-back-pause.js |
| backupApply | 38855 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38906 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38907 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38940 | 3 | — | 0580-boot.js |
| activeSkin | 38943 | 1 | — | 0580-boot.js |
| skinFace | 38945 | 6 | — | 0580-boot.js |
| openSettingAt | 38952 | 8 | — | 0580-boot.js |
| openThemes | 38961 | 5 | — | 0580-boot.js |
| closeSkinTip | 38971 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38972 | 21 | skinTip | 0580-boot.js |
| tellBars | 38996 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39006 | 7 | — | 0580-boot.js |
| addKeyHint | 39014 | 4 | — | 0580-boot.js |
| syncKeyHints | 39018 | 6 | — | 0580-boot.js |
| fitKeyHints | 39026 | 13 | — | 0580-boot.js |
| applyTheme | 39040 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39071 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39096 | 19 | — | 0580-boot.js |
| chooseLanguage | 39118 | 5 | — | 0580-boot.js |
| langAutoLabel | 39124 | 5 | — | 0580-boot.js |
| langAutoNote | 39129 | 1 | — | 0580-boot.js |
| setLanguage | 39130 | 25 | — | 0580-boot.js |
| boot | 39179 | 29 | — | 0580-boot.js |
| startupMark | 39213 | 8 | — | 0580-boot.js |
| startEngine | 39221 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
